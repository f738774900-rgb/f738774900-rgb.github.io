const translations = {
  ar: {
    brand: "ابن الحداد",
    navAbout: "من أنا",
    navSkills: "المهارات",
    navProjects: "الأعمال",
    navContact: "تواصل معي",
    eyebrow: "طالب تقني · مهتم بالمعلوماتية",
    heroTitleStart: "مرحباً، أنا",
    heroName: "ابن الحداد",
    heroText: "طالب جامعي أدرس تقنية المعلومات، وأطوّر مهاراتي في البرمجة، الشبكات، وحلول التقنية العملية.",
    viewWork: "شاهد أعمالي",
    contactMe: "تواصل معي",
    profileLabel: "Technology Enthusiast",
    aboutKicker: "نبذة بسيطة",
    aboutTitle: "من أنا؟",
    aboutText: "أنا طالب جامعي متخصص في تقنية المعلومات، أحب تحويل الأفكار إلى حلول تقنية واضحة وسهلة الاستخدام. أعمل على بناء أساس قوي في البرمجة، أنظمة التشغيل، والشبكات، وأتطلع إلى تطوير مشاريعي ومهاراتي باستمرار.",
    factStudy: "دراسة جامعية",
    factLearning: "تعلم مستمر",
    factAreas: "مجالات رئيسية",
    skillsKicker: "مجالات اهتمامي",
    skillsTitle: "المهارات والتقنيات",
    skillProgramming: "البرمجة",
    skillProgrammingText: "تطوير تطبيقات ومواقع وبرمجة حلول للمشكلات التقنية.",
    skillNetworks: "الشبكات",
    skillNetworksText: "فهم البنية الشبكية، الاتصال، والحلول الأساسية للأجهزة والشبكات.",
    skillSupport: "دعم التقنية",
    skillSupportText: "استكشاف الأعطال، إعداد الأنظمة، وحل مشكلات التقنية العامة.",
    projectsKicker: "معرض الأعمال",
    projectsTitle: "مشاريعي",
    projectType: "مشروع أكاديمي",
    projectType2: "مشروع تقني",
    projectOneTitle: "مشروع ويب تجريبي",
    projectTwoTitle: "مساحة لمشروع جديد",
    projectPlaceholder: "أضف وصفاً وصورة لمشروعك هنا.",
    contactKicker: "لنبدأ التواصل",
    contactTitle: "هل لديك فكرة أو مشروع؟",
    sendEmail: "راسلني عبر البريد",
    rights: "جميع الحقوق محفوظة"
  },
  en: {
    brand: "Ibn Al-Haddad",
    navAbout: "About",
    navSkills: "Skills",
    navProjects: "Projects",
    navContact: "Contact",
    eyebrow: "IT student · Technology enthusiast",
    heroTitleStart: "Hello, I'm",
    heroName: "Ibn Al-Haddad",
    heroText: "An undergraduate student studying Information Technology, developing skills in programming, networking, and practical technology solutions.",
    viewWork: "View my work",
    contactMe: "Contact me",
    profileLabel: "Technology Enthusiast",
    aboutKicker: "A short introduction",
    aboutTitle: "About me",
    aboutText: "I am a university student specializing in Information Technology. I enjoy turning ideas into clear, useful technology solutions. I am building a strong foundation in programming, operating systems, and networking while continuously improving my projects and skills.",
    factStudy: "University study",
    factLearning: "Continuous learning",
    factAreas: "Main areas",
    skillsKicker: "Areas of interest",
    skillsTitle: "Skills & technologies",
    skillProgramming: "Programming",
    skillProgrammingText: "Building applications, websites, and practical solutions for technical problems.",
    skillNetworks: "Networking",
    skillNetworksText: "Understanding network infrastructure, connectivity, and core device solutions.",
    skillSupport: "Technical support",
    skillSupportText: "Troubleshooting, system setup, and solving common technology issues.",
    projectsKicker: "Selected work",
    projectsTitle: "My projects",
    projectType: "Academic project",
    projectType2: "Technical project",
    projectOneTitle: "Sample web project",
    projectTwoTitle: "Space for a new project",
    projectPlaceholder: "Add a description and image for your project here.",
    contactKicker: "Let's connect",
    contactTitle: "Have an idea or project?",
    sendEmail: "Send me an email",
    rights: "All rights reserved"
  }
};

const languageButton = document.querySelector(".language-button");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

function setLanguage(language) {
  const isEnglish = language === "en";
  document.documentElement.lang = language;
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  document.body.classList.toggle("lang-en", isEnglish);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  languageButton.textContent = isEnglish ? "ع" : "EN";
  languageButton.setAttribute("aria-label", isEnglish ? "التبديل إلى العربية" : "Switch to English");
  localStorage.setItem("portfolio-language", language);
  document.title = isEnglish ? "Ibn Al-Haddad | IT Student" : "ابن الحداد | طالب تقنية معلومات";
}

languageButton.addEventListener("click", () => {
  const nextLanguage = document.documentElement.lang === "ar" ? "en" : "ar";
  setLanguage(nextLanguage);
});

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
setLanguage(localStorage.getItem("portfolio-language") || "ar");
