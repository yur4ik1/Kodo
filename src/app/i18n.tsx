"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "uk";

interface Translations {
  [key: string]: {
    en: string;
    uk: string;
  };
}

const translations: Translations = {
  // Header
  "nav.services": { en: "Services", uk: "Послуги" },
  "nav.work": { en: "Work", uk: "Робота" },
  "nav.contact": { en: "Contact", uk: "Контакти" },
  "nav.start": { en: "Start a project", uk: "Почати проєкт" },
  
  // Hero
  "hero.badge": { en: "Available for new projects", uk: "Вільні для нових проєктів" },
  "hero.subtitle": { en: "We design and build high-performing Webflow, HubSpot, and React experiences-or ship your approved handoff with the same speed and rigor.", uk: "Ми проєктуємо й створюємо високопродуктивні сайти та продукти на Webflow, HubSpot і React - або реалізуємо ваш погоджений handoff з тією ж швидкістю та якістю." },
  "hero.cta": { en: "Start a project", uk: "Почати проєкт" },
  "hero.see": { en: "See our work", uk: "Дивитись роботу" },
  "hero.note": { en: "No calls needed · Async-friendly · Reply within 24h", uk: "Без дзвінків · Асинхронно · Відповідаємо за 24 години" },
  
  // Services
  "services.label": { en: "What we do", uk: "Що ми робимо" },
  "services.title": { en: "Three ways we help you ship faster", uk: "Три способи швидше запустити проєкт" },
  "services.items.0.title": { en: "Webflow Development", uk: "Розробка на Webflow" },
  "services.items.0.description": { en: "Marketing and product surfaces in Webflow-UI/UX when you need it, or pixel-perfect build from your handoff. Fast turnaround, clean structure, CMS-ready.", uk: "Маркетингові та продуктові сторінки на Webflow - UI/UX за потреби або піксельно точна реалізація з вашого handoff. Швидко, чисто, з готовим CMS." },
  "services.items.1.title": { en: "React Web Apps", uk: "React Веб-додатки" },
  "services.items.1.description": { en: "Product-grade React / Next.js-UX/UI when you need it, or build from your system. Dashboards, SaaS interfaces, internal tools. Clean code, scalable architecture.", uk: "Продуктові React / Next.js - UI/UX за потреби або реалізація з вашої системи. Дашборди, SaaS, внутрішні інструменти. Чистий код і масштабована архітектура." },
  "services.items.2.title": { en: "Maintenance & Retainer", uk: "Підтримка та супровід" },
  "services.items.2.description": { en: "Already have a site or app? We can be your go-to dev team on a monthly basis - updates, new features, fixes, performance improvements. No hiring, no onboarding, just done.", uk: "Вже є сайт чи додаток? Ми можемо бути вашою постійною командою розробки - оновлення, нові функції, виправлення, покращення продуктивності. Без найму, без онбордингу, просто працюємо." },
  
  // Projects
  "projects.label": { en: "Selected work", uk: "Обрані проєкти" },
  "projects.title": { en: "Projects we're proud of", uk: "Проєкти, якими пишаємось" },
  "projects.sub": { en: "A selection of Webflow and React projects delivered for clients across different industries.", uk: "Вибірка проєктів на Webflow та React для клієнтів з різних індустрій." },
  
  // Process
  "process.label": { en: "How we work", uk: "Як ми працюємо" },
  "process.title": { en: "Simple, async-friendly process", uk: "Простий асинхронний процес" },
  "process.desc": { en: "No unnecessary meetings. We keep things clear and moving - you always know what's happening.", uk: "Без зайвих зустрічей. Ми тримаємо все зрозуміло і рухаємось вперед - ви завжди знаєте, що відбувається." },
  
  // FAQ
  "faq.label": { en: "FAQ", uk: "Питання" },
  "faq.title": { en: "Questions? Answers.", uk: "Питання? Відповіді." },
  
  // Contact
  "contact.title": { en: "Ready to build something?", uk: "Готові щось створити?" },
  "contact.sub": { en: "Tell us about your project - we'll get back within 24 hours. No calls required, no fluff. Just your project and a team that ships.", uk: "Розкажіть про ваш проєкт - ми відповімо за 24 години. Без дзвінків, без зайвих слів. Лише ваш проєкт і команда, яка запускає." },
  
  // Footer
  "footer.rights": { en: "All rights reserved", uk: "Всі права захищені" },
};

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }): React.ReactNode {
  const [lang, setLang] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[key]?.[lang] || key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}
