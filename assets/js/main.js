// --- Persisted state (theme + language)
const prefersDark =
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;
const initTheme =
  localStorage.getItem("theme") || (prefersDark ? "dark" : "light");
if (initTheme === "dark") document.documentElement.classList.add("dark");

const initLang = localStorage.getItem("lang") || "es";
document.documentElement.setAttribute("lang", initLang);

// --- i18n dictionary
const i18n = {
  es: {
    "nav.inicio": "Inicio",
    "nav.acerca": "Acerca de mí",
    "nav.habilidades": "Habilidades",
    "nav.portfolio": "Portfolio",
    "nav.contacto": "Contacto",
    "hero.kicker": "Desarrollador Web",
    "hero.title":
      "Hola, soy JL — construyo experiencias web limpias y efectivas.",
    "hero.lead":
      "Apasionado por el backend, en etapa inicial de mi carrera. Disfruto aprender nuevas tecnologías y aplicarlas en proyectos reales.",
    "hero.cv": "Descargar CV",
    "hero.viewWork": "Ver trabajos",
    "hero.availability":
      "Disponible para proyectos freelance y oportunidades full‑time.",
    "about.title": "Acerca de mí",
    "about.text":
      "Soy un desarrollador backend junior, apasionado por aprender y mejorar cada día. Tengo conocimientos en JavaScript y Node.js, y me interesa crear aplicaciones seguras, eficientes y fáciles de mantener. Estoy motivado para enfrentar nuevos retos y seguir creciendo profesionalmente.",
    "skills.title": "Habilidades",
    "skills.text": "Tecnologías y herramientas con las que trabajo.",
    "work.title": "Portfolio",
    "work.text": "Una selección de proyectos recientes.",
    "work.card1.title": "Dashboard de Analíticas",
    "work.card1.meta": "React · Charts · Performance",
    "work.card2.title": "E‑commerce Minimalista",
    "work.card2.meta": "Next.js · Stripe · SEO",
    "work.card3.title": "Landing SaaS",
    "work.card3.meta": "A/B testing · Accesibilidad",
    "contact.title": "Contacto",
    "contact.text": "¿Tienes una idea o proyecto? Hablemos.",
    "contact.email": "jorgemierestec013@gmail.com",
    "contact.whatsapp": "WhatsApp",
    "footer.rights": "Todos los derechos reservados.",
  },
  en: {
    "nav.inicio": "Home",
    "nav.acerca": "About",
    "nav.habilidades": "Skills",
    "nav.portfolio": "Portfolio",
    "nav.contacto": "Contact",
    "hero.kicker": "Web Developer",
    "hero.title": "Hi, I'm JL — I build clean, effective web experiences.",
    "hero.lead":
      "Passionate about backend development, at the early stage of my career. I enjoy learning new technologies and applying them to real projects.",
    "hero.cv": "Download CV",
    "hero.viewWork": "View work",
    "hero.availability": "Available for freelance and full‑time opportunities.",
    "about.title": "About me",
    "about.text":
      "I am a junior backend developer, passionate about learning and improving every day. I have knowledge in JavaScript and Node.js, and I am interested in building secure, efficient, and easy-to-maintain applications. I am motivated to take on new challenges and continue growing professionally.",
    "skills.title": "Skills",
    "skills.text": "Technologies and tools I work with.",
    "work.title": "Portfolio",
    "work.text": "A selection of recent projects.",
    "work.card1.title": "Analytics Dashboard",
    "work.card1.meta": "React · Charts · Performance",
    "work.card2.title": "Minimal E‑commerce",
    "work.card2.meta": "Next.js · Stripe · SEO",
    "work.card3.title": "SaaS Landing",
    "work.card3.meta": "A/B testing · Accessibility",
    "contact.title": "Contact",
    "contact.text": "Have an idea or project? Let's talk.",
    "contact.email": "jorgemierestec013@gmail.com",
    "contact.whatsapp": "WhatsApp",
    "footer.rights": "All rights reserved.",
  },
};

function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = i18n[lang][key];
    if (typeof text === "string") el.textContent = text;
  });
}

function setLang(lang) {
  localStorage.setItem("lang", lang);
  document.documentElement.setAttribute("lang", lang);
  applyTranslations(lang);
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang.toUpperCase();
}

// Initialize
setLang(initLang);
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Toggles
const langBtn = document.getElementById("langToggle");
if (langBtn) {
  langBtn.addEventListener("click", () => {
    const next = (localStorage.getItem("lang") || "es") === "es" ? "en" : "es";
    setLang(next);
  });
}

const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// Mobile menu
const burger = document.getElementById("burger");
const mobile = document.getElementById("mobileMenu");
if (burger && mobile) {
  burger.addEventListener("click", () => {
    const open = mobile.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    mobile.setAttribute("aria-hidden", String(!open));
  });

  mobile.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobile.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      mobile.setAttribute("aria-hidden", "true");
    })
  );
}

// Smooth anchor scroll with slight offset (header height)
const headerHeight = 64;
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const id = this.getAttribute("href");
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        const y =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          headerHeight +
          1;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  });
});
