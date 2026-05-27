import { useState } from 'react'
import { 
  ShoppingBag, 
  ChevronRight, 
  ChevronLeft, 
  Check, 
  AlertCircle,
  Building2,
  User,
  Phone,
  Layers,
  Wind,
  CircleDot,
  GlassWater,
  MapPin,
  MessageSquare,
  Clock,
  CreditCard,
  Coins,
  Sparkles
} from 'lucide-react'
import { useTranslation } from '@/lib/i18n'

type Step = 1 | 2 | 3 | 4 | 5

export default function Shop() {
  const { t } = useTranslation()
  const [step, setStep] = useState<Step>(1)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Form State
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    phone: '',
    iceType: 'cube', 
    unit: 'kg', 
    volume: 20, 
    address: '',
    comment: '',
    timeOption: 'asap', 
    manualTime: '',
    paymentMethod: 'card', 
  })

  const iceTypes = [
    { 
      id: 'cube', 
      name: t('wizard.ice.cube'), 
      pricePerUnit: 2,
      desc: 'Кубики льда идеальной формы для лонг-дринков.',
      icon: Layers
    },
    { 
      id: 'crushed', 
      name: t('wizard.ice.crushed'), 
      pricePerUnit: 1.5,
      desc: 'Дробленый лед для мохито, смузи и выкладки.',
      icon: Wind
    },
    { 
      id: 'sphere', 
      name: t('wizard.ice.sphere'), 
      pricePerUnit: 3,
      desc: 'Премиальные медленно тающие сферы для виски.',
      icon: CircleDot
    },
    { 
      id: 'cocktail', 
      name: t('wizard.ice.cocktail'), 
      pricePerUnit: 2.5,
      desc: 'Специальный лед высокой плотности для шейкеров.',
      icon: GlassWater
    },
  ]

  const quickVolumes = {
    kg: [10, 20, 50, 100],
    bags: [5, 10, 25, 50]
  }

  const handleNext = () => {
    setError(null)
    if (step === 1) {
      if (!formData.company.trim() || !formData.name.trim() || !formData.phone.trim()) {
        setError(t('wizard.step1.error') || 'Заполните все поля для продолжения')
        return
      }
    } else if (step === 4) {
      if (!formData.address.trim()) {
        setError(t('wizard.step4.error') || 'Укажите адрес доставки')
        return
      }
      if (formData.timeOption === 'manual' && !formData.manualTime.trim()) {
        setError(t('wizard.step4.time.error') || 'Укажите время доставки')
        return
      }
    }
    setStep((prev) => (prev + 1) as Step)
  }

  const handleBack = () => {
    setError(null)
    setStep((prev) => (prev - 1) as Step)
  }

  const getIcePrice = () => {
    const selectedIce = iceTypes.find(i => i.id === formData.iceType)
    const rate = selectedIce ? selectedIce.pricePerUnit : 2
    return formData.volume * rate
  }

  const getDeliveryPrice = () => {
    if (formData.volume >= 50) return 0 
    return 5 
  }

  const getTotalPrice = () => {
    return getIcePrice() + getDeliveryPrice()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.paymentMethod === 'card') {
      alert(`${t('shop.alert')} ${formData.company} - ${getTotalPrice()} AZN`)
    }
    setSubmitted(true)
  }

  return (
    <section id="shop" className="py-24 px-6 md:px-12 relative bg-background overflow-hidden">
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-ice-cyan/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-ice-cyan/30 bg-ice-cyan/5 backdrop-blur-sm mb-4">
            <Sparkles size={14} className="text-ice-cyan animate-pulse" />
            <span className="text-xs font-mono text-ice-cyan tracking-widest uppercase">
              Premium Ice Ordering
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-4 text-pure-white uppercase tracking-tight">
            {t('shop.title1')} <span className="text-gradient-cyan">{t('shop.title2')}</span>
          </h2>
          <p className="text-white/50 text-base max-w-lg mx-auto font-light leading-relaxed">
            {t('wizard.welcome.desc')}
          </p>
        </div>

        {submitted ? (
          <div className="liquid-glass rounded-2xl p-16 text-center border border-ice-cyan/30 shadow-ice-glow max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-ice-cyan/10 border-2 border-ice-cyan text-ice-cyan rounded-full flex items-center justify-center mx-auto mb-8 shadow-ice-glow-sm">
              <Check size={40} className="animate-bounce" />
            </div>
            <h3 className="text-3xl font-black text-pure-white mb-4 uppercase tracking-tight">
              {t('wizard.success')}
            </h3>
            <p className="text-white/60 mb-8 max-w-md mx-auto font-light">
              Ваш заказ успешно зарегистрирован. Мы мгновенно передали его в систему логистики.
            </p>
            <button 
              onClick={() => { setStep(1); setSubmitted(false); }} 
              className="px-10 py-4 bg-ice-cyan text-deep-space font-extrabold rounded-sm hover:shadow-ice-glow transition-all duration-300 tracking-wider uppercase text-sm"
            >
              Новый заказ
            </button>
          </div>
        ) : (
          <div className="liquid-glass rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            
            {/* Sidebar / Steps Progress (Lg screen) */}
            <div className="lg:col-span-4 bg-white/[0.02] border-r border-white/5 p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-ice-cyan uppercase tracking-widest block mb-8">
                  Step {step} of 5
                </span>
                <div className="space-y-6">
                  {([
                    { stepNum: 1, label: t('wizard.step1') },
                    { stepNum: 2, label: t('wizard.step2') },
                    { stepNum: 3, label: t('wizard.step3') },
                    { stepNum: 4, label: t('wizard.step4') },
                    { stepNum: 5, label: t('wizard.step5') }
                  ]).map((s) => (
                    <div key={s.stepNum} className="flex items-center gap-4 group">
                      <div className={`w-8 h-8 rounded-sm flex items-center justify-center font-mono text-xs border transition-all duration-500 ${
                        step === s.stepNum
                          ? 'bg-ice-cyan border-ice-cyan text-deep-space font-bold shadow-ice-glow-sm scale-110'
                          : step > s.stepNum
                            ? 'bg-ice-cyan/10 border-ice-cyan/40 text-ice-cyan'
                            : 'border-white/10 text-white/30'
                      }`}>
                        {step > s.stepNum ? <Check size={12} /> : `0${s.stepNum}`}
                      </div>
                      <span className={`text-sm font-medium transition-colors duration-300 ${
                        step === s.stepNum ? 'text-pure-white font-bold' : 'text-white/40'
                      }`}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Line */}
              <div className="hidden lg:block mt-8">
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-ice-cyan shadow-ice-glow transition-all duration-500" 
                    style={{ width: `${(step / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Main Form Content */}
            <div className="lg:col-span-8 p-8 md:p-12 flex flex-col justify-between min-h-[500px]">
              
              <div>
                {error && (
                  <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg flex items-center gap-3 animate-shake">
                    <AlertCircle size={18} className="shrink-0" />
                    <span className="text-sm font-medium">{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {/* STEP 1: CLIENT INFO */}
                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="mb-6">
                        <h3 className="text-2xl font-black text-pure-white tracking-tight uppercase mb-1">
                          {t('wizard.step1')}
                        </h3>
                        <p className="text-white/40 text-xs font-light">
                          Пожалуйста, представьте вашу компанию
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div className="relative">
                          <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                          <input 
                            type="text" 
                            value={formData.company} 
                            onChange={(e) => setFormData({...formData, company: e.target.value})}
                            className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-sm text-white focus:outline-none focus:border-ice-cyan/50 focus:bg-white/5 focus:shadow-ice-glow-sm transition-all duration-300 font-light placeholder:text-white/20"
                            placeholder={t('wizard.company')}
                            required
                          />
                        </div>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                          <input 
                            type="text" 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-sm text-white focus:outline-none focus:border-ice-cyan/50 focus:bg-white/5 focus:shadow-ice-glow-sm transition-all duration-300 font-light placeholder:text-white/20"
                            placeholder={t('wizard.name')}
                            required
                          />
                        </div>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                          <input 
                            type="tel" 
                            value={formData.phone} 
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-sm text-white focus:outline-none focus:border-ice-cyan/50 focus:bg-white/5 focus:shadow-ice-glow-sm transition-all duration-300 font-light placeholder:text-white/20"
                            placeholder={t('wizard.phone')}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 2: ICE TYPE */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="mb-6">
                        <h3 className="text-2xl font-black text-pure-white tracking-tight uppercase mb-1">
                          {t('wizard.step2')}
                        </h3>
                        <p className="text-white/40 text-xs font-light">
                          Выберите нужную текстуру и формат заморозки
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {iceTypes.map((type) => {
                          const IconComponent = type.icon
                          const isSelected = formData.iceType === type.id
                          return (
                            <div 
                              key={type.id}
                              onClick={() => setFormData({...formData, iceType: type.id})}
                              className={`p-6 rounded-sm border flex flex-col justify-between gap-4 cursor-pointer transition-all duration-300 group ${
                                isSelected
                                  ? 'bg-ice-cyan/5 border-ice-cyan shadow-ice-glow-sm text-pure-white'
                                  : 'bg-white/[0.02] border-white/10 text-white/60 hover:bg-white/[0.05] hover:border-white/20'
                              }`}
                            >
                              <div className="flex justify-between items-start">
                                <div className={`p-3 rounded-sm transition-all duration-300 ${
                                  isSelected ? 'bg-ice-cyan text-deep-space shadow-ice-glow-sm' : 'bg-white/5 text-white/60 group-hover:text-ice-cyan'
                                }`}>
                                  <IconComponent size={20} />
                                </div>
                                {isSelected && (
                                  <span className="w-5 h-5 rounded-full bg-ice-cyan text-deep-space flex items-center justify-center">
                                    <Check size={12} strokeWidth={3} />
                                  </span>
                                )}
                              </div>
                              <div>
                                <h4 className="text-lg font-bold mb-1 text-pure-white">{type.name}</h4>
                                <p className="text-xs text-white/40 leading-relaxed font-light mb-4">{type.desc}</p>
                                <div className="text-sm font-semibold text-ice-cyan">
                                  {type.pricePerUnit} AZN / {t(`wizard.unit.${formData.unit}`)}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* STEP 3: VOLUME */}
                  {step === 3 && (
                    <div className="space-y-8">
                      <div className="mb-6">
                        <h3 className="text-2xl font-black text-pure-white tracking-tight uppercase mb-1">
                          {t('wizard.step3')}
                        </h3>
                        <p className="text-white/40 text-xs font-light">
                          Укажите объем в мешках или килограммах
                        </p>
                      </div>

                      {/* Unit Selector */}
                      <div className="flex items-center justify-between p-4 bg-white/[0.02] rounded-sm border border-white/5">
                        <span className="text-sm text-white/50 font-light">{t('wizard.unit.toggle')}</span>
                        <div className="flex gap-2 p-1 bg-white/5 rounded-sm">
                          {['kg', 'bags'].map((unit) => (
                            <button
                              key={unit}
                              type="button"
                              onClick={() => {
                                const newVol = unit === 'bags' ? Math.max(5, Math.min(50, Math.floor(formData.volume / 10))) : formData.volume * 10
                                setFormData({...formData, unit, volume: newVol})
                              }}
                              className={`px-5 py-2 rounded-sm font-bold text-xs uppercase transition-all duration-300 ${
                                formData.unit === unit
                                  ? 'bg-ice-cyan text-deep-space shadow-ice-glow-sm'
                                  : 'text-white/60 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              {t(`wizard.unit.${unit}`)}
                            </button>
                      ))}
                        </div>
                      </div>

                      {/* Quick Select Buttons */}
                      <div className="space-y-3">
                        <label className="block text-xs font-mono uppercase tracking-widest text-white/40">
                          {t('wizard.quick.select')}
                        </label>
                        <div className="grid grid-cols-4 gap-3">
                          {quickVolumes[formData.unit as 'kg' | 'bags'].map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setFormData({...formData, volume: v})}
                              className={`py-3 rounded-sm border font-semibold text-sm transition-all duration-300 ${
                                formData.volume === v
                                  ? 'bg-ice-cyan/10 border-ice-cyan text-ice-cyan shadow-ice-glow-sm'
                                  : 'bg-white/[0.02] border-white/10 text-white/60 hover:bg-white/[0.05] hover:border-white/20'
                              }`}
                            >
                              {v} {t(`wizard.unit.${formData.unit}`)}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Range / Slider Input */}
                      <div className="space-y-4">
                        <label className="block text-xs font-mono uppercase tracking-widest text-white/40">
                          {t('wizard.manual.input')}
                        </label>
                        <div className="flex items-center gap-6 p-6 bg-white/[0.01] border border-white/5 rounded-sm">
                          <input 
                            type="range"
                            min={formData.unit === 'bags' ? 1 : 5}
                            max={formData.unit === 'bags' ? 100 : 500}
                            value={formData.volume}
                            onChange={(e) => setFormData({...formData, volume: parseInt(e.target.value)})}
                            className="flex-grow h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-ice-cyan focus:outline-none"
                          />
                          <div className="flex items-center gap-2">
                            <input 
                              type="number"
                              value={formData.volume}
                              onChange={(e) => setFormData({...formData, volume: Math.max(0, parseInt(e.target.value) || 0)})}
                              className="w-20 px-3 py-3 bg-white/5 border border-white/10 rounded-sm text-white text-center font-bold focus:outline-none focus:border-ice-cyan focus:bg-white/10 transition-all"
                            />
                            <span className="text-ice-cyan font-bold text-sm uppercase">{t(`wizard.unit.${formData.unit}`)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 4: ADDRESS & TIME */}
                  {step === 4 && (
                    <div className="space-y-6">
                      <div className="mb-6">
                        <h3 className="text-2xl font-black text-pure-white tracking-tight uppercase mb-1">
                          {t('wizard.step4')}
                        </h3>
                        <p className="text-white/40 text-xs font-light">
                          Укажите куда и во сколько привезти ваш лед
                        </p>
                      </div>

                      <div className="space-y-5">
                        <div className="relative">
                          <MapPin className="absolute left-4 top-4 text-white/30" size={18} />
                          <textarea 
                            value={formData.address}
                            onChange={(e) => setFormData({...formData, address: e.target.value})}
                            rows={2}
                            className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-sm text-white focus:outline-none focus:border-ice-cyan/50 focus:bg-white/5 focus:shadow-ice-glow-sm transition-all duration-300 font-light placeholder:text-white/20 resize-none"
                            placeholder={t('wizard.address')}
                            required
                          />
                        </div>
                        <div className="relative">
                          <MessageSquare className="absolute left-4 top-4 text-white/30" size={18} />
                          <textarea 
                            value={formData.comment}
                            onChange={(e) => setFormData({...formData, comment: e.target.value})}
                            rows={2}
                            className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-sm text-white focus:outline-none focus:border-ice-cyan/50 focus:bg-white/5 focus:shadow-ice-glow-sm transition-all duration-300 font-light placeholder:text-white/20 resize-none"
                            placeholder={t('wizard.comment')}
                          />
                        </div>

                        <div className="space-y-3">
                          <label className="block text-xs font-mono uppercase tracking-widest text-white/40">
                            {t('wizard.time.option')}
                          </label>
                          <div className="grid grid-cols-3 gap-3">
                            {[
                              { id: 'asap', name: t('wizard.time.asap') },
                              { id: '1h', name: t('wizard.time.1h') },
                              { id: 'manual', name: t('wizard.time.manual') }
                            ].map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => setFormData({...formData, timeOption: opt.id})}
                                className={`py-4 rounded-sm border font-semibold text-xs tracking-wider uppercase transition-all duration-300 ${
                                  formData.timeOption === opt.id
                                    ? 'bg-ice-cyan/10 border-ice-cyan text-ice-cyan shadow-ice-glow-sm'
                                    : 'bg-white/[0.02] border-white/10 text-white/60 hover:bg-white/[0.05] hover:border-white/20'
                                }`}
                              >
                                {opt.name}
                              </button>
                            ))}
                          </div>

                          {formData.timeOption === 'manual' && (
                            <div className="relative mt-3 animate-fadeIn">
                              <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                              <input 
                                type="text" 
                                value={formData.manualTime}
                                onChange={(e) => setFormData({...formData, manualTime: e.target.value})}
                                className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-sm text-white focus:outline-none focus:border-ice-cyan/50 focus:bg-white/5 focus:shadow-ice-glow-sm transition-all duration-300 font-light placeholder:text-white/20"
                                placeholder={t('wizard.time.manual.placeholder')}
                                required
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 5: CONFIRMATION & PAYMENT */}
                  {step === 5 && (
                    <div className="space-y-6">
                      <div className="mb-6">
                        <h3 className="text-2xl font-black text-pure-white tracking-tight uppercase mb-1">
                          {t('wizard.step5')}
                        </h3>
                        <p className="text-white/40 text-xs font-light">
                          Проверьте детали заказа и выберите способ оплаты
                        </p>
                      </div>
                      
                      <div className="bg-white/[0.02] border border-white/10 rounded-sm p-6 space-y-4">
                        <div className="flex justify-between border-b border-white/5 pb-3 text-sm">
                          <span className="text-white/40">{t('wizard.sum.type')}</span>
                          <span className="text-pure-white font-bold">
                            {iceTypes.find(i => i.id === formData.iceType)?.name}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-3 text-sm">
                          <span className="text-white/40">{t('wizard.sum.volume')}</span>
                          <span className="text-pure-white font-bold">
                            {formData.volume} {t(`wizard.unit.${formData.unit}`)}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-3 text-sm">
                          <span className="text-white/40">{t('wizard.sum.address')}</span>
                          <span className="text-pure-white font-bold truncate max-w-[200px]" title={formData.address}>
                            {formData.address}
                          </span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-3 text-sm">
                          <span className="text-white/40">{t('wizard.sum.time')}</span>
                          <span className="text-pure-white font-bold">
                            {formData.timeOption === 'manual' ? formData.manualTime : t(`wizard.time.${formData.timeOption}`)}
                          </span>
                        </div>

                        <div className="flex justify-between text-xs pt-2">
                          <span className="text-white/30">{t('wizard.sum.cost')}</span>
                          <span className="text-white/70">{getIcePrice()} AZN</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-white/30">{t('wizard.sum.delivery')}</span>
                          <span className="text-white/70">{getDeliveryPrice() === 0 ? 'FREE' : `${getDeliveryPrice()} AZN`}</span>
                        </div>
                        <div className="flex justify-between text-2xl font-black pt-4 border-t border-white/10 text-ice-cyan">
                          <span>{t('wizard.sum.total')}</span>
                          <span>{getTotalPrice()} AZN</span>
                        </div>
                      </div>

                      {/* Payment Selector */}
                      <div className="space-y-3">
                        <label className="block text-xs font-mono uppercase tracking-widest text-white/40">
                          {t('wizard.pay.method')}
                        </label>
                        <div className="grid grid-cols-2 gap-4">
                          {[
                            { id: 'card', name: t('wizard.pay.card'), desc: 'Мгновенно онлайн', icon: CreditCard },
                            { id: 'cash', name: t('wizard.pay.cash'), desc: 'Курьеру при встрече', icon: Coins }
                          ].map((method) => {
                            const isSelected = formData.paymentMethod === method.id
                            const IconComp = method.icon
                            return (
                              <div
                                key={method.id}
                                onClick={() => setFormData({...formData, paymentMethod: method.id})}
                                className={`p-5 rounded-sm border cursor-pointer flex items-center gap-4 transition-all duration-300 ${
                                  isSelected
                                    ? 'bg-ice-cyan/5 border-ice-cyan text-ice-cyan shadow-ice-glow-sm'
                                    : 'bg-white/[0.02] border-white/10 text-white/60 hover:bg-white/[0.05] hover:border-white/20'
                                }`}
                              >
                                <div className={`p-3 rounded-sm ${isSelected ? 'bg-ice-cyan text-deep-space' : 'bg-white/5'}`}>
                                  <IconComp size={18} />
                                </div>
                                <div className="text-left">
                                  <div className={`text-sm font-bold ${isSelected ? 'text-pure-white' : 'text-white/70'}`}>{method.name}</div>
                                  <div className="text-[10px] text-white/40">{method.desc}</div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </form>
              </div>

              {/* Navigation Action Buttons */}
              <div className="flex justify-between items-center mt-12 pt-6 border-t border-white/5">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="flex items-center gap-2 px-6 py-3.5 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-sm text-white/80 hover:text-white font-bold text-xs uppercase tracking-wider transition-all duration-300"
                  >
                    <ChevronLeft size={16} />
                    {t('wizard.btn.back')}
                  </button>
                ) : (
                  <div />
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-2 px-8 py-3.5 bg-ice-cyan hover:shadow-ice-glow text-deep-space font-extrabold text-xs uppercase tracking-wider rounded-sm transition-all duration-300 ml-auto"
                  >
                    {t('wizard.btn.next')}
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="flex items-center gap-2 px-10 py-4 bg-ice-cyan hover:shadow-ice-glow text-deep-space font-black text-xs uppercase tracking-widest rounded-sm transition-all duration-300 ml-auto"
                  >
                    <ShoppingBag size={16} />
                    {t('wizard.btn.confirm')}
                  </button>
                )}
              </div>

            </div>

          </div>
        )}
      </div>
    </section>
  )
}
