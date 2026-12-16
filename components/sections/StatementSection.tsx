import Image from 'next/image'
import { useTranslations } from 'next-intl'

export default function StatementSection() {
  const t = useTranslations('statement')

  return (
    <section className="bg-white px-5 lg:px-12 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Texte */}
        <div>
          <h2
            className="font-display text-ink mb-8"
            style={{ fontSize: 'clamp(34px, 4.2vw, 64px)', lineHeight: 1.04 }}
          >
            <span className="block">{t('line1')}</span>
            <span className="block">{t('line2')}</span>
            <span className="block text-orange">{t('line3')}</span>
          </h2>

          <div className="h-[3px] w-20 bg-orange mb-6" />
          <p className="font-sans text-muted text-[18px] leading-[1.7] max-w-[520px]">
            {t('desc')}
          </p>
        </div>

        {/* Photo */}
        <div className="relative aspect-[4/3] lg:aspect-[5/4] rounded-[24px] overflow-hidden bg-kaki">
          <Image
            src="/automne/sentier-feuilles.jpg"
            alt=""
            fill
            className="object-cover object-[50%_55%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}
