export type ReleasePlatform = 'windows' | 'android'

export type MsStoreBadgeConfig = {
  productId: string
  windowMode: 'full' | 'direct' | 'popup'
  theme: 'auto' | 'dark' | 'light'
  size: 'large' | 'medium' | 'small'
  language: string
  animation: 'on' | 'off'
}

export type ReleaseDownloadItem = {
  platform: ReleasePlatform
  label: string
  title: string
  url: string
  msStoreBadge?: MsStoreBadgeConfig
}

const KCTRACKER_WINDOWS_VERSION = '2.0.0'
const KCTRACKER_ANDROID_VERSION = '1.0.0'

export const RELEASES = {
  kctracker: {
    softwareVersion: KCTRACKER_WINDOWS_VERSION,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Windows 10/11, Android',
    windows: {
      version: KCTRACKER_WINDOWS_VERSION,
      platform: 'windows' as const,
      label: 'Microsoft Store',
      title: 'Get KC Tracker from Microsoft Store',
      url: 'https://apps.microsoft.com/detail/9nlqtds6dqgm?referrer=appbadge&mode=full',
      msStoreBadge: {
        productId: '9nlqtds6dqgm',
        windowMode: 'full' as const,
        theme: 'auto' as const,
        size: 'large' as const,
        language: 'en-us',
        animation: 'on' as const,
      },
    },
    android: {
      version: KCTRACKER_ANDROID_VERSION,
      platform: 'android' as const,
      label: 'APK',
      title: 'Download for Android (.apk)',
      url: 'https://kctracker.app/downloads/KC.Tracker.apk',
    },
  },
  geofence: {
    version: '3.0.0',
  },
} as const

export const KCTRACKER_DOWNLOADS: ReleaseDownloadItem[] = [
  {
    platform: RELEASES.kctracker.windows.platform,
    label: RELEASES.kctracker.windows.label,
    title: RELEASES.kctracker.windows.title,
    url: RELEASES.kctracker.windows.url,
    msStoreBadge: RELEASES.kctracker.windows.msStoreBadge,
  },
  {
    platform: RELEASES.kctracker.android.platform,
    label: RELEASES.kctracker.android.label,
    title: RELEASES.kctracker.android.title,
    url: RELEASES.kctracker.android.url,
  },
]
