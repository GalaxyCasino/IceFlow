import { MessageSquare, Instagram, Phone } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

export default function Footer() {
  const { t } = useTranslation()

  const FOOTER_LINKS = {
    navigation: [
      { label: t('nav.about'), href: '#about' },
      { label: t('nav.shop'), href: '#shop' },
    ],
    legal: [
      { label: t('footer.privacy'), href: '#' },
      { label: t('footer.terms'), href: '#' },
    ],
  }

  return (
    <footer className="relative w-full py-16 overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-deep-space" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <a
              href="#"
              className="text-2xl font-bold tracking-tight text-pure-white inline-block mb-4"
              style={{ fontFamily: "'Inter Tight', system-ui, sans-serif" }}
            >
              ICE<span className="text-ice-cyan">FLOW</span>
            </a>
            <p className="text-white/40 text-sm max-w-xs leading-relaxed mb-6">
              {t('footer.desc')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center text-white/40 hover:text-ice-cyan hover:border-ice-cyan/30 transition-all duration-300"
              >
                <MessageSquare size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center text-white/40 hover:text-ice-cyan hover:border-ice-cyan/30 transition-all duration-300"
              >
                <Instagram size={16} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-sm border border-white/10 flex items-center justify-center text-white/40 hover:text-ice-cyan hover:border-ice-cyan/30 transition-all duration-300"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono text-white/30 tracking-[0.2em] uppercase mb-4">
              {t('footer.nav')}
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-ice-cyan transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono text-white/30 tracking-[0.2em] uppercase mb-4">
              {t('footer.info')}
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 hover:text-ice-cyan transition-colors duration-300 flex items-center gap-1 group"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} ICEFLOW. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  )
}
