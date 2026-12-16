import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import GlowField from '@/components/ui/GlowField'

interface FooterCTAProps {
  locale: string
}

export default function FooterCTA({ locale }: FooterCTAProps) {
  const t = useTranslations('footerCta')

  const prefix = locale === 'en' ? '/en' : '/fr'

  return (
    <section className="relative isolate bg-kaki-deep py-24 lg:py-36 px-5 lg:px-12 text-center overflow-hidden">
      {/* Canopée d'automne, voilée de kaki pour garder le texte lisible */}
      <Image
        src="/automne/canopee-doree.jpg"
        alt=""
        fill
        className="object-cover object-[50%_50%]"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-kaki-deep/75" aria-hidden="true" />
      <GlowField />

      <div className="relative max-w-[1400px] mx-auto flex flex-col items-center">
        <h2
          className="font-display text-white whitespace-pre-line mb-6"
          style={{ fontSize: 'clamp(36px, 5vw, 76px)', lineHeight: 1.04 }}
        >
          {t('title')}
        </h2>

        <p className="font-sans text-white text-[18px] lg:text-[20px] leading-[1.65] max-w-[460px] mb-9">
          {t('subtitle')}
        </p>

        <Link href={`${prefix}/modeles`} className="btn bg-white text-ink border-white hover:bg-amber hover:border-amber">
          {t('cta')}
        </Link>
      </div>
    </section>
  )
}
