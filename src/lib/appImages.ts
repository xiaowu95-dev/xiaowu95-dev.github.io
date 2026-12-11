/**
 * App screenshot posters in `public/images/<app>/`.
 * Add an image by dropping the file into the app dir and appending the
 * filename to the app's list here (order = carousel order).
 */
const FILES = {
  'kogo-japanese': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg'],
  'kogo-topik': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg'],
  'kogo-hsk': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg'],
  'time-age': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg'],
  'screw-workshop': ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg', '6.jpg', '7.jpg', '8.jpg'],
} as const

export type AppSlug = keyof typeof FILES

export function appImageUrls(app: AppSlug): string[] {
  return FILES[app].map((name) => `${import.meta.env.BASE_URL}images/${app}/${name}`)
}
