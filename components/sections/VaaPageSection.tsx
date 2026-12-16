import Image from 'next/image'
import { useTranslations } from 'next-intl'

export default function VaaPageSection() {
  const t = useTranslations('pages.garantie')

  const antivolFaq    = t.raw('antivol_faq')    as Array<{ q: string; a: string }>
  const assistanceFaq = t.raw('assistance_faq') as Array<{ q: string; a: string }>

  const body = 'font-sans text-[17px] text-muted leading-[1.75]'

  return (
    <div>

      {/* ── Bannière ── */}
      <div className="px-5 lg:px-12">
        <div className="relative max-w-[1400px] mx-auto h-[240px] sm:h-[340px] lg:h-[460px] rounded-[24px] overflow-hidden bg-stage">
          <Image
            src="https://de.cdn-website.com/d6a2614a823743da9875be7d4ec06cf4/dms3rep/multi/banner-vaa-compano-2.jpg"
            alt="Programme VAA Compano"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1400px) 100vw, 1400px"
          />
        </div>
      </div>

      {/* ── Intro — flyer + texte ── */}
      <section className="bg-white py-14 lg:py-20 px-5 lg:px-12">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-center">
          <div className="relative w-full max-w-sm mx-auto lg:mx-0 rounded-[20px] overflow-hidden border border-line" style={{ aspectRatio: '5/7' }}>
            <Image
              src="https://de.cdn-website.com/d6a2614a823743da9875be7d4ec06cf4/dms3rep/multi/flyers-compano-recto-2.jpg"
              alt="Flyer Compano VAA"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 80vw, 40vw"
            />
          </div>

          <div className="max-w-[640px]">
            <p className={`${body} mb-8`}>{t('intro')}</p>

            <div className="flex items-center gap-5 mb-5">
              <div className="relative w-[88px] h-[88px] shrink-0">
                <Image
                  src="https://de.cdn-website.com/d6a2614a823743da9875be7d4ec06cf4/dms3rep/multi/compano-Bike-sticker-ef1de941.png"
                  alt="Badge VAA Compano"
                  fill
                  className="object-contain"
                  sizes="88px"
                />
              </div>
              <h2 className="font-display text-ink" style={{ fontSize: 'clamp(24px, 2.6vw, 36px)', lineHeight: 1.12 }}>
                {t('velec_title')}
              </h2>
            </div>

            <p className={`${body} mb-4`}>{t('velec_desc1')}</p>
            <p className={body}>{t('velec_desc2')}</p>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-stage py-14 lg:py-20 px-5 lg:px-12">
        <div className="max-w-[900px] mx-auto flex flex-col gap-14">
          <FaqBlock title={t('antivol_title')} items={antivolFaq} group="faq-antivol" />
          <FaqBlock title={t('assistance_title')} items={assistanceFaq} group="faq-assistance" />
        </div>
      </section>

    </div>
  )
}

function FaqBlock({
  title,
  items,
  group,
}: {
  title: string
  items: Array<{ q: string; a: string }>
  group: string
}) {
  return (
    <div>
      <h2 className="font-display text-ink mb-6" style={{ fontSize: 'clamp(26px, 3vw, 40px)', lineHeight: 1.1 }}>
        {title}
      </h2>

      {/* <details> natif : fonctionne au clavier et sans JavaScript */}
      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <details key={i} name={group} open={i === 0} className="group bg-white rounded-[16px]">
            <summary className="flex items-center justify-between gap-5 min-h-[64px] px-5 lg:px-7 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-[16px]">
              <span className="font-sans text-[18px] font-semibold text-ink leading-snug group-open:text-orange-deep">
                {item.q}
              </span>
              <span
                className="shrink-0 w-10 h-10 rounded-full border border-ink/25 flex items-center justify-center text-ink transition-transform duration-200 group-open:rotate-45 group-open:border-orange-deep group-open:text-orange-deep"
                aria-hidden="true"
              >
                <svg width="14" height="14" viewBox="0 0 10 10" fill="none">
                  <path d="M5 0v10M0 5h10" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </summary>
            <p className="font-sans text-[17px] text-muted leading-[1.75] px-5 lg:px-7 pb-6 max-w-[760px]">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  )
}
