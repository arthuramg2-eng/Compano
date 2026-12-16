import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

interface Props {
  locale: string
}

export default function AboutStorySection({ locale }: Props) {
  const t      = useTranslations('pages.about')
  const prefix = locale === 'en' ? '/en' : '/fr'

  type Milestone = { year: string; text: string }
  const milestones = t.raw('milestones') as Milestone[]

  const stats = [
    { num: t('stat1_num'), label: t('stat1_label') },
    { num: t('stat2_num'), label: t('stat2_label') },
    { num: t('stat3_num'), label: t('stat3_label') },
  ]

  const h2Style = { fontSize: 'clamp(26px, 2.8vw, 38px)', lineHeight: 1.1 }
  const body    = 'font-sans text-[17px] leading-[1.75] text-muted max-w-[600px]'

  return (
    <section className="bg-white px-5 lg:px-12 pb-20 lg:pb-28">
      <div className="max-w-[1400px] mx-auto">

        {/* ── Histoire ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-20 mb-16 lg:mb-24">

          <div>
            <div className="mb-12">
              <h2 className="font-display text-ink mb-4" style={h2Style}>
                {t('origins_title')}
              </h2>
              <p className={body}>{t('origins_text')}</p>
            </div>

            <div className="mb-12">
              <h2 className="font-display text-ink mb-4" style={h2Style}>
                {t('motor_title')}
              </h2>
              <p className={`${body} mb-4`}>{t('motor_text1')}</p>
              <p className={`${body} mb-5`}>{t('motor_text2')}</p>
              <p className="font-sans text-[18px] leading-[1.6] text-ink font-semibold max-w-[600px] border-l-[3px] border-orange pl-5">
                {t('motor_text3')}
              </p>
            </div>

            <dl className="grid grid-cols-3 border-t border-line pt-7 mb-9 max-w-[600px]">
              {stats.map((stat, i) => (
                <div key={i} className={i > 0 ? 'border-l border-line pl-5' : 'pr-5'}>
                  <dd className="font-display text-ink" style={{ fontSize: 'clamp(26px, 3vw, 40px)', lineHeight: 1 }}>
                    {stat.num}
                  </dd>
                  <dt className="font-sans text-[15px] text-muted mt-2">{stat.label}</dt>
                </div>
              ))}
            </dl>

            <Link href={`${prefix}/modeles`} className="btn btn-primary">
              {t('cta_models')}
            </Link>
          </div>

          <div className="relative rounded-[24px] overflow-hidden bg-stage min-h-[360px] lg:min-h-[520px]">
            <Image
              src="/automne/allee-hetres.jpg"
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>

        {/* ── Parcours — une vraie chronologie, donc ordonnée ── */}
        <div className="bg-stage rounded-[24px] px-6 py-10 lg:px-12 lg:py-14">
          <h2 className="eyebrow mb-8">{t('timeline_title')}</h2>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map(({ year, text }) => (
              <li key={year} className="border-t-[3px] border-orange pt-5">
                <p className="font-display text-ink mb-2" style={{ fontSize: 'clamp(28px, 3vw, 40px)', lineHeight: 1 }}>
                  {year}
                </p>
                <p className="font-sans text-[16px] leading-[1.65] text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  )
}
