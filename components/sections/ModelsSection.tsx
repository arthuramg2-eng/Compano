import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { MODELS } from '@/lib/models'

interface ModelsSectionProps {
  locale: string
}

export default function ModelsSection({ locale }: ModelsSectionProps) {
  const t = useTranslations('models')

  const prefix = locale === 'en' ? '/en' : '/fr'

  return (
    <section id="modeles" className="bg-white py-16 lg:py-24 px-5 lg:px-12">
      <div className="max-w-[1400px] mx-auto">

        {/* En-tête */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 lg:mb-12 gap-4">
          <h2
            className="font-display text-ink"
            style={{ fontSize: 'clamp(34px, 4vw, 60px)', lineHeight: 1.05 }}
          >
            {t('title')}
          </h2>
          <Link href={`${prefix}/modeles`} className="link-arrow shrink-0">
            {t('compare_cta')} <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Cartes — prix et specs visibles sans survol */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-6 gap-y-12">
          {MODELS.map((model) => {
            const desc  = locale === 'fr' ? model.desc_fr  : model.desc_en
            const pills = locale === 'fr' ? model.pills_fr : model.pills_en
            const price = locale === 'fr' ? model.price_fr : model.price_en

            return (
              <Link
                key={model.slug}
                href={`${prefix}/modeles/${model.slug}`}
                className="group flex flex-col rounded-[24px]"
              >
                <div className="stage relative aspect-[4/3] transition-colors duration-150 group-hover:bg-stage-hover">
                  <Image
                    src={model.image}
                    alt={model.name}
                    fill
                    className="stage-photo object-contain p-5"
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  />
                </div>

                <div className="flex flex-col flex-1 pt-5 px-1">
                  <div className="flex items-baseline justify-between gap-3 mb-3">
                    <h3 className="font-display text-ink text-[30px] leading-none">{model.name}</h3>
                    <span className="font-sans text-[18px] font-semibold text-ink whitespace-nowrap">{price}</span>
                  </div>

                  <ul className="flex flex-wrap gap-2 mb-4">
                    {pills.map((pill) => (
                      <li
                        key={pill}
                        className="font-sans text-[14px] font-medium text-ink border border-line rounded-full px-3 py-1"
                      >
                        {pill}
                      </li>
                    ))}
                  </ul>

                  <p className="font-sans text-[16px] text-muted leading-[1.6] mb-5">
                    {desc}
                  </p>

                  <span className="link-arrow mt-auto group-hover:underline">
                    {t('view_cta')} <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
