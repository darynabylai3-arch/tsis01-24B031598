(function () {
  "use strict";

  var T = {
    en: {
      title: "Abylay Daryn — Personal website",
      description: "Abylay Daryn: KBTU Informational Systems student interested in machine learning and data science.",
      "contact.telegram": "Telegram",
      "contact.linkedin": "LinkedIn",
      brand: "Abylay Daryn",
      "intro.title": "Abylay Daryn",
      "intro.text": "Informational Systems student at KBTU. I am interested in machine learning and data science, and I am learning them on my own.",
      "education.title": "Education",
      "education.kbtu": "KBTU, Informational Systems (2024–2028, program 24BD). Studying on a grant after the ENT, scoring 130+ points.",
      "education.school": "Previous school: 178 Specialized Lyceum, Almaty.",
      "subjects.title": "Completed subjects",
      "subjects.linalg": "Linear Algebra — completed a demanding course.",
      "subjects.networks": "Computer Networks — completed a demanding course.",
      "activities.title": "Interests and activities",
      "activities.chess": "Chess",
      "activities.history": "History and anthropology",
      "activities.programming": "Programming, machine learning and data science (self-study)",
      "activities.hackathons": "Participation in hackathons",
      "projects.title": "Projects",
      "projects.text": "This website is my project for the Software Engineering course. It was built with an AI coding assistant and documented in the repository.",
      "plans.title": "Future plans",
      "plans.text": "I plan to find a job as a machine learning engineer or data scientist and grow in my career.",
      "contact.title": "Contact",
      "privacy.title": "Privacy",
      "privacy.text": "This site shows only information I am comfortable publishing. It does not contain my phone number, home address, grades or documents.",
      footer: "© Abylay Daryn"
    },
    ru: {
      title: "Абылай Дарын — Личный сайт",
      description: "Абылай Дарын: студент KBTU по специальности «Информационные системы», интересуется машинным обучением и data science.",
      "contact.telegram": "Telegram",
      "contact.linkedin": "LinkedIn",
      brand: "Абылай Дарын",
      "intro.title": "Абылай Дарын",
      "intro.text": "Я студент KBTU по специальности «Информационные системы». Меня интересуют машинное обучение и data science, и я изучаю их самостоятельно.",
      "education.title": "Образование",
      "education.kbtu": "KBTU, «Информационные системы» (2024–2028, программа 24BD). Учусь на грант, набрав на ЕНТ 130+ баллов.",
      "education.school": "Предыдущая школа: 178 специализированный лицей, Алматы.",
      "subjects.title": "Пройденные предметы",
      "subjects.linalg": "Линейная алгебра — прошёл сложный курс.",
      "subjects.networks": "Компьютерные сети — прошёл сложный курс.",
      "activities.title": "Интересы и активности",
      "activities.chess": "Шахматы",
      "activities.history": "История и антропология",
      "activities.programming": "Программирование, машинное обучение и data science (самообучение)",
      "activities.hackathons": "Участие в хакатонах",
      "projects.title": "Проекты",
      "projects.text": "Этот сайт — мой проект по курсу Software Engineering. Он создан с помощью ИИ-ассистента и задокументирован в репозитории.",
      "plans.title": "Планы на будущее",
      "plans.text": "Я планирую найти работу ML-инженером или data scientist и расти в карьере.",
      "contact.title": "Контакты",
      "privacy.title": "Конфиденциальность",
      "privacy.text": "На сайте только та информация, которую я готов публиковать. Здесь нет телефона, домашнего адреса, оценок и документов.",
      footer: "© Абылай Дарын"
    },
    kk: {
      title: "Абылай Дарын — Жеке сайт",
      description: "Абылай Дарын: KBTU-дың «Ақпараттық жүйелер» мамандығының студенті, машиналық оқыту мен деректер ғылымына қызығады.",
      "contact.telegram": "Telegram",
      "contact.linkedin": "LinkedIn",
      brand: "Абылай Дарын",
      "intro.title": "Абылай Дарын",
      "intro.text": "Мен KBTU-дың «Ақпараттық жүйелер» мамандығының студентімін. Машиналық оқыту мен деректер ғылымына қызығамын және оларды өз бетімше үйреніп жатырмын.",
      "education.title": "Білім",
      "education.kbtu": "KBTU, «Ақпараттық жүйелер» (2024–2028, бағдарлама 24BD). ҰБТ-дан 130-дан астам ұпай жинап, грантқа түстім.",
      "education.school": "Бұрынғы мектебім: Алматыдағы 178 мамандандырылған лицей.",
      "subjects.title": "Өткен пәндер",
      "subjects.linalg": "Linear Algebra — қиын курсты аяқтадым.",
      "subjects.networks": "Computer Networks — қиын курсты аяқтадым.",
      "activities.title": "Қызығушылықтар мен белсенділік",
      "activities.chess": "Шахмат",
      "activities.history": "Тарих және антропология",
      "activities.programming": "Бағдарламалау, машиналық оқыту және деректер ғылымы (өз бетімше)",
      "activities.hackathons": "Хакатондарға қатысу",
      "projects.title": "Жобалар",
      "projects.text": "Бұл сайт — Software Engineering курсы бойынша менің жобам. Ол ИИ-көмекшінің көмегімен жасалып, репозиторийде құжатталған.",
      "plans.title": "Болашақ жоспарлар",
      "plans.text": "Machine learning инженері немесе data scientist ретінде жұмысқа тұруды және мансабымда өсуді жоспарлаймын.",
      "contact.title": "Байланыс",
      "privacy.title": "Құпиялылық",
      "privacy.text": "Бұл сайтта тек жариялауға дайын ақпарат бар. Мұнда телефон нөмірі, үй мекенжайы, бағалар және құжаттар жоқ.",
      footer: "© Абылай Дарын"
    }
  };

  var buttons = document.querySelectorAll("[data-testid^='lang-']");

  function setLang(lang) {
    var dict = T[lang];
    if (!dict) return;
    document.documentElement.lang = lang;
    document.title = dict.title;
    var meta = document.querySelector('meta[data-i18n-meta="description"]');
    if (meta && dict.description) meta.setAttribute("content", dict.description);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key in dict && key !== "title") el.textContent = dict[key];
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      setLang(b.getAttribute("data-lang"));
    });
  });


  // Reveal sections on scroll (progressive enhancement; respects reduced motion).
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  var blocks = document.querySelectorAll(".block");
  blocks.forEach(function (el) { el.classList.add("reveal"); });
  if (reduce || !("IntersectionObserver" in window)) {
    blocks.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    blocks.forEach(function (el) { io.observe(el); });
  }

  var fromUrl = new URLSearchParams(window.location.search).get("lang");
  setLang(T[fromUrl] ? fromUrl : "en");
})();
