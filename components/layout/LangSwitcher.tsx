'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface LangSwitcherProps {
  locale: string
}

export default function LangSwitcher({ locale }: LangSwitcherProps) {
  const pathname = usePathname()

  // Build alternate locale path
  // With localePrefix:'always', usePathname() returns the full path (/fr/... or /en/...)
  // Strip the current locale prefix before swapping
  const getAltPath = () => {
    // Strip current locale prefix, then add the target locale prefix
    // (localePrefix:'always' means both /fr/... and /en/... are used)
    const stripped = pathname.replace(/^\/(fr|en)/, '') || '/'
    const target = locale === 'fr' ? 'en' : 'fr'
    return `/${target}${stripped === '/' ? '' : stripped}`
  }

  const frPath = locale === 'fr' ? pathname : getAltPath()
  const enPath = locale === 'en' ? pathname : getAltPath()

  return (
    <div className="flex items-center font-sans text-[15px] font-semibold">
      <Link
        href={frPath}
        lang="fr"
        aria-label="Français"
        aria-current={locale === 'fr' ? 'true' : undefined}
        className={`flex items-center justify-center min-w-[44px] min-h-[44px] ${locale === 'fr' ? 'text-ink underline decoration-orange decoration-2 underline-offset-[6px]' : 'text-ink/60 hover:text-ink transition-colors'}`}
      >
        FR
      </Link>
      <span className="text-ink/25" aria-hidden="true">|</span>
      <Link
        href={enPath}
        lang="en"
        aria-label="English"
        aria-current={locale === 'en' ? 'true' : undefined}
        className={`flex items-center justify-center min-w-[44px] min-h-[44px] ${locale === 'en' ? 'text-ink underline decoration-orange decoration-2 underline-offset-[6px]' : 'text-ink/60 hover:text-ink transition-colors'}`}
      >
        EN
      </Link>
    </div>
  )
}
