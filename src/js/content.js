/*
 * All visible text of the site, in three languages.
 * Content is kept separate from markup (index.html) and styling (css/style.css).
 * Every language must have exactly the same keys. Check: node scripts/check-content.js
 * Never publish grades, document numbers or other private data here.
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
      skills: "Skills",
      activities: "Experience",
      projects: "Projects",
      plans: "Plans",
      contact: "Contact"
    },
    intro: {
      eyebrow: "KBTU student · Almaty",
      title: "Hi! I'm Banu.",
      text: "I write code, launch my own projects and help children get into strong schools.",
      sub: "Third-year Information Systems student at KBTU.",
      stats: [
        { num: "300", label: "students at the online centre" },
        { num: "2", label: "internships at BI Group" },
        { num: "2", label: "grants" },
        { num: "4", label: "languages" }
      ],
      cta1: "See my projects",
      cta2: "Contact me"
    },
    education: {
      title: "Education",
      items: [
        { title: "Kazakh-British Technical University (KBTU)", meta: "2024 — present · 3rd year", text: "Information Systems, School of Information Technology and Engineering. I study on a state grant and also received an akimat grant." },
        { title: "IQanat High School of Burabay", meta: "Graduated in 2024", text: "A school for gifted children. Profile subjects: computer science and mathematics." }
      ]
    },
    subjects: {
      title: "Completed subjects",
      note: "The courses that turned me into a developer.",
      items: [
        { icon: "💻", title: "Principles of Programming I–II", text: "This is where I wrote my first code and realised that programming is my thing." },
        { icon: "🧩", title: "Algorithms and Data Structures", text: "I learned to think like a programmer: choose the right structure and write fast solutions." },
        { icon: "⚙️", title: "Computer Systems Architecture", text: "I found out how a computer works inside: processor, memory, input and output." },
        { icon: "🌐", title: "Web Development", text: "I learned to build websites from scratch and started my own web projects: invitation websites for clients and this site." }
      ]
    },
    skills: {
      title: "Skills and languages",
      items: [
        { title: "Code and data", tags: ["Python", "C++", "SQL", "Excel", "Power BI", "HTML / CSS / JavaScript"] },
        { title: "Languages", tags: ["Kazakh", "Russian", "English", "Turkish", "French (learning)"] }
      ],
      note: "I speak four languages, so I easily work with different people and teams."
    },
    activities: {
      title: "Experience",
      items: [
        { title: "Online education centre", meta: "Now", text: "Together with a Harvard University alumna, I am growing an online centre that prepares students for NIS admission in grades 6–7. About 300 students already study with us.", link: "https://www.instagram.com/dana.education_kz/", linkText: "Instagram" },
        { title: "Internship at BI Group", meta: "August 2026 · Almaty", text: "My second internship at BI Group." },
        { title: "Internship at BI Group", meta: "February 2026 · Almaty", text: "My first internship at BI Group." },
        { title: "IQ Club", meta: "Organisational and internal affairs manager", text: "I worked together with a Harvard University alumna on this organisational project.", link: "https://www.instagram.com/iqclub.kz/", linkText: "Instagram" },
        { title: "Volunteer curator, IQanat", meta: "Volunteering", text: "I prepared children from villages for admission to IQanat High School of Burabay and worked at the final, third stage of testing. I once went through this path myself — now I help others." }
      ],
      hobbiesTitle: "Outside study and work",
      hobbies: [
        { icon: "🏊", title: "Swimming", text: "One of my hobbies." },
        { icon: "🎬", title: "Films", text: "I love watching films in my free time." }
      ]
    },
    projects: {
      title: "Projects",
      items: [
        { icon: "✨", title: "My own business: online invitations and AI videos", text: "Invitation websites for any occasion and videos made with AI." },
        { icon: "🌍", title: "This website", text: "Three languages, built with AI, tested by real users." }
      ]
    },
    plans: {
      title: "Future plans",
      items: [
        "Graduate from KBTU.",
        "Pass the IELTS exam.",
        "Enter a master's programme abroad.",
        "Grow my own business."
      ]
    },
    contact: {
      title: "Contact",
      text: "The easiest way to reach me is by email. Fill in the form and choose how to send the prepared email: your mail app or Gmail. Nothing is stored on this website."
    },
    form: {
      name: "Your name",
      email: "Your email",
      message: "Message",
      submit: "Prepare email",
      errName: "Please enter your name.",
      errEmail: "Please enter a valid email address.",
      errMessage: "Please write a message (at least 10 characters).",
      ok: "Your email is ready. Choose how to send it, or write to the address above.",
      openMail: "Open in mail app",
      openGmail: "Open in Gmail",
      subject: "Message from your website"
    },
    privacy: {
      title: "Privacy",
      text: "This site itself sets no cookies and uses no analytics or tracking; the free hosting provider may set a technical cookie for bot protection. Only your language choice is saved in your browser. The contact form does not send or store data: it only prepares an email that you send yourself from your mail app or Gmail. I do not publish my phone number, address, grades or documents here."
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
      skills: "Навыки",
      activities: "Опыт",
      projects: "Проекты",
      plans: "Планы",
      contact: "Контакты"
    },
    intro: {
      eyebrow: "Студентка КБТУ · Алматы",
      title: "Сәлем! Я Бану.",
      text: "Пишу код, запускаю свои проекты и помогаю детям поступать в сильные школы.",
      sub: "Студентка 3 курса КБТУ, «Информационные системы».",
      stats: [
        { num: "300", label: "учеников в онлайн-центре" },
        { num: "2", label: "практики в BI Group" },
        { num: "2", label: "гранта" },
        { num: "4", label: "языка" }
      ],
      cta1: "Мои проекты",
      cta2: "Написать мне"
    },
    education: {
      title: "Образование",
      items: [
        { title: "Казахстанско-Британский технический университет (КБТУ)", meta: "2024 — н. в. · 3 курс", text: "«Информационные системы», Школа информационных технологий и инженерии. Учусь на государственном гранте, также получила грант акимата." },
        { title: "IQanat High School of Burabay", meta: "Окончила в 2024 году", text: "Школа для одарённых детей. Профильные предметы: информатика и математика." }
      ]
    },
    subjects: {
      title: "Пройденные предметы",
      note: "Курсы, которые сделали из меня разработчика.",
      items: [
        { icon: "💻", title: "Принципы программирования I–II", text: "Здесь я написала свой первый код и поняла, что программирование — это моё." },
        { icon: "🧩", title: "Алгоритмы и структуры данных", text: "Научилась думать как программист: выбирать правильную структуру и писать быстрые решения." },
        { icon: "⚙️", title: "Архитектура компьютерных систем", text: "Разобралась, как компьютер работает «изнутри»: процессор, память, ввод и вывод." },
        { icon: "🌐", title: "Web Development", text: "Научилась делать сайты с нуля и начала запускать собственные веб-проекты: сайты-приглашения для клиентов и этот сайт." }
      ]
    },
    skills: {
      title: "Навыки и языки",
      items: [
        { title: "Код и данные", tags: ["Python", "C++", "SQL", "Excel", "Power BI", "HTML / CSS / JavaScript"] },
        { title: "Языки", tags: ["Казахский", "Русский", "Английский", "Турецкий", "Французский (учу)"] }
      ],
      note: "Говорю на четырёх языках, поэтому легко работаю с разными людьми и командами."
    },
    activities: {
      title: "Опыт",
      items: [
        { title: "Онлайн-образовательный центр", meta: "Сейчас", text: "Вместе с выпускницей Гарвардского университета развиваю онлайн-центр подготовки к поступлению в НИШ в 6–7 класс. У нас уже учатся около 300 учеников.", link: "https://www.instagram.com/dana.education_kz/", linkText: "Instagram" },
        { title: "Практика в BI Group", meta: "Август 2026 · Алматы", text: "Моя вторая практика в BI Group." },
        { title: "Практика в BI Group", meta: "Февраль 2026 · Алматы", text: "Моя первая практика в BI Group." },
        { title: "IQ Club", meta: "Менеджер по организационным и внутренним вопросам", text: "Работала над этим организационным проектом вместе с выпускницей Гарвардского университета.", link: "https://www.instagram.com/iqclub.kz/", linkText: "Instagram" },
        { title: "Волонтёр-куратор, IQanat", meta: "Волонтёрство", text: "Готовила детей из сёл к поступлению в IQanat High School of Burabay и работала на третьем, финальном этапе тестирования. Когда-то я сама прошла этот путь — теперь помогаю другим." }
      ],
      hobbiesTitle: "Вне учёбы и работы",
      hobbies: [
        { icon: "🏊", title: "Плавание", text: "Одно из моих хобби." },
        { icon: "🎬", title: "Кино", text: "Люблю смотреть фильмы в свободное время." }
      ]
    },
    projects: {
      title: "Проекты",
      items: [
        { icon: "✨", title: "Свой бизнес: онлайн-приглашения и ИИ-видео", text: "Сайты-приглашения на любой повод и видео, созданные с помощью ИИ." },
        { icon: "🌍", title: "Этот сайт", text: "Три языка, сделан с ИИ, протестирован на реальных пользователях." }
      ]
    },
    plans: {
      title: "Планы на будущее",
      items: [
        "Окончить КБТУ.",
        "Сдать IELTS.",
        "Поступить в магистратуру за рубежом.",
        "Развивать собственный бизнес."
      ]
    },
    contact: {
      title: "Контакты",
      text: "Проще всего написать мне на почту. Заполните форму и выберите, как отправить готовое письмо: через почтовое приложение или Gmail. На сайте ничего не сохраняется."
    },
    form: {
      name: "Ваше имя",
      email: "Ваш email",
      message: "Сообщение",
      submit: "Подготовить письмо",
      errName: "Пожалуйста, введите имя.",
      errEmail: "Пожалуйста, введите корректный email.",
      errMessage: "Пожалуйста, напишите сообщение (не короче 10 символов).",
      ok: "Письмо готово. Выберите, как его отправить, или напишите на адрес выше.",
      openMail: "Открыть в почтовом приложении",
      openGmail: "Открыть в Gmail",
      subject: "Сообщение с вашего сайта"
    },
    privacy: {
      title: "Конфиденциальность",
      text: "Сам сайт не устанавливает cookies и не использует аналитику и отслеживание; бесплатный хостинг может ставить технический cookie для защиты от ботов. В браузере сохраняется только выбранный язык. Форма обратной связи ничего не отправляет и не хранит: она только готовит письмо, которое вы сами отправляете из почтового приложения или Gmail. Я не публикую здесь номер телефона, адрес, оценки и документы."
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
      skills: "Дағдылар",
      activities: "Тәжірибе",
      projects: "Жобалар",
      plans: "Жоспарлар",
      contact: "Байланыс"
    },
    intro: {
      eyebrow: "ҚБТУ студенті · Алматы",
      title: "Сәлем! Мен Банумын.",
      text: "Код жазамын, өз жобаларымды іске қосамын және балаларға мықты мектептерге түсуге көмектесемін.",
      sub: "ҚБТУ, «Ақпараттық жүйелер» мамандығының 3-курс студенті.",
      stats: [
        { num: "300", label: "онлайн-орталықтағы оқушы" },
        { num: "2", label: "BI Group-тағы тәжірибе" },
        { num: "2", label: "грант" },
        { num: "4", label: "тіл" }
      ],
      cta1: "Жобаларым",
      cta2: "Маған жазу"
    },
    education: {
      title: "Білімі",
      items: [
        { title: "Қазақстан-Британ техникалық университеті (ҚБТУ)", meta: "2024 — қазір · 3-курс", text: "«Ақпараттық жүйелер», Ақпараттық технологиялар және инженерия мектебі. Мемлекеттік грантпен оқимын, сондай-ақ әкімдік грантын алдым." },
        { title: "IQanat High School of Burabay", meta: "2024 жылы бітірдім", text: "Дарынды балаларға арналған мектеп. Бейіндік пәндер: информатика және математика." }
      ]
    },
    subjects: {
      title: "Оқыған пәндерім",
      note: "Мені әзірлеуші еткен курстар.",
      items: [
        { icon: "💻", title: "Бағдарламалау негіздері I–II", text: "Алғашқы кодымды осында жаздым және бағдарламалау — менің ісім екенін түсіндім." },
        { icon: "🧩", title: "Алгоритмдер және деректер құрылымдары", text: "Бағдарламашы сияқты ойлауды үйрендім: дұрыс құрылымды таңдап, жылдам шешімдер жазуды." },
        { icon: "⚙️", title: "Компьютерлік жүйелер архитектурасы", text: "Компьютердің ішінде қалай жұмыс істейтінін түсіндім: процессор, жад, енгізу және шығару." },
        { icon: "🌐", title: "Web Development", text: "Сайттарды нөлден жасауды үйрендім және өз веб-жобаларымды бастадым: тапсырыс берушілерге шақыру сайттары және осы сайт." }
      ]
    },
    skills: {
      title: "Дағдылар мен тілдер",
      items: [
        { title: "Код және деректер", tags: ["Python", "C++", "SQL", "Excel", "Power BI", "HTML / CSS / JavaScript"] },
        { title: "Тілдер", tags: ["Қазақ", "Орыс", "Ағылшын", "Түрік", "Француз (үйреніп жүрмін)"] }
      ],
      note: "Төрт тілде сөйлеймін, сондықтан әртүрлі адамдармен және командалармен оңай жұмыс істеймін."
    },
    activities: {
      title: "Тәжірибе",
      items: [
        { title: "Онлайн білім беру орталығы", meta: "Қазір", text: "Гарвард университетінің түлегімен бірге оқушыларды 6–7-сыныпқа НЗМ-ге түсуге дайындайтын онлайн-орталықты дамытып жатырмын. Бізде қазір 300-ге жуық оқушы оқиды.", link: "https://www.instagram.com/dana.education_kz/", linkText: "Instagram" },
        { title: "BI Group-тағы тәжірибе", meta: "2026 жылғы тамыз · Алматы", text: "BI Group-тағы екінші тәжірибем." },
        { title: "BI Group-тағы тәжірибе", meta: "2026 жылғы ақпан · Алматы", text: "BI Group-тағы алғашқы тәжірибем." },
        { title: "IQ Club", meta: "Ұйымдастыру және ішкі істер жөніндегі менеджер", text: "Бұл ұйымдастыру жобасында Гарвард университетінің түлегімен бірге жұмыс істедім.", link: "https://www.instagram.com/iqclub.kz/", linkText: "Instagram" },
        { title: "Волонтер-куратор, IQanat", meta: "Волонтерлік", text: "Ауыл балаларын IQanat High School of Burabay мектебіне түсуге дайындадым және тестілеудің үшінші, финалдық кезеңінде жұмыс істедім. Кезінде бұл жолдан өзім де өттім — енді басқаларға көмектесемін." }
      ],
      hobbiesTitle: "Оқу мен жұмыстан тыс",
      hobbies: [
        { icon: "🏊", title: "Жүзу", text: "Хоббиімнің бірі." },
        { icon: "🎬", title: "Кино", text: "Бос уақытымда фильм көргенді жақсы көремін." }
      ]
    },
    projects: {
      title: "Жобалар",
      items: [
        { icon: "✨", title: "Өз бизнесім: онлайн шақыртулар мен ЖИ-бейнелер", text: "Кез келген жағдайға арналған шақыру сайттары және ЖИ көмегімен жасалған бейнелер." },
        { icon: "🌍", title: "Осы сайт", text: "Үш тілде, ЖИ көмегімен жасалған, нақты пайдаланушылар тексерген." }
      ]
    },
    plans: {
      title: "Болашақ жоспарлар",
      items: [
        "ҚБТУ-ды бітіру.",
        "IELTS емтиханын тапсыру.",
        "Шетелде магистратураға түсу.",
        "Өз бизнесімді дамыту."
      ]
    },
    contact: {
      title: "Байланыс",
      text: "Маған электрондық пошта арқылы жазған ыңғайлы. Форманы толтырып, дайын хатты қалай жіберуді таңдаңыз: пошта қолданбасы арқылы немесе Gmail-де. Сайтта ешқандай дерек сақталмайды."
    },
    form: {
      name: "Атыңыз",
      email: "Email-іңіз",
      message: "Хабарлама",
      submit: "Хатты дайындау",
      errName: "Атыңызды енгізіңіз.",
      errEmail: "Дұрыс email мекенжайын енгізіңіз.",
      errMessage: "Хабарлама жазыңыз (кемінде 10 таңба).",
      ok: "Хат дайын. Қалай жіберуді таңдаңыз немесе жоғарыдағы мекенжайға жазыңыз.",
      openMail: "Пошта қолданбасында ашу",
      openGmail: "Gmail-де ашу",
      subject: "Сайтыңыздан хабарлама"
    },
    privacy: {
      title: "Құпиялылық",
      text: "Сайттың өзі cookie файлдарын орнатпайды, аналитика мен бақылауды қолданбайды; тегін хостинг боттардан қорғау үшін техникалық cookie орнатуы мүмкін. Браузерде тек таңдалған тіл сақталады. Байланыс формасы деректерді жібермейді және сақтамайды: ол тек хатты дайындайды, ал оны сіз пошта қолданбасынан немесе Gmail-ден өзіңіз жібересіз. Мұнда телефон нөмірімді, мекенжайымды, бағаларымды және құжаттарымды жарияламаймын."
    },
    footer: {
      text: "© 2026 Бану Баймахан. ҚБТУ «Бағдарламалық инженерия» курсына арналған, TSIS #01.",
      top: "Жоғарыға"
    }
  }
};

/* Contact email shown on the site. */
window.SITE_CONTACT_EMAIL = "banubajmahan35@gmail.com";
