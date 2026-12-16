'use client'

import Script from 'next/script'
import { useTranslations } from 'next-intl'

export default function RegistrationSection() {
  const t = useTranslations('pages.registration')

  return (
    <div className="bg-white flex flex-col lg:flex-row pt-[72px]" style={{ minHeight: '100vh' }}>

      {/* Colonne gauche : contenu */}
      <div className="lg:w-[440px] xl:w-[520px] shrink-0 px-5 lg:px-12 py-10 flex flex-col justify-center">

        {/* Eyebrow */}
        <p className="eyebrow mb-4">
          {t('eyebrow')}
        </p>

        {/* Titre */}
        <h1
          className="font-display text-ink whitespace-pre-line mb-5"
          style={{ fontSize: 'clamp(36px, 3.4vw, 54px)', lineHeight: 1.05 }}
        >
          {t('title')}
        </h1>

        {/* Intro */}
        <p className="font-sans text-[17px] leading-[1.7] text-muted mb-7">
          {t('intro')}
        </p>

        {/* Numéros de série */}
        <div className="grid grid-cols-1 gap-3">
          <div className="bg-stage rounded-[16px] px-5 py-4">
            <p className="eyebrow mb-1">{t('serial_bike_label')}</p>
            <p className="font-sans text-[16px] text-ink leading-[1.6]">
              {t.rich('serial_bike_desc', { b: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>
          <div className="bg-stage rounded-[16px] px-5 py-4">
            <p className="eyebrow mb-1">{t('serial_battery_label')}</p>
            <p className="font-sans text-[16px] text-ink leading-[1.6]">
              {t.rich('serial_battery_desc', { b: (chunks) => <strong>{chunks}</strong> })}
            </p>
          </div>
        </div>

      </div>

      {/* Colonne droite : formulaire */}
      <div className="flex-1 min-h-0 flex items-center justify-center py-6 px-5 lg:pl-0 lg:pr-12">
        {/* Wrapper qui clippe la photo du haut (~300px) */}
        <div style={{ width: '520px', maxWidth: '100%', height: '480px', overflow: 'hidden', position: 'relative' }}>
          <div
            data-tf-widget={t('form_id')}
            data-tf-opacity="100"
            data-tf-iframe-props={`title=${t('form_title')}`}
            data-tf-transitive-search-params=""
            data-tf-medium="snippet"
            style={{ height: '880px', width: '100%', marginTop: '-400px' }}
          />
        </div>
        <Script src="//embed.typeform.com/next/embed.js" strategy="afterInteractive" />
      </div>

    </div>
  )
}
