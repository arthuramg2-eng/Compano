'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { Model } from '@/lib/models'

interface Props {
  model: Model
  locale: string
}

export default function ProductHeroSection({ model, locale }: Props) {
  const t = useTranslations('pages.product')
  const prefix = locale === 'en' ? '/en' : '/fr'

  const colors = locale === 'fr' ? model.specs.colors_fr : model.specs.colors_en
  const allImages = model.images.length > 0 ? model.images : [model.image]
  const [activeImg, setActiveImg] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const prev = () => setActiveImg((i) => (i - 1 + allImages.length) % allImages.length)
  const next = () => setActiveImg((i) => (i + 1) % allImages.length)

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 40) delta > 0 ? next() : prev()
    touchStartX.current = null
  }

  const electricalSpecs = [
    { label: t('motor_label'),           value: model.specs.motor },
    { label: t('torque_label'),          value: model.specs.torque },
    { label: t('battery_label'),         value: model.specs.battery },
    { label: t('range_assist_label'),    value: model.specs.range_assist },
    { label: t('range_throttle_label'),  value: model.specs.range_throttle },
    { label: t('sensors_label'),         value: model.specs.sensors },
  ]

  const arrowBtn =
    'flex items-center justify-center w-12 h-12 rounded-full bg-white border border-ink/25 text-ink hover:bg-ink hover:text-white hover:border-ink transition-colors duration-150'

  return (
    <section className="bg-white pt-[72px] pb-12 lg:pb-16">
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12">

        {/* Retour */}
        <div className="py-4 lg:py-6">
          <Link
            href={`${prefix}/modeles`}
            className="inline-flex items-center gap-2 min-h-[44px] font-sans text-[16px] font-medium text-muted hover:text-ink hover:underline underline-offset-4"
          >
            <span aria-hidden="true">←</span> {locale === 'fr' ? 'Modèles' : 'Models'}
          </Link>
        </div>

        {/* min-w-0 sur les deux colonnes = clé anti-overflow */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:gap-14 items-start">

          {/* ── Galerie ── */}
          <div className="min-w-0">
            <div
              className="relative w-full aspect-[4/3] bg-white border border-line rounded-[24px] overflow-hidden"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <Image
                key={allImages[activeImg]}
                src={allImages[activeImg]}
                alt={`${model.name} — ${activeImg + 1}`}
                fill
                className="object-contain object-center"
                sizes="(max-width: 1024px) 100vw, calc(100vw - 520px)"
                priority={activeImg === 0}
              />
            </div>

            {allImages.length > 1 && (
              <>
                {/* Flèches toujours visibles + compteur */}
                <div className="flex items-center justify-between mt-4">
                  <button type="button" onClick={prev} aria-label={t('carousel_prev')} className={arrowBtn}>
                    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 2L4 7l5 5" />
                    </svg>
                  </button>
                  <span className="font-sans text-[16px] font-medium text-muted tabular-nums" aria-live="polite">
                    {activeImg + 1} / {allImages.length}
                  </span>
                  <button type="button" onClick={next} aria-label={t('carousel_next')} className={arrowBtn}>
                    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 2l5 5-5 5" />
                    </svg>
                  </button>
                </div>

                {/* Vignettes */}
                <div className="grid grid-cols-5 sm:grid-cols-7 lg:grid-cols-9 gap-2 mt-4">
                  {allImages.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImg(i)}
                      aria-label={`Image ${i + 1}`}
                      aria-current={i === activeImg ? 'true' : undefined}
                      className={`relative aspect-square rounded-[10px] overflow-hidden bg-white border-2 transition-colors duration-150 ${
                        i === activeImg ? 'border-orange' : 'border-line hover:border-ink/40'
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-contain p-1" sizes="96px" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── Fiche ── */}
          <div className="min-w-0 lg:sticky lg:top-[104px] flex flex-col">

            <h1
              className="font-display text-ink"
              style={{ fontSize: 'clamp(48px, 5vw, 76px)', lineHeight: 1 }}
            >
              {model.name}
            </h1>

            <p className="mt-3 font-sans text-[28px] font-semibold text-ink leading-none">
              {locale === 'fr' ? model.price_fr : model.price_en}
            </p>

            <p className="mt-5 self-start font-sans text-[15px] font-semibold text-orange-deep bg-orange/10 rounded-full px-4 py-2">
              {t('vaa_badge')}
            </p>

            <ul className="flex flex-wrap gap-2 mt-5">
              {(locale === 'fr' ? model.pills_fr : model.pills_en).map((pill) => (
                <li
                  key={pill}
                  className="font-sans text-[15px] font-medium text-ink border border-line rounded-full px-3.5 py-1"
                >
                  {pill}
                </li>
              ))}
            </ul>

            <Link href={`${prefix}#detaillants`} className="btn btn-primary w-full mt-7 !min-h-[58px] !text-[17px]">
              {t('find_dealer')}
            </Link>

            {/* Taille + couleurs */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5 mt-8 pt-7 border-t border-line">
              <div>
                <dt className="font-sans text-[15px] font-bold text-ink mb-1">{t('size_label')}</dt>
                <dd className="font-sans text-[16px] text-muted leading-[1.55]">
                  {locale === 'fr' ? model.size_fr : model.size_en}
                </dd>
              </div>

              {colors.length > 0 && (
                <div>
                  <dt className="font-sans text-[15px] font-bold text-ink mb-1">{t('colors_label')}</dt>
                  <dd className="font-sans text-[16px] text-muted leading-[1.55]">{colors.join(' · ')}</dd>
                </div>
              )}
            </dl>

            {/* Specs électriques */}
            <dl className="mt-7 border-t border-line">
              {electricalSpecs.map(({ label, value }) => (
                <div key={label} className="flex justify-between items-baseline py-3 gap-5 min-w-0 border-b border-line">
                  <dt className="font-sans text-[15px] text-muted shrink-0">{label}</dt>
                  <dd className="font-sans text-[16px] font-medium text-ink text-right min-w-0 break-words">{value}</dd>
                </div>
              ))}
            </dl>

          </div>
        </div>
      </div>
    </section>
  )
}
