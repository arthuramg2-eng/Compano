import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { MODELS } from '@/lib/models'

interface ModelDetailsSectionProps {
  locale: string
}

export default function ModelDetailsSection({ locale }: ModelDetailsSectionProps) {
  const t      = useTranslations('modelDetails')
  const prefix = locale === 'en' ? '/en' : '/fr'

  const rows = [
    { slug: 'fz3-plus', bodyStrong: t('fz3_strong'), bodyNormal: t('fz3_normal'), anchorId: 'fz3' },
    { slug: 'fz2-plus', bodyStrong: t('fz2_strong'), bodyNormal: t('fz2_normal'), anchorId: 'fz2' },
    { slug: 'se2',      bodyStrong: t('se2_strong'), bodyNormal: '',              anchorId: 'se2' },
    { slug: 'rx1-plus', bodyStrong: t('rx1_strong'), bodyNormal: t('rx1_normal'), anchorId: 'rx1' },
  ]

  return (
    <section className="bg-white px-5 lg:px-12 pb-20 lg:pb-28">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-16 lg:gap-24">
        {rows.map((row, i) => {
          const model   = MODELS.find((m) => m.slug === row.slug)!
          const href    = `${prefix}/modeles/${model.slug}`
          const price   = locale === 'fr' ? model.price_fr : model.price_en
          const pills   = locale === 'fr' ? model.pills_fr : model.pills_en
          const reverse = i % 2 === 1

          return (
            <article
              key={model.slug}
              id={row.anchorId}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
            >
              <Link
                href={href}
                className={`stage relative block aspect-[4/3] transition-colors duration-150 hover:bg-stage-hover ${reverse ? 'lg:order-2' : ''}`}
                aria-label={model.name}
              >
                <Image
                  src={model.image}
                  alt={model.name}
                  fill
                  className="stage-photo object-contain p-6"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={i === 0}
                />
              </Link>

              <div className={reverse ? 'lg:order-1' : ''}>
                <div className="flex items-baseline gap-5 mb-4">
                  <h2
                    className="font-display text-ink"
                    style={{ fontSize: 'clamp(38px, 4.4vw, 64px)', lineHeight: 1 }}
                  >
                    {model.name}
                  </h2>
                  <span className="font-sans text-[22px] font-semibold text-ink">{price}</span>
                </div>

                <ul className="flex flex-wrap gap-2 mb-6">
                  {pills.map((pill) => (
                    <li
                      key={pill}
                      className="font-sans text-[15px] font-medium text-ink border border-line rounded-full px-3.5 py-1"
                    >
                      {pill}
                    </li>
                  ))}
                </ul>

                <p className="font-sans text-[17px] leading-[1.7] text-ink mb-4 max-w-[560px]">
                  {row.bodyStrong}
                </p>
                {row.bodyNormal && (
                  <p className="font-sans text-[17px] leading-[1.7] text-muted max-w-[560px]">
                    {row.bodyNormal}
                  </p>
                )}

                <Link href={href} className="btn btn-primary mt-8">
                  {t('cta')}
                </Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
