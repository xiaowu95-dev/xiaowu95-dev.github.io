import { motion } from 'framer-motion'
import { CalendarDays, Hammer, Puzzle, Wrench } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AppStory } from '@/components/AppStory'
import { PhoneMockup } from '@/components/PhoneMockup'
import { SiteFooter } from '@/components/SiteFooter'
import { SiteHeader } from '@/components/SiteHeader'
import { SplitDownloadButton } from '@/components/SplitDownloadButton'
import { SCREW_WORKSHOP_ANDROID_STORE_URL, SCREW_WORKSHOP_ANDROID_VERSION } from '@/config/screwWorkshopStores'
import { getMessage } from '@/i18n/messages'
import { useI18n } from '@/i18n/useI18n'
import { appImageUrls } from '@/lib/appImages'

const featureDefs = [
  { id: 'puzzle' as const, icon: Puzzle },
  { id: 'order' as const, icon: Wrench },
  { id: 'restore' as const, icon: Hammer },
  { id: 'daily' as const, icon: CalendarDays },
]

const FEATURE_KEYS: Record<(typeof featureDefs)[number]['id'], readonly [string, string]> = {
  puzzle: ['screwWorkshop.feature1Title', 'screwWorkshop.feature1Body'],
  order: ['screwWorkshop.feature2Title', 'screwWorkshop.feature2Body'],
  restore: ['screwWorkshop.feature3Title', 'screwWorkshop.feature3Body'],
  daily: ['screwWorkshop.feature4Title', 'screwWorkshop.feature4Body'],
}

const sectionEase = [0.22, 1, 0.36, 1] as const

export default function ScrewWorkshopDetail() {
  const { locale, t } = useI18n()

  useEffect(() => {
    document.title = t('screwWorkshop.pageTitle')
    return () => {
      document.title = getMessage(locale, 'documentTitle')
    }
  }, [locale, t])

  return (
    <div className="gold-ambient flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-8 sm:pt-14">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: sectionEase }}
            className="text-sm text-gray-500"
          >
            <Link to="/" className="text-gold-500/90 transition-colors hover:text-gold-400">
              {t('screwWorkshop.back')}
            </Link>
          </motion.p>

          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: sectionEase, delay: 0.05 }}
                className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-500/90"
              >
                {t('screwWorkshop.rangeTag')}
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: sectionEase, delay: 0.1 }}
                className="mt-5 font-display text-4xl font-semibold leading-[1.08] text-heading sm:text-5xl lg:text-[3.15rem]"
              >
                {t('screwWorkshop.heroName')}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: sectionEase, delay: 0.14 }}
                className="mt-8 max-w-readable font-display text-xl font-medium leading-snug text-heading sm:text-2xl"
              >
                {t('screwWorkshop.sloganMain')}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: sectionEase, delay: 0.18 }}
                className="mt-2 max-w-readable text-base leading-relaxed text-gold-500/95 sm:text-lg"
              >
                {t('screwWorkshop.sloganSub')}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: sectionEase, delay: 0.21 }}
                className="mt-4 max-w-readable text-sm leading-relaxed text-gray-500"
              >
                {t('screwWorkshop.sloganHint')}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: sectionEase, delay: 0.26 }}
                className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-stretch"
              >
                <SplitDownloadButton
                  titleKey="screwWorkshop.storeIosTitle"
                  versionKey="screwWorkshop.storeIosVersion"
                  version={null}
                  comingSoon
                />
                <SplitDownloadButton
                  titleKey="screwWorkshop.storeAndroidTitle"
                  versionKey="screwWorkshop.storeAndroidVersion"
                  version={SCREW_WORKSHOP_ANDROID_VERSION}
                  primaryUrl={SCREW_WORKSHOP_ANDROID_STORE_URL}
                />
              </motion.div>
            </div>

            <PhoneMockup
              className="lg:justify-self-end"
              images={appImageUrls('screw-workshop')}
              appLabel={t('screwWorkshop.heroName')}
            />
          </div>
        </section>

        <AppStory prefix="screwWorkshop" />

        <section className="border-t border-white/[0.05] bg-black/15 py-20">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ duration: 0.55, ease: sectionEase }}
              className="max-w-xl"
            >
              <h2 className="font-display text-2xl text-heading sm:text-3xl">
                {t('screwWorkshop.featuresHeading')}
              </h2>
              <p className="mt-4 text-gray-400 leading-relaxed">{t('screwWorkshop.featuresSub')}</p>
            </motion.div>

            <div className="mt-14 grid gap-8 sm:grid-cols-2">
              {featureDefs.map((f, i) => {
                const Icon = f.icon
                const [titleKey, bodyKey] = FEATURE_KEYS[f.id]

                return (
                  <motion.article
                    key={f.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: sectionEase, delay: i * 0.06 }}
                    className="rounded-2xl border border-white/[0.07] bg-surface/80 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold-500/40 bg-black/35 text-gold-500">
                      <Icon className="h-5 w-5" strokeWidth={1.35} aria-hidden />
                    </div>
                    <h3 className="mt-6 font-display text-xl text-heading">
                      {t(titleKey)}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-500">{t(bodyKey)}</p>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
