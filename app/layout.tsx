import { cookies } from 'next/headers'
import { Archivo, Atkinson_Hyperlegible_Next } from 'next/font/google'

// Titres : Archivo avec l'axe de largeur, pour rappeler les lettres larges du logo
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
})

// Texte courant : conçue pour la lisibilité (lecteurs malvoyants)
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  variable: '--font-atkinson',
  display: 'swap',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const locale = cookieStore.get('NEXT_LOCALE')?.value ?? 'fr'
  return (
    <html lang={locale} className={`${archivo.variable} ${atkinson.variable}`}>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  )
}
