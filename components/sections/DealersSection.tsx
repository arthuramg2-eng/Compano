import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

interface DealersSectionProps {
  locale: string
}

export default function DealersSection({ locale }: DealersSectionProps) {
  const t = useTranslations('dealers')
  const prefix = locale === 'en' ? '/en' : '/fr'

  return (
    <section id="detaillants" className="bg-white px-5 lg:px-12 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto bg-stage rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-2">

        <div className="relative min-h-[260px] sm:min-h-[340px] lg:min-h-[460px] bg-kaki">
          <Image
            src="/automne/lac-dore.jpg"
            alt={locale === 'en'
              ? 'Golden birches along a quiet lake in autumn'
              : "Des bouleaux dorés au bord d'un lac calme à l'automne"}
            fill
            className="object-cover object-[50%_45%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="px-6 py-10 sm:px-10 lg:px-14 lg:py-16 flex flex-col justify-center">
          <span className="eyebrow mb-3">{t('eyebrow')}</span>
          <h2
            className="font-display text-ink whitespace-pre-line mb-4"
            style={{ fontSize: 'clamp(30px, 3.2vw, 48px)', lineHeight: 1.08 }}
          >
            {t('title')}
          </h2>
          <p className="font-sans text-[18px] text-muted max-w-[520px] leading-[1.65] mb-8">{t('subtitle')}</p>

          {/* Pas encore de page « détaillants » : le contact en tient lieu */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={`${prefix}/nous-joindre`} className="btn btn-primary">
              {t('cta_primary')}
            </Link>
            <Link href={`${prefix}/enregistrement`} className="btn btn-secondary">
              {t('cta_secondary')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
