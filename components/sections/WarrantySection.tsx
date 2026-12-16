import Image from 'next/image'
import { useTranslations } from 'next-intl'
import GlowField from '@/components/ui/GlowField'

const WARRANTY_IMAGES = [
  'https://de.cdn-website.com/d6a2614a823743da9875be7d4ec06cf4/dms3rep/multi/garantie-macanique.jpg',
  'https://de.cdn-website.com/d6a2614a823743da9875be7d4ec06cf4/dms3rep/multi/garantie-electrique.jpg',
  'https://de.cdn-website.com/d6a2614a823743da9875be7d4ec06cf4/dms3rep/multi/garantie-cadre.jpg',
]

export default function WarrantySection() {
  const t = useTranslations('warranty')

  const items = t.raw('items') as Array<{
    num: string
    unit: string
    title: string
    desc: string
  }>

  return (
    <section className="relative isolate overflow-hidden bg-stage py-16 lg:py-24 px-5 lg:px-12">
      <GlowField variant="warm" />
      <div className="relative max-w-[1400px] mx-auto">

        {/* En-tête */}
        <div className="mb-10 lg:mb-12">
          <span className="eyebrow mb-3">{t('eyebrow')}</span>
          <h2
            className="font-display text-ink whitespace-pre-line"
            style={{ fontSize: 'clamp(34px, 4vw, 60px)', lineHeight: 1.05 }}
          >
            {t('title')}
          </h2>
        </div>

        {/* Cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <div key={i} className="bg-white rounded-[24px] overflow-hidden flex flex-col">
              <div className="relative h-[200px] bg-white">
                <Image
                  src={WARRANTY_IMAGES[i]}
                  alt=""
                  fill
                  className="object-contain p-6"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-7 lg:p-8 border-t border-line flex-1">
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="font-display text-orange text-[72px] leading-[0.85]">{item.num}</span>
                  <span className="font-sans text-[14px] font-bold tracking-[0.06em] uppercase text-ink">
                    {item.unit}
                  </span>
                </div>
                <h3 className="font-display text-ink text-[22px] leading-tight mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-[16px] text-muted leading-[1.65]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
