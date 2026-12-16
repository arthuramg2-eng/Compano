import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { getModelBySlug } from '@/lib/models'

interface HeroSectionProps {
  locale: string
}

export default function HeroSection({ locale }: HeroSectionProps) {
  const t      = useTranslations('hero')
  const tStats = useTranslations('about')

  const prefix = locale === 'en' ? '/en' : '/fr'

  // Le vélo de la photo produit — sa carte mène droit à la fiche
  const featured = getModelBySlug('fz3-plus')!

  const stats = [
    { num: tStats('stat1_num'), label: tStats('stat1_label') },
    { num: tStats('stat2_num'), label: tStats('stat2_label') },
    { num: tStats('stat3_num'), label: tStats('stat3_label') },
  ]

  return (
    <section className="bg-white pt-[72px]">
      <div className="max-w-[1496px] mx-auto px-5 lg:px-12 pt-6 pb-14 lg:pt-10 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 lg:gap-14 items-center">

          {/* Texte */}
          <div className="order-2 lg:order-1">
            <h1
              className="font-display text-ink mb-6"
              style={{ fontSize: 'clamp(40px, 5.2vw, 84px)', lineHeight: 1 }}
            >
              <span className="block">{t('line1')}</span>
              <span className="block text-orange">{t('line2')}</span>
            </h1>

            <p className="font-sans text-muted text-[18px] lg:text-[20px] leading-[1.6] max-w-[460px] mb-8">
              {t('subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link href={`${prefix}/modeles`} className="btn btn-primary">
                {t('cta_primary')}
              </Link>
              <Link href={`${prefix}#detaillants`} className="btn btn-secondary">
                {t('cta_secondary')}
              </Link>
            </div>

            <dl className="grid grid-cols-3 border-t border-line pt-6 max-w-[520px]">
              {stats.map((stat, i) => (
                <div key={i} className={i > 0 ? 'pl-5 border-l border-line' : 'pr-5'}>
                  <dd className="font-display text-ink text-[26px] lg:text-[32px] leading-none">{stat.num}</dd>
                  <dt className="font-sans text-[15px] text-muted mt-2">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Photo d'automne + carte du vélo */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/3] lg:aspect-[6/5] rounded-[24px] overflow-hidden bg-kaki">
              <Image
                src="/automne/route-foret.jpg"
                alt={locale === 'en'
                  ? 'A long quiet road running through a tunnel of golden autumn trees'
                  : "Une longue route tranquille filant sous un tunnel d'arbres dorés"}
                fill
                className="object-cover object-[50%_58%]"
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
              />
            </div>

            <Link
              href={`${prefix}/modeles/${featured.slug}`}
              className="group absolute left-3 bottom-3 sm:left-5 sm:bottom-5 lg:-left-10 lg:bottom-8 2xl:-left-14 w-[240px] sm:w-[300px] lg:w-[330px] xl:w-[380px] 2xl:w-[440px] bg-white rounded-[24px] p-3.5 sm:p-4 lg:p-5 shadow-[0_14px_44px_rgba(38,35,28,0.24)]"
            >
              <div className="relative aspect-[2/1] bg-stage rounded-[16px]">
                <Image
                  src="/image_no_bg.png"
                  alt=""
                  fill
                  className="object-contain"
                  style={{ filter: 'drop-shadow(0 8px 10px rgba(38,35,28,0.18))' }}
                  sizes="(max-width: 640px) 240px, (max-width: 1280px) 330px, 440px"
                  priority
                />
              </div>
              <div className="flex items-baseline justify-between gap-3 mt-3 px-1">
                <span className="font-display text-ink text-[24px] sm:text-[28px] lg:text-[32px] leading-none group-hover:text-orange-deep transition-colors duration-150">
                  {featured.name}
                </span>
                <span className="font-sans text-[17px] sm:text-[18px] lg:text-[19px] font-semibold text-ink whitespace-nowrap">
                  {locale === 'fr' ? featured.price_fr : featured.price_en} <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
