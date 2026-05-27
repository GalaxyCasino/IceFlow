import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useTranslation } from '@/lib/i18n'

export default function AboutUs() {
  const { t } = useTranslation()
  const container = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    gsap.fromTo('.about-element',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%",
        }
      }
    )
  }, { scope: container })

  return (
    <section id="about" ref={container} className="py-20 px-6 md:px-12 bg-deep-space relative">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-pure-white about-element">
          {t('about.title1')} <span className="text-ice-cyan">{t('about.title2')}</span>
        </h2>
        <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-6 about-element">
          {t('about.p1')}
        </p>
        <p className="text-lg md:text-xl text-white/80 leading-relaxed about-element">
          {t('about.p2')}
        </p>
      </div>
    </section>
  )
}
