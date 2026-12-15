/*
  Personalise this file before publishing:
  1. Replace assets/profile-placeholder.svg with your own portrait named profile.jpg.
  2. Update the learning list only when you have actually completed or practised those topics.
  3. Add a professional contact method only if you are comfortable making it public.
*/

const translations = {
  en: {
    skip: "Skip to content", navAbout: "About", navWork: "Work", navSkills: "Skills", navJourney: "Learning", navContact: "Contact", cvLink: "CV",
    heroEyebrow: "INDEPENDENTLY LEARNING · BUILDING IN PUBLIC", heroHi: "Hi, I'm", heroRole: "Aspiring software developer focused on the web.", heroIntro: "I’m learning how to turn ideas into useful, well-made digital experiences. I share what I build, what I learn and what I’m working on next.", heroPrimary: "Explore my work", heroNote: "Currently learning, building and getting better one project at a time.", portraitCaption: "A work in progress, by design.", heroBottomLeft: "PORTFOLIO · 2026", scroll: "SCROLL TO EXPLORE ↓",
    labelAbout: "ABOUT", aboutTitle: "Curious by nature.<br>Practical by doing.", aboutLead: "I’m at the beginning of my software development journey, learning the craft by making things, exploring how they work and improving them step by step.", aboutP1: "What interests me most is the process: taking a rough idea, breaking it into smaller problems and gradually turning it into something people can use.", aboutP2: "I’m building my foundations in web development and programming. I use documentation, practice and AI tools as learning support — and I make a point of understanding the code I publish.", aboutP3: "This site is both my portfolio and a record of that progress. It will grow as my skills and projects grow.", principle1: "Stay curious", principle2: "Understand the why", principle3: "Build, review, improve",
    labelWork: "SELECTED WORK", workTitle: "A few things<br>I've been making.", workAside: "Small projects are where ideas become skills. I’ll add more as they’re ready to share.", projectPortfolioType: "PERSONAL WEBSITE", projectStatus: "IN PROGRESS", projectPortfolioTitle: "Personal portfolio", projectPortfolioDesc: "My first step into publishing work on the web: a personal website built with HTML and CSS and hosted with GitHub Pages. I’m now refining its content, accessibility and responsive layout.", liveSite: "Live site", workFootnote: "I only list projects here when there’s something real to show. More experiments will appear as I finish and document them.",
    labelSkills: "TOOLKIT", skillsTitle: "Tools I'm getting<br>comfortable with.", skillsIntro: "I’m focusing on strong fundamentals first. This list reflects what I’m currently studying and practising, not a claim of expert-level proficiency.", skillsLevel: "CURRENT LEARNING FOCUS", skillWeb: "Semantic structure, layouts, responsive styling", skillJs: "Programming fundamentals and browser interactivity", skillPython: "Learning programming concepts and problem solving", skillTools: "Version control, repositories and development workflow",
    labelJourney: "LEARNING JOURNEY", journeyTitle: "Learning is<br>part of the work.", journeyLead: "I’m following a self-directed learning path: studying the fundamentals, applying them in small projects and revisiting topics when I find gaps.", journeyNowTitle: "Building the foundations", journeyNowDesc: "HTML, CSS, JavaScript, Python and the everyday tools used to build and share software.", journeyNextTitle: "More complete projects", journeyNextDesc: "Practising JavaScript in the browser, learning how to test code and documenting each project properly.", journeyDisclaimer: "Course names and certificates will be added here after completion and verification.",
    labelContact: "CONTACT", contactTitle: "Good things start<br>with a conversation.", contactText: "Interested in what I’m building or have a suggestion? I’d be glad to hear from you.", contactCv: "View my CV", contactNote: "For privacy, I share professional contact details directly when needed.", footerText: "Made while learning.", backTop: "BACK TO TOP ↑"
  },
  es: {
    skip: "Saltar al contenido", navAbout: "Sobre mí", navWork: "Proyectos", navSkills: "Habilidades", navJourney: "Aprendizaje", navContact: "Contacto", cvLink: "CV",
    heroEyebrow: "APRENDIENDO POR MI CUENTA · COMPARTIENDO EL PROCESO", heroHi: "Hola, soy", heroRole: "Desarrollador de software en formación, centrado en la web.", heroIntro: "Estoy aprendiendo a convertir ideas en experiencias digitales útiles y bien construidas. Comparto lo que creo, lo que aprendo y en qué estoy trabajando.", heroPrimary: "Ver mis proyectos", heroNote: "Aprendiendo, creando y mejorando proyecto a proyecto.", portraitCaption: "Un trabajo en progreso, por diseño.", heroBottomLeft: "PORTFOLIO · 2026", scroll: "DESPLAZA PARA EXPLORAR ↓",
    labelAbout: "SOBRE MÍ", aboutTitle: "Curiosidad natural.<br>Aprender haciendo.", aboutLead: "Estoy al principio de mi camino en el desarrollo de software. Aprendo creando cosas, explorando cómo funcionan y mejorándolas paso a paso.", aboutP1: "Lo que más me interesa es el proceso: tomar una idea inicial, dividirla en problemas pequeños y convertirla poco a poco en algo que otras personas puedan utilizar.", aboutP2: "Estoy construyendo mis bases en desarrollo web y programación. Utilizo documentación, práctica y herramientas de IA como apoyo para aprender, procurando entender el código que publico.", aboutP3: "Esta web es tanto mi portfolio como un registro de ese progreso. Crecerá a medida que crezcan mis habilidades y proyectos.", principle1: "Mantener la curiosidad", principle2: "Entender el porqué", principle3: "Crear, revisar, mejorar",
    labelWork: "PROYECTOS", workTitle: "Algunas cosas<br>que estoy creando.", workAside: "Los proyectos pequeños convierten las ideas en habilidades. Añadiré más cuando estén listos para compartir.", projectPortfolioType: "SITIO PERSONAL", projectStatus: "EN DESARROLLO", projectPortfolioTitle: "Portfolio personal", projectPortfolioDesc: "Mi primer paso para publicar trabajo en la web: un sitio personal creado con HTML y CSS y alojado en GitHub Pages. Ahora estoy mejorando el contenido, la accesibilidad y la adaptación a distintos tamaños de pantalla.", liveSite: "Sitio web", workFootnote: "Solo incluyo proyectos cuando hay algo real que mostrar. Añadiré más experimentos cuando estén terminados y documentados.",
    labelSkills: "HERRAMIENTAS", skillsTitle: "Tecnologías con las<br>que estoy practicando.", skillsIntro: "Primero estoy dando prioridad a los fundamentos. Esta lista refleja lo que estudio y practico actualmente, no un nivel de dominio profesional.", skillsLevel: "ENFOQUE ACTUAL DE APRENDIZAJE", skillWeb: "Estructura semántica, maquetación y diseño adaptable", skillJs: "Fundamentos de programación e interactividad en el navegador", skillPython: "Conceptos de programación y resolución de problemas", skillTools: "Control de versiones, repositorios y flujo de trabajo",
    labelJourney: "MI APRENDIZAJE", journeyTitle: "Aprender también<br>es parte del trabajo.", journeyLead: "Sigo un camino de aprendizaje propio: estudio los fundamentos, los aplico en proyectos pequeños y vuelvo a los temas cuando detecto algo que necesito reforzar.", journeyNowTitle: "Construir los fundamentos", journeyNowDesc: "HTML, CSS, JavaScript, Python y las herramientas habituales para crear y compartir software.", journeyNextTitle: "Proyectos más completos", journeyNextDesc: "Practicar JavaScript en el navegador, aprender a probar código y documentar bien cada proyecto.", journeyDisclaimer: "Añadiré los nombres de cursos y certificados cuando los haya completado y verificado.",
    labelContact: "CONTACTO", contactTitle: "Las buenas ideas<br>empiezan hablando.", contactText: "¿Te interesa lo que estoy creando o tienes alguna sugerencia? Me encantará conocerla.", contactCv: "Ver mi CV", contactNote: "Por privacidad, comparto mis datos de contacto profesionales directamente cuando es necesario.", footerText: "Hecho mientras aprendo.", backTop: "VOLVER ARRIBA ↑"
  }
};

let currentLanguage = "en";
const languageButton = document.querySelector(".language-switch");
const languageCurrent = document.querySelector(".language-current");
const languageOther = document.querySelector(".language-other");

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const value = translations[language][key];
    if (typeof value === "string") element.innerHTML = value;
  });
  languageCurrent.textContent = language.toUpperCase();
  languageOther.textContent = language === "en" ? "ES" : "EN";
  languageButton.setAttribute("aria-label", language === "en" ? "Cambiar idioma a español" : "Switch language to English");
  document.title = language === "en" ? "Dan — Software Developer" : "Dan — Desarrollador de software";
  try { localStorage.setItem("dan-portfolio-language", language); } catch (_) { /* Private browsing may disable storage. */ }
}

languageButton?.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "es" : "en"));

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});
navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  navigation.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

try {
  const savedLanguage = localStorage.getItem("dan-portfolio-language");
  if (savedLanguage === "es" || savedLanguage === "en") setLanguage(savedLanguage);
} catch (_) {
  setLanguage("en");
}
