import Image from 'next/image'
import { useTranslations } from 'next-intl'

export default function FeaturesSection() {
  const t = useTranslations('features')

  const features = [
    { title: t('item1_title'), desc: t('item1_desc') },
    { title: t('item2_title'), desc: t('item2_desc') },
    { title: t('item3_title'), desc: t('item3_desc') },
    { title: t('item4_title'), desc: t('item4_desc') },
  ]

  return (
    <section className="bg-white py-16 lg:py-24 px-5 lg:px-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

        {/* Vélo — reste en vue pendant la lecture de la liste */}
        <div className="stage relative aspect-[4/3] lg:sticky lg:top-[104px]">
          <Image
            src="https://de.cdn-website.com/d6a2614a823743da9875be7d4ec06cf4/dms3rep/multi/Compano-fz3-A.jpg"
            alt="Compano — détail cadre"
            fill
            className="stage-photo object-contain p-6"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        {/* Liste */}
        <div>
          <span className="eyebrow mb-3">{t('eyebrow')}</span>
          <h2
            className="font-display text-ink whitespace-pre-line mb-8"
            style={{ fontSize: 'clamp(34px, 4vw, 60px)', lineHeight: 1.05 }}
          >
            {t('title')}
          </h2>

          <ul className="border-b border-line">
            {features.map((feat) => (
              <li key={feat.title} className="border-t border-line py-6 flex gap-4">
                <span className="mt-[11px] w-2.5 h-2.5 rounded-full bg-orange shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-ink text-[22px] leading-tight mb-2">
                    {feat.title}
                  </h3>
                  <p className="font-sans text-[17px] text-muted leading-[1.65]">
                    {feat.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
