import Image from 'next/image'
import type { ProjectDownload } from '../data'
import Icon from './Icons'

type DownloadVariant = 'card' | 'featured' | 'detail'

/**
 * Renders a project release action as either an official store badge image or a compact platform button.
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
  if (download.badgeSrc) {
    const heightClass = variant === 'card' ? 'h-10 w-auto block' : 'h-11 w-auto block'
    return (
      <a
        href={download.url}
        target="_blank"
        rel="noopener noreferrer"
        title={download.title}
        aria-label={`${projectName} — ${download.title}`}
        className="inline-flex items-center shrink-0 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4FD8] focus-visible:ring-offset-2"
      >
        <Image
          src={download.badgeSrc}
          alt={download.title}
          width={200}
          height={72}
          unoptimized
          className={heightClass}
        />
      </a>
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
