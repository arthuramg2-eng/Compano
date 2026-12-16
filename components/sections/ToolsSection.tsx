import Link from 'next/link'
import { useTranslations } from 'next-intl'
import GlowField from '@/components/ui/GlowField'

type Guide = {
  label: string
  href_consult: string
  href_download: string
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M8 1v9M4.5 6.5 8 10l3.5-3.5M2 13h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function ToolsSection() {
  const t = useTranslations('pages.tools')

  const guides = t.raw('guides') as Guide[]

  return (
    <section className="bg-white pb-20 lg:pb-28 px-5 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="relative isolate overflow-hidden bg-stage rounded-[24px] px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          <GlowField variant="warm" />
          <h2 className="relative eyebrow mb-6">{t('guides_eyebrow')}</h2>

          <ul className="relative flex flex-col gap-3">
            {guides.map((guide, i) => (
              <li
                key={i}
                className="bg-white rounded-[16px] px-5 py-5 lg:px-7 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <span className="font-display text-ink text-[20px] lg:text-[22px] leading-tight">
                  {guide.label}
                </span>

                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                  <Link href={guide.href_consult} className="btn btn-secondary !min-h-[48px]">
                    {t('guides_consult')}
                  </Link>
                  <Link
                    href={guide.href_download}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary !min-h-[48px]"
                  >
                    {t('guides_download')}
                    <DownloadIcon />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
