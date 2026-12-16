'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { usePathname } from 'next/navigation'
import LangSwitcher from './LangSwitcher'

interface HeaderProps {
  locale: string
}

export default function Header({ locale }: HeaderProps) {
  const t = useTranslations('nav')
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const prefix = locale === 'en' ? '/en' : '/fr'

  // Ferme le menu mobile à chaque changement de page
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Pas de défilement de la page derrière le menu ouvert
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const navLinks = [
    { href: `${prefix}/modeles`,        label: t('models')   },
    { href: `${prefix}/a-propos`,       label: t('about')    },
    { href: `${prefix}/outils`,         label: t('tools')    },
    { href: `${prefix}/garantie`,       label: t('warranty') },
    { href: `${prefix}/enregistrement`, label: t('register') },
    { href: `${prefix}/nous-joindre`,   label: t('contact')  },
  ]

  // Le logo est centré sur grand écran : le menu se partage de part et d'autre
  const leftLinks  = navLinks.slice(0, 3)
  const rightLinks = navLinks.slice(3)

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  const renderLink = (link: { href: string; label: string }) => {
    const active = isActive(link.href)
    return (
      <Link
        key={link.href}
        href={link.href}
        aria-current={active ? 'page' : undefined}
        className={`relative h-full flex items-center font-sans text-[16px] font-medium whitespace-nowrap transition-colors duration-150 hover:text-orange-deep ${
          active ? 'text-ink' : 'text-ink/80'
        }`}
      >
        {link.label}
        {active && <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-orange" />}
      </Link>
    )
  }

  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:text-white focus:px-5 focus:py-3 focus:rounded-full"
      >
        {locale === 'en' ? 'Skip to content' : 'Aller au contenu'}
      </a>

      <header className="fixed top-0 left-0 right-0 z-50 h-[72px] bg-white border-b border-line">
        <div className="relative w-full max-w-[1496px] mx-auto px-5 lg:px-12 h-full flex items-center justify-between gap-6">

          {/* Logo — centré à partir du format tablette */}
          <Link
            href={prefix}
            className="flex items-center shrink-0 min-h-[48px] sm:absolute sm:left-1/2 sm:top-0 sm:h-full sm:-translate-x-1/2"
            aria-label="Compano"
          >
            <Image
              src="/logo_black.png"
              alt="Compano"
              width={220}
              height={48}
              className="object-contain w-auto h-10 sm:h-14 xl:h-12 2xl:h-[60px]"
              priority
            />
          </Link>

          {/* Gauche : langue + première moitié du menu — écran large */}
          <div className="hidden xl:flex items-center h-full gap-5 shrink-0">
            <LangSwitcher locale={locale} />
            <nav className="flex items-center h-full gap-6 2xl:gap-7" aria-label={locale === 'en' ? 'Main' : 'Principale'}>
              {leftLinks.map(renderLink)}
            </nav>
          </div>

          {/* Droite : seconde moitié du menu + détaillants — écran large */}
          <div className="hidden xl:flex items-center h-full gap-5 shrink-0">
            <nav
              className="flex items-center h-full gap-6 2xl:gap-7"
              aria-label={locale === 'en' ? 'Main (continued)' : 'Principale (suite)'}
            >
              {rightLinks.map(renderLink)}
            </nav>
            <Link href={`${prefix}#detaillants`} className="btn btn-primary !min-h-[46px] !py-2">
              {t('dealers_short')}
            </Link>
          </div>

          {/* Bouton menu — mobile et tablette */}
          <button
            type="button"
            className="xl:hidden ml-auto flex items-center gap-3 min-h-[48px] pl-4 pr-3 -mr-3 font-sans text-[16px] font-semibold text-ink"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
          >
            <span>{mobileOpen ? (locale === 'en' ? 'Close' : 'Fermer') : 'Menu'}</span>
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className={`block w-6 h-[2px] bg-ink transition-transform duration-200 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-6 h-[2px] bg-ink transition-opacity duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-[2px] bg-ink transition-transform duration-200 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </span>
          </button>
        </div>
      </header>

      {/* Menu mobile */}
      {mobileOpen && (
        <div id="menu-mobile" className="xl:hidden fixed inset-0 z-40 bg-white overflow-y-auto pt-[72px]">
          <nav className="flex flex-col px-5 pt-4 pb-10 max-w-[640px] mx-auto">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[64px] border-b border-line font-display text-[24px] ${
                    active ? 'text-orange-deep' : 'text-ink'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                  <span aria-hidden="true" className="text-ink/40 text-[20px]">→</span>
                </Link>
              )
            })}
            <Link
              href={`${prefix}#detaillants`}
              className="btn btn-primary mt-8 w-full"
              onClick={() => setMobileOpen(false)}
            >
              {t('dealers')}
            </Link>
            <div className="mt-6 flex justify-center">
              <LangSwitcher locale={locale} />
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
