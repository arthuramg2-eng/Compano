import HeroSection      from '@/components/sections/HeroSection'
import BrandBand        from '@/components/sections/BrandBand'
import ModelsSection    from '@/components/sections/ModelsSection'
import StatementSection from '@/components/sections/StatementSection'
import FeaturesSection  from '@/components/sections/FeaturesSection'
import WarrantySection  from '@/components/sections/WarrantySection'
import DealersSection   from '@/components/sections/DealersSection'
import FooterCTA        from '@/components/sections/FooterCTA'

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params

  return (
    <>
      <HeroSection      locale={locale} />
      <BrandBand />
      <ModelsSection    locale={locale} />
      <StatementSection />
      <WarrantySection />
      <FeaturesSection />
      <DealersSection   locale={locale} />
      <FooterCTA        locale={locale} />
    </>
  )
}
