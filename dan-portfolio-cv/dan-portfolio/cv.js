const cvTranslations = {
  en: {
    back: "Back to portfolio", print: "Print / Save as PDF", role: "Aspiring Software Developer",
    summary: "Early-stage software developer building foundations in web development and programming through self-directed learning and practical projects. Interested in creating useful, accessible web experiences and improving through feedback, experimentation and consistent practice.",
    location: "Location and contact details available on request", profileHeading: "PROFILE", profileText: "I’m learning software development by building small projects, reading documentation and practising how to understand, debug and improve my code. I value clear communication, curiosity and steady progress.",
    skillsHeading: "TECHNICAL SKILLS", skillWebLabel: "Web:", skillCodeLabel: "Programming:", skillToolsLabel: "Tools:", projectsHeading: "PROJECT EXPERIENCE", projectTitle: "Personal Portfolio Website", projectDate: "Personal project · In progress", projectText: "Created and published a personal website to present my learning journey and work. Working on responsive layout, accessible structure, bilingual content and clear project documentation.",
    learningHeading: "EDUCATION & LEARNING", learningTitle: "Self-directed software development learning", learningText: "Ongoing study of web development, programming fundamentals, version control and practical software projects. Add completed courses, certificates or formal education here once verified.",
    languagesHeading: "LANGUAGES", languagesText: "Add your spoken languages and honest proficiency levels here.", foot: "This CV is a starter version. Update the details and remove any section that does not accurately describe you before sharing it."
  },
  es: {
    back: "Volver al portfolio", print: "Imprimir / Guardar como PDF", role: "Desarrollador de software en formación",
    summary: "Desarrollador en una etapa inicial, construyendo sus bases en desarrollo web y programación mediante aprendizaje autónomo y proyectos prácticos. Interesado en crear experiencias web útiles y accesibles y en mejorar mediante la práctica, la experimentación y el feedback.",
    location: "Ubicación y datos de contacto disponibles bajo petición", profileHeading: "PERFIL", profileText: "Estoy aprendiendo desarrollo de software mediante proyectos pequeños, documentación y práctica para comprender, depurar y mejorar mi código. Valoro la comunicación clara, la curiosidad y el progreso constante.",
    skillsHeading: "HABILIDADES TÉCNICAS", skillWebLabel: "Web:", skillCodeLabel: "Programación:", skillToolsLabel: "Herramientas:", projectsHeading: "PROYECTOS", projectTitle: "Sitio web de portfolio personal", projectDate: "Proyecto personal · En desarrollo", projectText: "He creado y publicado un sitio personal para presentar mi aprendizaje y mi trabajo. Estoy mejorando el diseño adaptable, la estructura accesible, el contenido bilingüe y la documentación del proyecto.",
    learningHeading: "FORMACIÓN Y APRENDIZAJE", learningTitle: "Aprendizaje autónomo de desarrollo de software", learningText: "Estudio continuo de desarrollo web, fundamentos de programación, control de versiones y proyectos prácticos. Añadir cursos, certificados o formación reglada cuando estén completados y verificados.",
    languagesHeading: "IDIOMAS", languagesText: "Añade los idiomas que hablas y un nivel de dominio realista.", foot: "Esta es una versión inicial del CV. Actualiza los datos y elimina cualquier sección que no te describa con precisión antes de compartirlo."
  }
};
let cvLanguage = "en";
const cvButton = document.getElementById("cv-language");
function setCvLanguage(language) {
  cvLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-cv]").forEach((node) => {
    const key = node.dataset.cv;
    if (cvTranslations[language][key]) node.textContent = cvTranslations[language][key];
  });
  document.getElementById("cv-current").textContent = language.toUpperCase();
  document.getElementById("cv-other").textContent = language === "en" ? "ES" : "EN";
  cvButton.setAttribute("aria-label", language === "en" ? "Cambiar idioma a español" : "Switch language to English");
  document.title = language === "en" ? "Dan — CV" : "Dan — CV";
}
cvButton.addEventListener("click", () => setCvLanguage(cvLanguage === "en" ? "es" : "en"));
document.getElementById("cv-date").textContent = new Date().getFullYear();
