export type ReleasePlatform = 'windows' | 'android'

export type ReleaseDownloadItem = {
  platform: ReleasePlatform
  label: string
  title: string
  url: string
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
      label: 'Win',
      title: 'Download for Windows (.exe)',
      url: `https://github.com/sejeeswarank/KCTracker/releases/download/v${KCTRACKER_WINDOWS_VERSION}/KCTracker.Setup.exe`,
    },
    android: {
      version: KCTRACKER_ANDROID_VERSION,
      platform: 'android' as const,
      label: 'APK',
      title: 'Download for Android (.apk)',
      url: `https://github.com/sejeeswarank/KCTracker-Andriod/releases/download/v${KCTRACKER_ANDROID_VERSION}/KC.Tracker.apk`,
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
  },
  {
    platform: RELEASES.kctracker.android.platform,
    label: RELEASES.kctracker.android.label,
    title: RELEASES.kctracker.android.title,
    url: RELEASES.kctracker.android.url,
  },
]
