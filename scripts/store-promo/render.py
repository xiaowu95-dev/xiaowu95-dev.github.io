#!/usr/bin/env python3
"""Build store promo assets for all 5 Play apps.

Inputs:
  scripts/store-promo/raw/<app>/*.png   raw 1080x2400 emulator captures
  scripts/store-promo/icons/<app>.png  512x512 icons
Outputs:
  public/images/<app>/N.jpg             framed phone posters (1080x1920)
  scripts/store-promo/out/<app>/feature-graphic.jpg   (1024x500)

Run: python3 scripts/store-promo/render.py
"""

from __future__ import annotations

import html
import http.server
import shutil
import socketserver
import subprocess
import threading
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public" / "images"
HERE = Path(__file__).resolve().parent
RAW = HERE / "raw"
ICONS = HERE / "icons"
OUT = HERE / "out"
WORK = Path("/tmp/xiaowu-store-promo")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

W, H = 1080, 1920
FW, FH = 1024, 500

# (raw file, kicker, title html, sub, focus)
SLIDES: dict[str, list[tuple[str, str, str, str, str]]] = {
    "kogo-japanese": [
        ("01-adventure-map.png", "KOGO", "Follow the<br>adventure map", "Story-driven lessons that build day by day", "top"),
        ("02-training.png", "KOGO", "Train every<br>skill", "Targeted practice for words and grammar", "top"),
        ("03-camp.png", "KOGO", "Back to<br>camp", "Your mistakes and saved cards, ready for review", "top"),
        ("04-profile.png", "KOGO", "Your<br>adventurer card", "Goals, streaks, and progress at a glance", "top"),
        ("05-settings-languages.png", "KOGO", "Learn in<br>six languages", "Chinese, English, Japanese, Indonesian, Burmese, and Vietnamese", "center"),
        ("06-lesson-vocab.png", "KOGO", "Vocabulary<br>in context", "Words with meanings and example sentences", "top"),
        ("07-lesson-quiz.png", "KOGO", "Quick<br>quizzes", "Check what you just learned", "top"),
        ("08-quiz-feedback.png", "KOGO", "Instant<br>feedback", "One small win at a time", "top"),
    ],
    "kogo-topik": [
        ("01-adventure-map.png", "KOGO TOPIK", "Follow the<br>adventure map", "Daily Korean, one lesson at a time", "top"),
        ("02-training.png", "KOGO TOPIK", "Train every<br>skill", "Vocabulary and grammar drills for TOPIK", "top"),
        ("03-camp.png", "KOGO TOPIK", "Back to<br>camp", "Your mistakes and saved cards, ready for review", "top"),
        ("04-profile.png", "KOGO TOPIK", "Your<br>adventurer card", "Goals, streaks, and progress at a glance", "top"),
        ("05-settings-languages.png", "KOGO TOPIK", "Learn in<br>six languages", "Chinese, English, Japanese, Indonesian, Burmese, and Vietnamese", "center"),
        ("06-lesson-vocab.png", "KOGO TOPIK", "Korean<br>vocabulary", "Words with meanings and example sentences", "top"),
        ("07-lesson-quiz.png", "KOGO TOPIK", "Quick<br>quizzes", "Check what you just learned", "top"),
        ("08-quiz-feedback.png", "KOGO TOPIK", "Instant<br>feedback", "Keep going, one word at a time", "top"),
    ],
    "kogo-hsk": [
        ("01-adventure-map.png", "KOGO HSK", "Follow the<br>study map", "HSK units, one lesson at a time", "top"),
        ("02-training.png", "KOGO HSK", "Train every<br>skill", "Vocabulary and grammar drills for HSK", "top"),
        ("03-camp.png", "KOGO HSK", "Back to<br>camp", "Your mistakes and saved cards, ready for review", "top"),
        ("04-profile.png", "KOGO HSK", "Your<br>profile", "Goals, streaks, and progress at a glance", "top"),
        ("05-settings-languages.png", "KOGO HSK", "Learn in<br>six languages", "English, Japanese, Korean, Malay, Thai, and Vietnamese", "center"),
        ("06-lesson-vocab.png", "KOGO HSK", "Chinese<br>characters", "Pinyin, meaning, and example sentences", "top"),
        ("07-lesson-quiz.png", "KOGO HSK", "Quick<br>quizzes", "Check what you just learned", "top"),
        ("08-quiz-feedback.png", "KOGO HSK", "Instant<br>feedback", "One small win at a time", "top"),
    ],
    "time-age": [
        ("01-home.png", "TIME AGE", "Days worth<br>keeping", "Countdowns and milestones on one screen", "top"),
        ("02-event-detail.png", "TIME AGE", "Precise<br>to the hour", "Count down or count up, you choose", "top"),
        ("03-create-event.png", "TIME AGE", "Make it<br>yours", "Gradient cards with your own precision mode", "top"),
        ("04-groups.png", "TIME AGE", "Count down<br>together", "Create groups, share with invite codes", "top"),
        ("05-settings.png", "TIME AGE", "Yours,<br>in sync", "Reminders and cloud sync in one place", "top"),
    ],
    "screw-workshop": [
        ("01-home.png", "SCREW WORKSHOP", "Welcome to<br>the workshop", "Relaxing screw puzzles and restoration", "top"),
        ("02-level-map.png", "SCREW WORKSHOP", "Zones and<br>machines", "From woodwork to the master workshop", "top"),
        ("03-gameplay-board.png", "SCREW WORKSHOP", "Plan the<br>order", "Every screw you remove changes the board", "top"),
        ("04-gameplay-action.png", "SCREW WORKSHOP", "Think before<br>you unscrew", "Free the plates, one screw at a time", "top"),
        ("05-my-workshop.png", "SCREW WORKSHOP", "Grow your<br>workshop", "Restore vintage machines as you clear levels", "top"),
        ("06-workbench.png", "SCREW WORKSHOP", "Build your<br>workbench", "Stages and rewards as you progress", "top"),
        ("07-daily-tasks.png", "SCREW WORKSHOP", "Daily<br>tasks", "Fresh goals every day", "top"),
        ("08-daily-challenge.png", "SCREW WORKSHOP", "Daily<br>challenge", "A new level every day", "top"),
    ],
}

FEATURE = {
    # slug: (display name, tagline, theme)
    "kogo-japanese": ("KOGO", "Adventure-based Japanese study", "kogo"),
    "kogo-topik": ("KOGO TOPIK", "Korean study, step by step", "kogo"),
    "kogo-hsk": ("KOGO HSK", "Chinese study, step by step", "kogo"),
    "time-age": ("Time Age", "Countdowns you'll keep", "time"),
    "screw-workshop": ("Screw Workshop", "Unscrew. Restore. Relax.", "workshop"),
}

CSS = """
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1080px; height: 1920px; overflow: hidden; }
.frame {
  width: 1080px;
  height: 1920px;
  padding: 96px 72px 72px;
  display: flex;
  flex-direction: column;
}
.kicker {
  font-size: 22px;
  letter-spacing: 0.32em;
  font-weight: 600;
}
.rule {
  width: 56px;
  height: 3px;
  margin-top: 22px;
  border-radius: 2px;
}
h1 {
  margin-top: 28px;
  font-size: 84px;
  line-height: 1.08;
  font-weight: 650;
  letter-spacing: -0.02em;
}
.sub {
  margin-top: 22px;
  max-width: 820px;
  font-size: 30px;
  line-height: 1.45;
  font-weight: 400;
}
.shot {
  margin-top: 48px;
  flex: 1;
  min-height: 0;
  display: flex;
  justify-content: center;
  align-items: flex-end;
}
.shot img {
  height: 100%;
  width: auto;
  max-width: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
  border-radius: 36px;
}
.kogo {
  background:
    radial-gradient(900px 520px at 100% -10%, rgba(31,31,29,0.06), transparent 60%),
    linear-gradient(180deg, #F7F5F0 0%, #EFECE3 100%);
  color: #1F1F1D;
  font-family: "Iowan Old Style", "Palatino", "Songti SC", serif;
}
.kogo .kicker, .kogo .sub {
  font-family: "PingFang SC", "Hiragino Sans GB", sans-serif;
  color: #6B6B66;
  font-weight: 500;
}
.kogo .rule { background: #1F1F1D; }
.kogo .shot img { box-shadow: 0 28px 70px rgba(31, 31, 29, 0.16); }
.time {
  background:
    radial-gradient(820px 480px at 0% -8%, rgba(78, 205, 196, 0.28), transparent 58%),
    linear-gradient(180deg, #17171B 0%, #0C0C0E 70%);
  color: #F2F2F2;
  font-family: "PingFang SC", "SF Pro Display", "Hiragino Sans GB", sans-serif;
}
.time .kicker { color: #4ECDC4; }
.time .rule { background: #4ECDC4; }
.time .sub { color: #9A9A9A; }
.time .shot img { box-shadow: 0 30px 80px rgba(0, 0, 0, 0.45); }
.workshop {
  background:
    radial-gradient(900px 520px at 100% -10%, rgba(196, 118, 31, 0.10), transparent 60%),
    linear-gradient(180deg, #FAF6EE 0%, #F0E8D8 100%);
  color: #4A3B2A;
  font-family: "PingFang SC", "SF Pro Display", "Hiragino Sans GB", sans-serif;
}
.workshop .kicker { color: #C4761F; }
.workshop .rule { background: #C4761F; }
.workshop .sub { color: #8A7A66; }
.workshop .shot img { box-shadow: 0 28px 70px rgba(74, 59, 42, 0.18); }
"""

FEATURE_CSS = """
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1024px; height: 500px; overflow: hidden; }
.banner {
  width: 1024px;
  height: 500px;
  display: flex;
  align-items: center;
  gap: 48px;
  padding: 0 72px 0 64px;
}
.left { flex: 1; min-width: 0; }
.icon {
  width: 104px;
  height: 104px;
  border-radius: 26px;
  box-shadow: 0 16px 40px rgba(0,0,0,0.16);
}
.name {
  margin-top: 22px;
  font-size: 58px;
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.05;
}
.tagline {
  margin-top: 12px;
  font-size: 26px;
  font-weight: 600;
}
.phones {
  position: relative;
  width: 470px;
  height: 500px;
  flex-shrink: 0;
}
.phones img {
  position: absolute;
  top: 30px;
  height: 440px;
  width: auto;
  border-radius: 26px;
  box-shadow: 0 24px 60px rgba(0,0,0,0.28);
}
.phones img:nth-child(1) { left: -10px; transform: rotate(-8deg) translateY(12px); z-index: 1; }
.phones img:nth-child(2) { left: 112px; transform: rotate(1deg); z-index: 2; }
.phones img:nth-child(3) { left: 228px; transform: rotate(8deg) translateY(12px); z-index: 3; }
.kogo {
  background:
    radial-gradient(700px 420px at 100% 0%, rgba(31,31,29,0.06), transparent 60%),
    linear-gradient(180deg, #F7F5F0 0%, #EFECE3 100%);
  color: #1F1F1D;
  font-family: "Iowan Old Style", "Palatino", "Songti SC", serif;
}
.kogo .tagline { color: #4A4A45; }
.time {
  background:
    radial-gradient(700px 420px at 0% 0%, rgba(78, 205, 196, 0.28), transparent 58%),
    linear-gradient(180deg, #17171B 0%, #0C0C0E 100%);
  color: #F2F2F2;
  font-family: "PingFang SC", "SF Pro Display", "Hiragino Sans GB", sans-serif;
}
.time .tagline { color: #6FE3DA; }
.workshop {
  background:
    radial-gradient(700px 420px at 100% 0%, rgba(196, 118, 31, 0.10), transparent 60%),
    linear-gradient(180deg, #FAF6EE 0%, #F0E8D8 100%);
  color: #4A3B2A;
  font-family: "PingFang SC", "SF Pro Display", "Hiragino Sans GB", sans-serif;
}
.workshop .tagline { color: #C4761F; }
"""


def page(app: str, name: str, kicker: str, title: str, sub: str, focus: str) -> str:
    theme = "time" if app == "time-age" else ("workshop" if app == "screw-workshop" else "kogo")
    src = f"/raw/{app}/{name}"
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>{CSS}</style>
</head>
<body>
  <section class="frame {theme}">
    <p class="kicker">{html.escape(kicker)}</p>
    <div class="rule"></div>
    <h1>{title}</h1>
    <p class="sub">{html.escape(sub)}</p>
    <div class="shot"><img src="{src}" alt="" style="object-position: {focus}"></div>
  </section>
</body>
</html>
"""


def feature_page(slug: str, name: str, tagline: str, theme: str, shots: list[str]) -> str:
    imgs = "".join(f'<img src="/raw/{slug}/{html.escape(s)}" alt="">' for s in shots)
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>{FEATURE_CSS}</style>
</head>
<body>
  <section class="banner {theme}">
    <div class="left">
      <img class="icon" src="/icons/{slug}.png" alt="">
      <p class="name">{html.escape(name)}</p>
      <p class="tagline">{html.escape(tagline)}</p>
    </div>
    <div class="phones">{imgs}</div>
  </section>
</body>
</html>
"""


def serve(directory: Path) -> tuple[socketserver.TCPServer, int]:
    handler = lambda *args, **kwargs: http.server.SimpleHTTPRequestHandler(  # noqa: E731
        *args, directory=str(directory), **kwargs
    )
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, httpd.server_address[1]


def shoot(url: str, png: Path, size: tuple[int, int]) -> None:
    cmd = [
        CHROME,
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        f"--window-size={size[0]},{size[1]}",
        f"--screenshot={png}",
        url,
    ]
    for attempt in range(4):
        run = list(cmd)
        if attempt > 0:
            run.append(f"--user-data-dir={png}.profile{attempt}")
            time.sleep(1.5)
        if subprocess.run(run, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0:
            return
    raise RuntimeError(f"chrome screenshot failed after retries: {url}")


def to_jpeg(png: Path, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        ["sips", "-s", "format", "jpeg", "-s", "formatOptions", "92", str(png), "--out", str(dest)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )


def main() -> None:
    if WORK.exists():
        shutil.rmtree(WORK)
    web = WORK / "web"
    web.mkdir(parents=True)
    (web / "raw").symlink_to(RAW)
    (web / "icons").symlink_to(ICONS)
    frames = web / "frames"
    frames.mkdir()

    jobs: list[tuple[str, Path]] = []
    for app, slides in SLIDES.items():
        for i, (raw_name, kicker, title, sub, focus) in enumerate(slides, 1):
            file_name = f"{app}-{i}.html"
            (frames / file_name).write_text(
                page(app, raw_name, kicker, title, sub, focus), encoding="utf-8"
            )
            jobs.append((f"/frames/{file_name}", PUBLIC / app / f"{i}.jpg"))
        # feature graphic
        name, tagline, theme = FEATURE[app]
        ffile = f"{app}-feature.html"
        shots = [s[0] for s in slides[:3]]
        (frames / ffile).write_text(feature_page(app, name, tagline, theme, shots), encoding="utf-8")
        jobs.append((f"/frames/{ffile}", OUT / app / "feature-graphic.jpg"))

    httpd, port = serve(web)
    try:
        for i, (url_path, dest) in enumerate(jobs, 1):
            png = WORK / f"{i}.png"
            size = (FW, FH) if "feature" in url_path else (W, H)
            shoot(f"http://127.0.0.1:{port}{url_path}", png, size)
            to_jpeg(png, dest)
            print(f"{dest}")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
