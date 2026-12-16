import Link from 'next/link'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import type { Model } from '@/lib/models'
import { getOtherModels } from '@/lib/models'

interface Props {
  model: Model
  locale: string
}

const SLUG_KEY: Record<string, string> = {
  'fz2-plus': 'fz2',
  'fz3-plus': 'fz3',
  'se2':      'se2',
  'rx1-plus': 'rx1',
}

export default function ProductDetailsSection({ model, locale }: Props) {
  const t        = useTranslations('pages.product')
  const prefix   = locale === 'en' ? '/en' : '/fr'
  const key      = SLUG_KEY[model.slug] ?? model.slug
  const desc1Key = `${key}_desc1` as Parameters<typeof t>[0]
  const desc2Key = `${key}_desc2` as Parameters<typeof t>[0]

  const otherModels = getOtherModels(model.slug)

  const mechSpecs = locale === 'fr' ? model.mechanical_fr : model.mechanical_en
  const elecSpecs = [
    { label: t('motor_label'),           value: model.specs.motor },
    { label: t('torque_label'),          value: model.specs.torque },
    { label: t('battery_label'),         value: model.specs.battery },
    { label: t('range_assist_label'),    value: model.specs.range_assist },
    { label: t('range_throttle_label'),  value: model.specs.range_throttle },
    { label: t('sensors_label'),         value: model.specs.sensors },
  ]

  const specRow = 'flex justify-between items-baseline py-3.5 gap-6 border-b border-line'

  return (
    <>
      {/* ── Description ── */}
      <section className="bg-white px-5 lg:px-12 py-12 lg:py-20 border-t border-line">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="eyebrow mb-6">{t('description_title')}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <p className="font-sans text-[20px] leading-[1.6] text-ink font-medium">
              {t(desc1Key)}
            </p>
            <div>
              {t(desc2Key).split('\n\n').map((para, i) => (
                <p key={i} className="font-sans text-[17px] leading-[1.7] text-muted mb-5 last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* Autonomie */}
          <div className="mt-10 bg-stage rounded-[20px] px-6 py-6 lg:px-8">
            <h3 className="eyebrow mb-2">{t('range_title')}</h3>
            <p className="font-sans text-[16px] leading-[1.65] text-muted max-w-[900px]">
              {t('range_note')}
            </p>
          </div>
        </div>
      </section>

      {/* ── Spécifications ── */}
      <section className="bg-stage px-5 lg:px-12 py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto">
          <h2
            className="font-display text-ink mb-10"
            style={{ fontSize: 'clamp(30px, 3.6vw, 52px)', lineHeight: 1.05 }}
          >
            {t('specs_title')}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {/* Mécanique */}
            <div className="bg-white rounded-[24px] p-6 lg:p-9">
              <h3 className="eyebrow mb-3">{t('mechanical_title')}</h3>
              <dl>
                {mechSpecs.map((row) => (
                  <div key={row.label_fr} className={specRow}>
                    <dt className="font-sans text-[16px] text-muted shrink-0">
                      {locale === 'fr' ? row.label_fr : row.label_en}
                    </dt>
                    <dd className="font-sans text-[16px] font-medium text-ink text-right">
                      {locale === 'fr' ? row.value_fr : row.value_en}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Électrique */}
            <div className="bg-white rounded-[24px] p-6 lg:p-9 self-start">
              <h3 className="eyebrow mb-3">{t('electrical_title')}</h3>
              <dl>
                {elecSpecs.map(({ label, value }) => (
                  <div key={label} className={specRow}>
                    <dt className="font-sans text-[16px] text-muted shrink-0">{label}</dt>
                    <dd className="font-sans text-[16px] font-medium text-ink text-right">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ── Autres modèles ── */}
      <section className="bg-white px-5 lg:px-12 py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto">
          <h2
            className="font-display text-ink mb-8"
            style={{ fontSize: 'clamp(26px, 3vw, 40px)', lineHeight: 1.1 }}
          >
            {t('other_models')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {otherModels.map((m) => {
              const pills = locale === 'fr' ? m.pills_fr : m.pills_en
              const price = locale === 'fr' ? m.price_fr : m.price_en
              return (
                <Link key={m.slug} href={`${prefix}/modeles/${m.slug}`} className="group block rounded-[24px]">
                  <div className="stage relative aspect-[4/3] transition-colors duration-150 group-hover:bg-stage-hover">
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      className="stage-photo object-contain p-5"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="pt-4 px-1">
                    <div className="flex items-baseline justify-between gap-3 mb-1">
                      <h3 className="font-display text-ink text-[28px] leading-none group-hover:text-orange-deep transition-colors duration-150">
                        {m.name}
                      </h3>
                      <span className="font-sans text-[17px] font-semibold text-ink whitespace-nowrap">{price}</span>
                    </div>
                    <p className="font-sans text-[15px] text-muted">{pills.join(' · ')}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
