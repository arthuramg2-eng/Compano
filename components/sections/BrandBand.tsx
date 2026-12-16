import { useTranslations } from 'next-intl'
import GlowField from '@/components/ui/GlowField'

// Bande d'arguments — statique, lisible d'un coup d'œil (remplace le défilement continu)
export default function BrandBand() {
  const t = useTranslations()
  const items = t.raw('band') as string[]

  return (
    <div className="relative isolate overflow-hidden bg-kaki">
      <GlowField />
      <ul className="relative max-w-[1400px] mx-auto px-5 lg:px-12 py-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-3 font-sans text-[16px] font-medium text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-amber shrink-0" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
