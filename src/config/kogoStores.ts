/**
 * KOGO store URLs and marketed versions (Japanese / TOPIK Korean / HSK Chinese).
 */
function trimEnv(value: string | undefined): string {
  return (value ?? '').trim()
}

export const KOGO_APP_VERSION = trimEnv(import.meta.env.VITE_KOGO_APP_VERSION) || '0.1.32'
export const KOGO_TOPIK_APP_VERSION = trimEnv(import.meta.env.VITE_KOGO_TOPIK_APP_VERSION) || '0.1.2'
export const KOGO_HSK_APP_VERSION = trimEnv(import.meta.env.VITE_KOGO_HSK_APP_VERSION) || '0.1.8'

export const KOGO_ANDROID_STORE_URL =
  trimEnv(import.meta.env.VITE_KOGO_ANDROID_URL) ||
  'https://play.google.com/store/apps/details?id=com.kogo.study'

export const KOGO_TOPIK_ANDROID_STORE_URL =
  trimEnv(import.meta.env.VITE_KOGO_TOPIK_ANDROID_URL) ||
  'https://play.google.com/store/apps/details?id=com.kogo.topik'

export const KOGO_HSK_ANDROID_STORE_URL =
  trimEnv(import.meta.env.VITE_KOGO_HSK_ANDROID_URL) ||
  'https://play.google.com/store/apps/details?id=com.xiaowu950330.hskstudy'
