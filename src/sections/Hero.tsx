import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight, Play } from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

export default function Hero() {
  const { t } = useTranslation()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 })

    tl.fromTo(
      titleRef.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }
    )
      .fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )
      .fromTo(
        statsRef.current?.children || [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
        '-=0.3'
      )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section className="relative min-h-[100svh] w-full flex flex-col items-center justify-center pt-28 pb-12 overflow-hidden">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="/bg-cocktail.png" 
          alt="Cocktail with ice"
          className="object-cover w-full h-full opacity-60 scale-105"
          style={{ animation: 'slowPan 20s ease-in-out infinite alternate' }}
        />
        <style>{`
          @keyframes slowPan {
            0% { transform: scale(1.05) translate(0, 0); }
            100% { transform: scale(1.15) translate(-1%, 1%); }
          }
        `}</style>
        <div className="absolute inset-0 bg-gradient-to-b from-deep-space/50 via-deep-space/30 to-deep-space/90" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex-grow flex flex-col justify-center">
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.9] sm:leading-none mb-6 opacity-0"
          style={{ fontFamily: "'Inter Tight', system-ui, sans-serif" }}
        >
          <span className="text-pure-white">{t('hero.title1')}</span>
          <br />
          <span className="text-gradient-cyan">{t('hero.title2')}</span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl md:text-2xl text-white/60 max-w-2xl mx-auto mb-10 font-light tracking-wide opacity-0"
        >
          {t('hero.subtitle')}
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
          <a
            href="#shop"
            className="group relative inline-flex items-center gap-3 px-8 py-4 text-sm font-semibold text-deep-space bg-ice-cyan rounded-sm overflow-hidden transition-all duration-500 hover:shadow-ice-glow-lg tracking-wide uppercase"
          >
            <span className="relative z-10">{t('hero.cta1')}</span>
            <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
          <a
            href="#about"
            className="group inline-flex items-center gap-3 px-8 py-4 text-sm font-medium text-white/80 border border-white/20 rounded-sm hover:border-ice-cyan/50 hover:text-ice-cyan transition-all duration-300 tracking-wide uppercase backdrop-blur-sm"
          >
            <Play size={18} className="group-hover:scale-110 transition-transform" />
            {t('hero.cta2')}
          </a>
        </div>

        <div
          ref={statsRef}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 max-w-3xl mx-auto"
        >
          {[
            { value: t('hero.stat1.val'), label: t('hero.stat1.label') },
            { value: t('hero.stat2.val'), label: t('hero.stat2.label') },
            { value: t('hero.stat3.val'), label: t('hero.stat3.label') },
            { value: t('hero.stat4.val'), label: t('hero.stat4.label') },
          ].map((stat) => (
            <div key={stat.label} className="text-center opacity-0">
              <div
                className="text-2xl sm:text-3xl font-bold text-ice-cyan"
                style={{ fontFamily: "'Space Grotesk', monospace" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-white/50 uppercase tracking-widest mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] text-white/30 uppercase tracking-widest">{t('hero.scroll')}</span>
        <div className="w-px h-8 bg-gradient-to-b from-ice-cyan/50 to-transparent" />
      </div>
    </section>
  )
}
