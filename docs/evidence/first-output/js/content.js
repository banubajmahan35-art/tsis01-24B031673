/*
 * All visible text of the site, in three languages.
 * Content is kept separate from markup (index.html) and styling (css/style.css).
 * Every language must have exactly the same keys. Check: node scripts/check-content.js
 * Lines marked TODO must be replaced with the owner's real, publishable information.
 */
window.SITE_CONTENT = {
  en: {
    meta: {
      title: "Banu Baimakhan — personal website",
      description: "Personal website of Banu Baimakhan, KBTU student: education, subjects, activities, projects and plans."
    },
    ui: {
      skip: "Skip to content",
      brand: "Banu Baimakhan",
      langGroup: "Choose language",
      menu: "Menu",
      navLabel: "Main navigation"
    },
    nav: {
      education: "Education",
      subjects: "Subjects",
      activities: "Activities",
      projects: "Projects",
      plans: "Plans",
      contact: "Contact"
    },
    intro: {
      eyebrow: "KBTU student · Almaty",
      title: "Hi, I'm Banu.",
      text: "I'm a third-year Information Systems student at KBTU. I enjoy swimming and good films, and I plan to continue my studies with a master's degree in China.",
      cta1: "See my projects",
      cta2: "Contact me"
    },
    education: {
      title: "Education",
      items: [
        { title: "Kazakh-British Technical University (KBTU)", meta: "2024 — present · 3rd year", text: "Information Systems, School of Information Technology and Engineering. I study on a grant." },
        { title: "TODO: High school name", meta: "TODO: city, graduation year", text: "TODO: one sentence about the school, e.g. focus subjects." }
      ]
    },
    subjects: {
      title: "Completed subjects",
      note: "Selected courses and what I learned in them.",
      items: [
        { title: "Software Engineering", text: "Requirements, design and UML, testing and deployment. This website is my individual project for the course." },
        { title: "TODO: Subject 3", text: "TODO: what you learned, in one sentence." },
        { title: "TODO: Subject 4", text: "TODO: what you learned, in one sentence." }
      ]
    },
    activities: {
      title: "Activities, hobbies and achievements",
      items: [
        { title: "Swimming", text: "One of my hobbies is swimming." },
        { title: "Films", text: "In my free time I like watching films." },
        { title: "Akimat grant", text: "I won an akimat grant to study at KBTU." },
        { title: "State educational grant", text: "I also won a state educational grant to study at KBTU." }
      ]
    },
    projects: {
      title: "Projects",
      items: [
        { title: "This website", text: "A three-language personal site built with an AI-assisted (vibe-coding) workflow, with requirements, UML, tests and review documented in a public repository." }
      ]
    },
    plans: {
      title: "Future plans",
      items: [
        "Graduate from KBTU with a bachelor's degree in Information Systems.",
        "Enter a master's programme at a university in China."
      ]
    },
    contact: {
      title: "Contact",
      text: "The easiest way to reach me is by email. The form below opens your email app with the message filled in; nothing is stored on this website."
    },
    form: {
      name: "Your name",
      email: "Your email",
      message: "Message",
      submit: "Write an email",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address.",
      errMessage: "Please write a message (at least 10 characters).",
      ok: "Your email app should open now. If it does not, write to the address above.",
      subject: "Message from your website"
    },
    privacy: {
      title: "Privacy",
      text: "This site itself sets no cookies and uses no analytics or tracking; the free hosting provider may set a technical cookie for bot protection. Only your language choice is saved in your browser. The contact form does not send or store data: it only opens your own email app. I do not publish my phone number, address, grades or documents here."
    },
    footer: {
      text: "© 2026 Banu Baimakhan. Built for KBTU Software Engineering, TSIS #01.",
      top: "Back to top"
    }
  },

  ru: {
    meta: {
      title: "Бану Баймахан — личный сайт",
      description: "Личный сайт Бану Баймахан, студентки КБТУ: образование, предметы, деятельность, проекты и планы."
    },
    ui: {
      skip: "Перейти к содержанию",
      brand: "Бану Баймахан",
      langGroup: "Выбор языка",
      menu: "Меню",
      navLabel: "Основная навигация"
    },
    nav: {
      education: "Образование",
      subjects: "Предметы",
      activities: "Деятельность",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты"
    },
    intro: {
      eyebrow: "Студентка КБТУ · Алматы",
      title: "Привет, я Бану.",
      text: "Я студентка 3 курса КБТУ по специальности «Информационные системы». Люблю плавание и хорошие фильмы, а дальше планирую поступить в магистратуру в Китае.",
      cta1: "Мои проекты",
      cta2: "Написать мне"
    },
    education: {
      title: "Образование",
      items: [
        { title: "Казахстанско-Британский технический университет (КБТУ)", meta: "2024 — н. в. · 3 курс", text: "«Информационные системы», Школа информационных технологий и инженерии. Учусь на гранте." },
        { title: "TODO: название школы", meta: "TODO: город, год окончания", text: "TODO: одно предложение о школе, напр. профильные предметы." }
      ]
    },
    subjects: {
      title: "Пройденные предметы",
      note: "Некоторые курсы и то, чему я на них научилась.",
      items: [
        { title: "Программная инженерия", text: "Требования, проектирование и UML, тестирование и развёртывание. Этот сайт — мой индивидуальный проект по курсу." },
        { title: "TODO: предмет 3", text: "TODO: чему научилась, одним предложением." },
        { title: "TODO: предмет 4", text: "TODO: чему научилась, одним предложением." }
      ]
    },
    activities: {
      title: "Деятельность, хобби и достижения",
      items: [
        { title: "Плавание", text: "Одно из моих хобби — плавание." },
        { title: "Кино", text: "В свободное время люблю смотреть фильмы." },
        { title: "Акиматовский грант", text: "Выиграла грант акимата на обучение в КБТУ." },
        { title: "Государственный грант", text: "Также выиграла государственный образовательный грант на обучение в КБТУ." }
      ]
    },
    projects: {
      title: "Проекты",
      items: [
        { title: "Этот сайт", text: "Личный сайт на трёх языках, созданный с помощью ИИ (vibe coding); требования, UML, тесты и ревью задокументированы в открытом репозитории." }
      ]
    },
    plans: {
      title: "Планы на будущее",
      items: [
        "Окончить бакалавриат КБТУ по специальности «Информационные системы».",
        "Поступить в магистратуру в университет Китая."
      ]
    },
    contact: {
      title: "Контакты",
      text: "Проще всего написать мне на почту. Форма ниже откроет ваш почтовый клиент с готовым письмом; на сайте ничего не сохраняется."
    },
    form: {
      name: "Ваше имя",
      email: "Ваш email",
      message: "Сообщение",
      submit: "Написать письмо",
      errName: "Пожалуйста, введите имя.",
      errEmail: "Пожалуйста, введите корректный email.",
      errMessage: "Пожалуйста, напишите сообщение (не короче 10 символов).",
      ok: "Сейчас откроется почтовое приложение. Если этого не произошло, напишите на адрес выше.",
      subject: "Сообщение с вашего сайта"
    },
    privacy: {
      title: "Конфиденциальность",
      text: "Сам сайт не устанавливает cookies и не использует аналитику и отслеживание; бесплатный хостинг может ставить технический cookie для защиты от ботов. В браузере сохраняется только выбранный язык. Форма обратной связи ничего не отправляет и не хранит: она лишь открывает ваше почтовое приложение. Я не публикую здесь номер телефона, адрес, оценки и документы."
    },
    footer: {
      text: "© 2026 Бану Баймахан. Сделано для курса «Программная инженерия» КБТУ, TSIS #01.",
      top: "Наверх"
    }
  },

  kk: {
    meta: {
      title: "Бану Баймахан — жеке сайт",
      description: "ҚБТУ студенті Бану Баймаханның жеке сайты: білімі, пәндері, қызметі, жобалары мен жоспарлары."
    },
    ui: {
      skip: "Негізгі мазмұнға өту",
      brand: "Бану Баймахан",
      langGroup: "Тілді таңдау",
      menu: "Мәзір",
      navLabel: "Негізгі навигация"
    },
    nav: {
      education: "Білімі",
      subjects: "Пәндер",
      activities: "Қызметі",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс"
    },
    intro: {
      eyebrow: "ҚБТУ студенті · Алматы",
      title: "Сәлем, мен Бануммын.",
      text: "Мен ҚБТУ-дың «Ақпараттық жүйелер» мамандығының 3-курс студентімін. Жүзуді және жақсы фильмдерді ұнатамын, болашақта Қытайда магистратурада оқуды жоспарлап отырмын.",
      cta1: "Жобаларым",
      cta2: "Маған жазу"
    },
    education: {
      title: "Білімі",
      items: [
        { title: "Қазақстан-Британ техникалық университеті (ҚБТУ)", meta: "2024 — қазір · 3-курс", text: "«Ақпараттық жүйелер», Ақпараттық технологиялар және инженерия мектебі. Грант негізінде оқимын." },
        { title: "TODO: мектептің атауы", meta: "TODO: қала, бітірген жылы", text: "TODO: мектеп туралы бір сөйлем, мысалы бейіндік пәндер." }
      ]
    },
    subjects: {
      title: "Оқыған пәндерім",
      note: "Кейбір курстар және олардан не үйрендім.",
      items: [
        { title: "Бағдарламалық инженерия", text: "Талаптар, жобалау және UML, тестілеу және іске қосу. Бұл сайт — курс бойынша жеке жобам." },
        { title: "TODO: 3-пән", text: "TODO: не үйрендім, бір сөйлеммен." },
        { title: "TODO: 4-пән", text: "TODO: не үйрендім, бір сөйлеммен." }
      ]
    },
    activities: {
      title: "Қызметі, хоббиі және жетістіктері",
      items: [
        { title: "Жүзу", text: "Хоббиімнің бірі — жүзу." },
        { title: "Кино", text: "Бос уақытымда фильм көргенді ұнатамын." },
        { title: "Әкімдік гранты", text: "ҚБТУ-да оқуға әкімдік грантын ұтып алдым." },
        { title: "Мемлекеттік грант", text: "Сондай-ақ ҚБТУ-да оқуға мемлекеттік білім беру грантын ұтып алдым." }
      ]
    },
    projects: {
      title: "Жобалар",
      items: [
        { title: "Осы сайт", text: "Жасанды интеллект көмегімен (vibe coding) жасалған үш тілді жеке сайт; талаптар, UML, тесттер мен ревью ашық репозиторийде құжатталған." }
      ]
    },
    plans: {
      title: "Болашақ жоспарлар",
      items: [
        "ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша бакалавриатты бітіру.",
        "Қытайдағы университеттің магистратурасына түсу."
      ]
    },
    contact: {
      title: "Байланыс",
      text: "Маған электрондық пошта арқылы жазған ыңғайлы. Төмендегі форма дайын хатпен пошта қолданбаңызды ашады; сайтта ешқандай дерек сақталмайды."
    },
    form: {
      name: "Атыңыз",
      email: "Email-іңіз",
      message: "Хабарлама",
      submit: "Хат жазу",
      errName: "Атыңызды енгізіңіз.",
      errEmail: "Дұрыс email мекенжайын енгізіңіз.",
      errMessage: "Хабарлама жазыңыз (кемінде 10 таңба).",
      ok: "Қазір пошта қолданбасы ашылады. Ашылмаса, жоғарыдағы мекенжайға жазыңыз.",
      subject: "Сайтыңыздан хабарлама"
    },
    privacy: {
      title: "Құпиялылық",
      text: "Сайттың өзі cookie файлдарын орнатпайды, аналитика мен бақылауды қолданбайды; тегін хостинг боттардан қорғау үшін техникалық cookie орнатуы мүмкін. Браузерде тек таңдалған тіл сақталады. Байланыс формасы деректерді жібермейді және сақтамайды: ол тек пошта қолданбаңызды ашады. Мұнда телефон нөмірімді, мекенжайымды, бағаларымды және құжаттарымды жарияламаймын."
    },
    footer: {
      text: "© 2026 Бану Баймахан. ҚБТУ «Бағдарламалық инженерия» курсына арналған, TSIS #01.",
      top: "Жоғарыға"
    }
  }
};

/* Contact email shown on the site. */
window.SITE_CONTACT_EMAIL = "banubajmahan35@gmail.com";
