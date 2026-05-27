import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type Language = 'az' | 'ru' | 'en';

type Translations = {
  [key in Language]: {
    [key: string]: string;
  };
};

const translations: Translations = {
  az: {
    "nav.about": "Haqqımızda",
    "nav.shop": "Sifariş et",
    "nav.buy": "Buz al",
    
    "hero.title1": "TƏMİZ BUZ.",
    "hero.title2": "GÖZLƏMƏDƏN.",
    "hero.subtitle": "Bakı üzrə restoran, bar və tədbirlər üçün kristal təmiz buzun çatdırılması. Hər kubda mükəmməllik.",
    "hero.cta1": "Buz sifariş et",
    "hero.cta2": "Ətraflı məlumat",
    "hero.stat1.val": "24/7",
    "hero.stat1.label": "Çatdırılma",
    "hero.stat2.val": "500+",
    "hero.stat2.label": "Müştəri",
    "hero.stat3.val": "15dəq",
    "hero.stat3.label": "Hazırlanma",
    "hero.stat4.val": "-18°C",
    "hero.stat4.label": "Zəmanət",
    "hero.scroll": "Aşağı",

    "about.title1": "Haqqımızda",
    "about.title2": "biz",
    "about.p1": "Biz biznesiniz üçün unikal həllər yaradan peşəkar komandayıq. Məqsədimiz sifariş prosesini sizin fərdi ehtiyaclarınıza uyğunlaşdıraraq mümkün qədər sadə, sürətli və rahat etməkdir.",
    "about.p2": "Keyfiyyətli xidmət və innovativ yanaşma əsas prioritetlərimizdir.",

    "shop.title1": "Buzun",
    "shop.title2": "Sifarişi",
    "shop.buy": "Epoint ilə ödəniş",
    "shop.alert": "Ödəniş üçün Epoint şlüzünə yönləndirilir:",

    "footer.desc": "Ən yaxşı məkanlar üçün premium buz çatdırılması. Hər kubda mükəmməllik.",
    "footer.nav": "Naviqasiya",
    "footer.info": "Məlumat",
    "footer.privacy": "Məxfilik siyasəti",
    "footer.terms": "İstifadə şərtləri",
    "footer.rights": "Bütün hüquqlar qorunur.",

    "wizard.welcome": "Xoş gəlmisiniz!",
    "wizard.welcome.desc": "Sifarişi tamamlamaq üçün aşağıdakı addımları doldurun.",
    "wizard.step1": "Müştəri məlumatı",
    "wizard.step2": "Buz növü",
    "wizard.step3": "Həcm",
    "wizard.step4": "Ünvan və Vaxt",
    "wizard.step5": "Təsdiqləmə",

    "wizard.company": "Restoran / Şirkət adı",
    "wizard.name": "Məsul şəxsin adı",
    "wizard.phone": "Telefon nömrəsi",
    
    "wizard.ice.cube": "Kub buz",
    "wizard.ice.crushed": "Doğranmış buz",
    "wizard.ice.sphere": "Buz sferaları",
    "wizard.ice.cocktail": "Kokteyl buzu",

    "wizard.unit.bags": "Kisə",
    "wizard.unit.kg": "Kq",
    "wizard.unit.toggle": "Ölçü vahidi",
    
    "wizard.quick.select": "Tez seçim",
    "wizard.manual.input": "Həcmi əl ilə daxil edin",

    "wizard.address": "Çatdırılma ünvanı",
    "wizard.comment": "Kuryer üçün şərh (mərtəbə, qapı kodu və s.)",
    "wizard.time.option": "Çatdırılma vaxtı",
    "wizard.time.asap": "Tezliklə",
    "wizard.time.1h": "1 saat ərzində",
    "wizard.time.manual": "Vaxtı təyin et",
    "wizard.time.manual.placeholder": "Məs: 18:30",

    "wizard.summary": "Sifarişin xülasəsi",
    "wizard.sum.type": "Buz növü",
    "wizard.sum.volume": "Həcm",
    "wizard.sum.address": "Ünvan",
    "wizard.sum.time": "Çatdırılma vaxtı",
    "wizard.sum.cost": "Buzun qiyməti",
    "wizard.sum.delivery": "Çatdırılma",
    "wizard.sum.total": "Cəmi",

    "wizard.pay.method": "Ödəniş üsulu",
    "wizard.pay.card": "Epoint vasitəsilə kartla",
    "wizard.pay.cash": "Çatdırılma zamanı nağd",

    "wizard.btn.next": "Növbəti",
    "wizard.btn.back": "Geri",
    "wizard.btn.confirm": "Sifarişi təsdiqlə",
    "wizard.success": "Təşəkkür edirik! Sifarişiniz qəbul olundu. Operator tezliklə sizinlə əlaqə saxlayacaq."
  },
  ru: {
    "nav.about": "О нас",
    "nav.shop": "Заказ",
    "nav.buy": "Купить лед",
    
    "hero.title1": "ЧИСТЫЙ ЛЁД.",
    "hero.title2": "БЕЗ ОЖИДАНИЯ.",
    "hero.subtitle": "Кристально чистый лед с доставкой для ресторанов, баров и мероприятий. Совершенство в каждом кубике.",
    "hero.cta1": "Заказать лед",
    "hero.cta2": "Узнать больше",
    "hero.stat1.val": "24/7",
    "hero.stat1.label": "Доставка",
    "hero.stat2.val": "500+",
    "hero.stat2.label": "Клиентов",
    "hero.stat3.val": "15мин",
    "hero.stat3.label": "Обработка",
    "hero.stat4.val": "-18°C",
    "hero.stat4.label": "Гарантия",
    "hero.scroll": "Вниз",

    "about.title1": "О",
    "about.title2": "нас",
    "about.p1": "Мы — команда профессионалов, создающих уникальные решения для вашего бизнеса. Наша цель — сделать процесс заказа максимально простым, быстрым и удобным, адаптируясь под ваши индивидуальные потребности.",
    "about.p2": "Качественный сервис и инновационный подход — наши главные приоритеты.",

    "shop.title1": "Оформление",
    "shop.title2": "заказа",
    "shop.buy": "Оплатить через Epoint",
    "shop.alert": "Перенаправление на шлюз Epoint для оплаты:",

    "footer.desc": "Премиальная доставка льда для лучших заведений. Совершенство в каждом кубике.",
    "footer.nav": "Навигация",
    "footer.info": "Информация",
    "footer.privacy": "Политика конфиденциальности",
    "footer.terms": "Условия использования",
    "footer.rights": "Все права защищены.",

    "wizard.welcome": "Добро пожаловать!",
    "wizard.welcome.desc": "Заполните шаги ниже, чтобы оформить ваш заказ.",
    "wizard.step1": "Клиент",
    "wizard.step2": "Тип льда",
    "wizard.step3": "Объем",
    "wizard.step4": "Адрес и Время",
    "wizard.step5": "Подтверждение",

    "wizard.company": "Название ресторана / компании",
    "wizard.name": "Имя ответственного лица",
    "wizard.phone": "Номер телефона",
    
    "wizard.ice.cube": "Кубиковый лед",
    "wizard.ice.crushed": "Дробленый лед",
    "wizard.ice.sphere": "Сферический лед",
    "wizard.ice.cocktail": "Лед для коктейлей",

    "wizard.unit.bags": "Мешки",
    "wizard.unit.kg": "Кг",
    "wizard.unit.toggle": "Единица измерения",
    
    "wizard.quick.select": "Быстрый выбор",
    "wizard.manual.input": "Ввести количество вручную",

    "wizard.address": "Адрес доставки",
    "wizard.comment": "Комментарий для курьера (этаж, код двери и т.д.)",
    "wizard.time.option": "Время доставки",
    "wizard.time.asap": "Как можно быстрее",
    "wizard.time.1h": "Через 1 час",
    "wizard.time.manual": "Указать время вручную",
    "wizard.time.manual.placeholder": "Например: 18:30",

    "wizard.summary": "Итог заказа",
    "wizard.sum.type": "Тип льда",
    "wizard.sum.volume": "Объем",
    "wizard.sum.address": "Адрес",
    "wizard.sum.time": "Время доставки",
    "wizard.sum.cost": "Стоимость льда",
    "wizard.sum.delivery": "Доставка",
    "wizard.sum.total": "Итоговая сумма",

    "wizard.pay.method": "Способ оплаты",
    "wizard.pay.card": "Банковская карта (Epoint)",
    "wizard.pay.cash": "Оплата при доставке",

    "wizard.btn.next": "Далее",
    "wizard.btn.back": "Назад",
    "wizard.btn.confirm": "Подтвердить заказ",
    "wizard.success": "Спасибо! Ваш заказ принят. Оператор свяжется с вами в ближайшее время."
  },
  en: {
    "nav.about": "About Us",
    "nav.shop": "Order",
    "nav.buy": "Buy Ice",
    
    "hero.title1": "PURE ICE.",
    "hero.title2": "ZERO WAIT.",
    "hero.subtitle": "Crystal-clear ice delivered to elite restaurants, bars, and events. Perfection frozen in every cube.",
    "hero.cta1": "Order Ice",
    "hero.cta2": "Learn More",
    "hero.stat1.val": "24/7",
    "hero.stat1.label": "Delivery",
    "hero.stat2.val": "500+",
    "hero.stat2.label": "Clients",
    "hero.stat3.val": "15min",
    "hero.stat3.label": "Processing",
    "hero.stat4.val": "-18°C",
    "hero.stat4.label": "Guaranteed",
    "hero.scroll": "Scroll",

    "about.title1": "About",
    "about.title2": "Us",
    "about.p1": "We are a team of professionals creating unique solutions for your business. Our goal is to make the ordering process as simple, fast, and convenient as possible, adapting to your individual needs.",
    "about.p2": "Quality service and an innovative approach are our main priorities.",

    "shop.title1": "Place",
    "shop.title2": "Order",
    "shop.buy": "Pay via Epoint",
    "shop.alert": "Redirecting to Epoint gateway for payment:",

    "footer.desc": "Premium ice delivery for elite venues. Perfection frozen in every cube.",
    "footer.nav": "Navigation",
    "footer.info": "Information",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Use",
    "footer.rights": "All rights reserved.",

    "wizard.welcome": "Welcome!",
    "wizard.welcome.desc": "Complete the steps below to place your order.",
    "wizard.step1": "Client Info",
    "wizard.step2": "Ice Type",
    "wizard.step3": "Volume",
    "wizard.step4": "Address & Time",
    "wizard.step5": "Confirmation",

    "wizard.company": "Restaurant / Company Name",
    "wizard.name": "Responsible Person Name",
    "wizard.phone": "Phone Number",
    
    "wizard.ice.cube": "Cube Ice",
    "wizard.ice.crushed": "Crushed Ice",
    "wizard.ice.sphere": "Spherical Ice",
    "wizard.ice.cocktail": "Cocktail Ice",

    "wizard.unit.bags": "Bags",
    "wizard.unit.kg": "Kg",
    "wizard.unit.toggle": "Measurement Unit",
    
    "wizard.quick.select": "Quick Select",
    "wizard.manual.input": "Enter quantity manually",

    "wizard.address": "Delivery Address",
    "wizard.comment": "Comment for courier (floor, door code, etc.)",
    "wizard.time.option": "Delivery Time",
    "wizard.time.asap": "As soon as possible",
    "wizard.time.1h": "In 1 hour",
    "wizard.time.manual": "Specify time manually",
    "wizard.time.manual.placeholder": "e.g., 18:30",

    "wizard.summary": "Order Summary",
    "wizard.sum.type": "Ice Type",
    "wizard.sum.volume": "Volume",
    "wizard.sum.address": "Address",
    "wizard.sum.time": "Delivery Time",
    "wizard.sum.cost": "Ice Cost",
    "wizard.sum.delivery": "Delivery",
    "wizard.sum.total": "Total Amount",

    "wizard.pay.method": "Payment Method",
    "wizard.pay.card": "Credit Card (Epoint)",
    "wizard.pay.cash": "Cash on delivery",

    "wizard.btn.next": "Next",
    "wizard.btn.back": "Back",
    "wizard.btn.confirm": "Confirm Order",
    "wizard.success": "Thank you! Your order has been placed. An operator will contact you shortly."
  }
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('az'); // Default is AZ

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}
