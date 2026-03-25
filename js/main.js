// ============================================================
//  MAIN.JS
// ============================================================

"use strict";

// ─── Auto-update copyright year ─────────────────────────────
const yearEl = document.getElementById("js-year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ─── Scroll-reveal ──────────────────────────────────────────
//  Adds .is-visible to elements with [data-reveal] as they
//  enter the viewport. CSS handles the actual animation.
const revealEls = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;

      // staggered delay based on element index within its parent
      const siblings = [...entry.target.parentElement.children];
      const index = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = `${index * 80}ms`;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target); // animate once
    });
  },
  { threshold: 0.12 },
);

revealEls.forEach((el) => revealObserver.observe(el));

// ─── Active nav link on scroll ──────────────────────────────
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav__link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("nav__link--active", isActive);
      });
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }, // fires when section is roughly centred
);

sections.forEach((s) => navObserver.observe(s));

// ============================================================
//  i18n — Language switcher (EN / UA)
// ============================================================

const translations = {
  en: {
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_about: "About",
    nav_contact: "Contact",

    hero_tag: "Open to work · Frontend Developer",
    hero_title:
      'Building things<br />for the <em class="hero__title-outline">web.</em>',
    hero_sub:
      "Junior Frontend Developer with a passion for clean layouts, interactive interfaces, and quality code. Based in Ukraine — available worldwide.",
    hero_cta_work: "View my work ↓",
    hero_cta_touch: "Get in touch",

    skills_label: "What I bring",
    skills_title: "Skills & Technologies",

    skill_html_name: "HTML5",
    skill_html_desc: "Semantic markup, accessibility, SEO-friendly structure.",
    skill_css_name: "CSS3 / SCSS",
    skill_css_desc:
      "Flexbox, Grid, animations, BEM methodology, SASS preprocessor.",
    skill_js_name: "JavaScript",
    skill_js_desc: "DOM manipulation, events, ES6+, async/await, Fetch API.",
    skill_rwd_name: "Responsive Layout",
    skill_rwd_desc:
      "Mobile-first approach, media queries, pixel-perfect from Figma.",
    skill_qa_name: "QA Basics",
    skill_qa_desc:
      "Software testing fundamentals — manual testing, bug reports.",
    skill_tools_name: "Dev Tools",
    skill_tools_desc: "Git, VS Code, browser DevTools, Figma basics.",

    projects_label: "What I built",
    projects_title: "Demo Projects",

    proj1_badge: "HTML / CSS",
    proj1_title: "Online Store Landing Page",
    proj1_desc:
      "A multi-section landing page for a fictional online store. Features a hero banner, product card grid, testimonials section, and a footer. Pixel-perfect responsive design built from a Figma mockup.",

    proj2_badge: "JavaScript",
    proj2_title: "Weather Dashboard",
    proj2_desc:
      "A weather app that fetches real-time data from OpenWeatherMap API. Search any city to see temperature, humidity, wind speed, and a 5-day forecast. Smooth loading states and error handling included.",

    proj3_badge: "JavaScript",
    proj3_title: "Task Manager App",
    proj3_desc:
      "A fully functional to-do app with categories, priority levels, and persistent storage via localStorage. Includes drag-to-reorder, filters, and a clean minimal UI — zero frameworks.",

    proj_demo: "↗ Live Demo",
    proj_github: "⌥ GitHub",

    about_label: "Who I am",
    about_title: "A bit about me",
    about_p1:
      "I'm a <strong>Junior Frontend Developer</strong> who completed structured courses on HTML/CSS layout, advanced responsive design, and a full JavaScript curriculum.",
    about_p2:
      "I also have a background in <strong>software testing fundamentals</strong> from QATestLab Training Center, which means I write code with quality and bug prevention in mind from day one.",
    about_p3:
      "Currently expanding toward <strong>React</strong> and modern frontend tooling. I enjoy turning designs into clean, maintainable code.",
    about_btn: "Let's talk →",

    stat1_label: "Frontend Courses",
    stat2_label: "QA Course",
    stat3_label: "Demo Projects",
    stat4_label: "Eagerness to Learn",

    contact_label: "Say hello",
    contact_title: "Let's work together",
    contact_sub:
      "I'm actively looking for my first Frontend Developer role. If you have a project or an opportunity, I'd love to hear from you.",

    footer_text:
      "Designed & built by <strong>Eugen Boboshko</strong> · Open to frontend opportunities",
  },

  uk: {
    nav_skills: "Навички",
    nav_projects: "Проєкти",
    nav_about: "Про мене",
    nav_contact: "Контакт",

    hero_tag: "Шукаю роботу · Frontend розробник",
    hero_title:
      'Створюю речі<br />для <em class="hero__title-outline">вебу.</em>',
    hero_sub:
      "Junior Frontend розробник із захопленням до чистої верстки, інтерактивних інтерфейсів та якісного коду. Україна — доступний для роботи по всьому світу.",
    hero_cta_work: "Мої роботи ↓",
    hero_cta_touch: "Зв'язатись",

    skills_label: "Що я вмію",
    skills_title: "Навички та технології",

    skill_html_name: "HTML5",
    skill_html_desc: "Семантична розмітка, доступність, SEO-дружня структура.",
    skill_css_name: "CSS3 / SCSS",
    skill_css_desc:
      "Flexbox, Grid, анімації, методологія BEM, препроцесор SASS.",
    skill_js_name: "JavaScript",
    skill_js_desc: "Робота з DOM, події, ES6+, async/await, Fetch API.",
    skill_rwd_name: "Адаптивна верстка",
    skill_rwd_desc: "Mobile-first підхід, медіазапити, pixel-perfect з Figma.",
    skill_qa_name: "Основи QA",
    skill_qa_desc: "Основи тестування ПЗ — ручне тестування, звіти про баги.",
    skill_tools_name: "Інструменти",
    skill_tools_desc: "Git, VS Code, DevTools браузера, основи Figma.",

    projects_label: "Що я зробив",
    projects_title: "Демо проєкти",

    proj1_badge: "HTML / CSS",
    proj1_title: "Лендінг інтернет-магазину",
    proj1_desc:
      "Багатосекційний лендінг для вигаданого інтернет-магазину. Секції: головний банер, сітка карток товарів, відгуки та футер. Pixel-perfect адаптивний дизайн за макетом Figma.",

    proj2_badge: "JavaScript",
    proj2_title: "Погодний дашборд",
    proj2_desc:
      "Погодний застосунок із реальними даними від OpenWeatherMap API. Пошук будь-якого міста: температура, вологість, швидкість вітру та прогноз на 5 днів. Стани завантаження та обробка помилок.",

    proj3_badge: "JavaScript",
    proj3_title: "Менеджер завдань",
    proj3_desc:
      "Повноцінний to-do застосунок із категоріями, рівнями пріоритету та збереженням у localStorage. Drag-to-reorder, фільтри та мінімалістичний UI — без жодного фреймворку.",

    proj_demo: "↗ Демо",
    proj_github: "⌥ GitHub",

    about_label: "Хто я",
    about_title: "Трохи про мене",
    about_p1:
      "Я <strong>Junior Frontend розробник</strong>, який пройшов структуровані курси з верстки HTML/CSS, просунутого адаптивного дизайну та повний курс JavaScript.",
    about_p2:
      "Також маю базу з <strong>основ тестування програмного забезпечення</strong> від QATestLab Training Center — тому пишу код із думкою про якість та запобігання багам з першого дня.",
    about_p3:
      "Зараз розвиваюся у напрямку <strong>React</strong> та сучасного frontend-інструментарію. Люблю перетворювати дизайн на чистий та підтримуваний код.",
    about_btn: "Поговоримо →",

    stat1_label: "Frontend курси",
    stat2_label: "QA курс",
    stat3_label: "Демо проєкти",
    stat4_label: "Бажання вчитись",

    contact_label: "Привіт",
    contact_title: "Працюймо разом",
    contact_sub:
      "Активно шукаю свою першу роботу Frontend розробника. Якщо у вас є проєкт або пропозиція — буду радий почути.",

    footer_text:
      "Розроблено <strong>Євгенієм Бобошком</strong> · Відкритий до пропозицій",
  },
};

// ── Apply translations to the page ──────────────────────────
function applyLang(lang) {
  const t = translations[lang];

  // Helper: set innerHTML safely by data-i18n key
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Update <html lang=""> attribute for accessibility
  document.documentElement.lang = lang === "uk" ? "uk" : "en";

  // Update button label to show the OTHER language (the one you can switch TO)
  const btn = document.getElementById("lang-btn");
  if (btn) btn.textContent = lang === "en" ? "UA" : "EN";

  // Persist choice
  localStorage.setItem("lang", lang);
}

// ── Init on page load ────────────────────────────────────────
const savedLang = localStorage.getItem("lang") || "en";
applyLang(savedLang);

// ── Button click handler ─────────────────────────────────────
document.getElementById("lang-btn").addEventListener("click", () => {
  const current = localStorage.getItem("lang") || "en";
  applyLang(current === "en" ? "uk" : "en");
});
