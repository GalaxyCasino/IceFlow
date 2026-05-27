import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const { language, setLanguage, t } = useTranslation()

  const NAV_ITEMS = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.shop'), href: '#shop' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileOpen(false)
  }

  const toggleLanguage = () => {
    if (language === 'az') setLanguage('en')
    else if (language === 'en') setLanguage('ru')
    else setLanguage('az')
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-3'
          : 'py-5'
      }`}
    >
      <div
        className={`mx-auto max-w-7xl px-6 transition-all duration-500 ${
          isScrolled ? 'liquid-glass rounded-full mx-4 md:mx-auto' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href="#"
            className="text-xl font-bold tracking-tight text-pure-white"
            style={{ fontFamily: "'Inter Tight', system-ui, sans-serif" }}
          >
            ICE<span className="text-ice-cyan">FLOW</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm text-white/70 hover:text-ice-cyan transition-colors duration-300 tracking-wide uppercase"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="text-sm font-bold text-white hover:text-ice-cyan transition-colors"
            >
              {language.toUpperCase()}
            </button>
            <a
              href="#shop"
              onClick={(e) => handleNavClick(e, '#shop')}
              className="hidden md:inline-flex items-center px-5 py-2 text-sm font-medium text-deep-space bg-ice-cyan rounded-sm hover:shadow-ice-glow transition-all duration-300 tracking-wide uppercase"
            >
              {t('nav.buy')}
            </a>

            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden text-pure-white p-2 ml-2"
            >
              {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div className="md:hidden liquid-glass mt-2 mx-4 rounded-lg p-4">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm text-white/70 hover:text-ice-cyan transition-colors duration-300 tracking-wide uppercase py-2"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#shop"
              onClick={(e) => handleNavClick(e, '#shop')}
              className="inline-flex items-center justify-center px-5 py-2 text-sm font-medium text-deep-space bg-ice-cyan rounded-sm tracking-wide uppercase"
            >
              {t('nav.buy')}
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
