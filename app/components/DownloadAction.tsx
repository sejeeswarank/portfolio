import type { DetailedHTMLProps, HTMLAttributes } from 'react'
import Script from 'next/script'
import type { ProjectDownload } from '../data'
import Icon from './Icons'

const MS_STORE_BADGE_SCRIPT_URL = 'https://get.microsoft.com/badge/ms-store-badge.bundled.js'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'ms-store-badge': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        productid: string
        'window-mode'?: 'full' | 'direct' | 'popup'
        theme?: 'auto' | 'dark' | 'light'
        size?: 'large' | 'medium' | 'small'
        language?: string
        animation?: 'on' | 'off'
      }
    }
  }
}

type DownloadVariant = 'card' | 'featured' | 'detail'

/**
 * Renders a project release action as either the interactive Microsoft Store web component badge or a platform button.
 */
export default function DownloadAction({
  projectName,
  download,
  variant,
}: Readonly<{
  projectName: string
  download: ProjectDownload
  variant: DownloadVariant
}>) {
  if (download.msStoreBadge) {
    const badge = download.msStoreBadge
    return (
      <>
        <Script
          id="ms-store-badge-script"
          src={MS_STORE_BADGE_SCRIPT_URL}
          type="module"
          strategy="afterInteractive"
        />
        <ms-store-badge
          productid={badge.productId}
          window-mode={badge.windowMode}
          theme={badge.theme}
          size={badge.size}
          language={badge.language}
          animation={badge.animation}
        />
      </>
    )
  }

  if (variant === 'card') {
    return (
      <a
        href={download.url}
        target="_blank"
        rel="noopener noreferrer"
        title={download.title}
        aria-label={`${projectName} ${download.title}`}
        className="h-10 px-2.5 border border-[#E8E4DE] bg-white rounded-xl flex items-center justify-center gap-1.5 text-[#888] hover:border-[#1B4FD8] hover:text-[#1B4FD8] transition-all duration-200"
      >
        <Icon name={download.platform} size={15} />
        <span className="text-[11px] font-semibold tracking-wide">{download.label}</span>
      </a>
    )
  }

  const label = variant === 'detail' ? download.title : download.label
  const paddingClass = variant === 'detail' ? 'px-5 py-2.5' : 'px-5 md:px-6 py-2.5 md:py-3'

  return (
    <a
      href={download.url}
      target="_blank"
      rel="noopener noreferrer"
      title={download.title}
      aria-label={`${projectName} ${download.title}`}
      className={`border-2 border-[#E8E4DE] text-[#1A1A1A] text-sm font-semibold ${paddingClass} rounded-xl hover:border-[#1A1A1A] transition-colors flex items-center gap-2`}
    >
      <Icon name={download.platform} size={15} /> {label}
    </a>
  )
}
