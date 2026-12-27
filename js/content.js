// All words of the résumé. Change a contact or the salary here once, for all three languages.

// Monthly salary before tax, one for each language version.
export const SALARY = { en: '$3,000', zh: '20,000 元', ru: '247 000 руб.' };

// A row with an empty value is not shown on the page. "only" limits a row to some languages.
export const CONTACTS = [
  { name: { en: 'WeChat', zh: '微信', ru: 'WeChat' }, value: 'wxid_5koi9rr009jn22' },
  { name: { en: 'Phone in China', zh: '中国手机', ru: 'Телефон в Китае' }, value: '+86 132 6632 5326', href: 'tel:+8613266325326' },
  { name: 'WhatsApp', value: '+7 989 700-48-20', href: 'https://wa.me/79897004820', only: ['en', 'ru'] },
  { name: 'Gmail', value: 'ahilespelid@gmail.com', href: 'mailto:ahilespelid@gmail.com', only: ['en', 'ru'] },
  { name: { en: 'Email', zh: '邮箱', ru: 'Почта' }, value: 'ahilespelid@ya.ru', href: 'mailto:ahilespelid@ya.ru' },
  { name: 'Telegram', value: '@ahilespelid', href: 'https://t.me/ahilespelid' },
  { name: 'GitHub', value: 'github.com/ahilespelid', href: 'https://github.com/ahilespelid' },
];

// WeChat QR code: the path to the picture. While it is empty, the block is not shown.
export const WECHAT_QR = 'img/wechat-qr.png';

// The little dancing Buddha. Set to false to remove him from the site.
export const BUDDHA = true;

const URLS = {
  chat: 'https://github.com/ahilespelid/litewms_chat',
  messenger: 'https://github.com/ahilespelid/messenger',
  watch: 'https://github.com/ahilespelid/windows_sitewatch',
  combat: 'https://github.com/abieahma/market_combat_mobile',
  ai: 'https://github.com/ahilespelid/go_ai_instaviewer',
  monitor: 'https://github.com/ahilespelid/ubuntu',
};

const GROUPS = {
  server: 'PHP 8, Laravel, Symfony, Yii2, CodeIgniter, Python, FastAPI, Django, Go, Node.js, Express',
  ui: 'TypeScript, React, Next.js, Vue 3, Pinia, Livewire, Alpine.js, Inertia.js, Tailwind CSS, Three.js',
  apps: 'React Native, Expo, Electron, C#, .NET, Avalonia, Kotlin',
  data: 'MySQL, Percona, MariaDB, PostgreSQL, Redis, Elasticsearch, SQLAlchemy, Drizzle',
  infra: 'Docker, GitHub Actions, GitLab CI, Nginx, Caddy, FrankenPHP, Laravel Octane, Linux, Bash',
  tests: 'PHPUnit, Pest, pytest, Jest, Codeception, xUnit, Playwright',
};

export const T = {
  // ------------------------------------------------------------------ English
  en: {
    meta: { title: 'Alexey Morgun, Lead Full-Stack Engineer and Security Architect', desc: 'Résumé of Alexey Morgun, Lead Full-Stack Engineer and Security Architect in Foshan, China.' },
    brand: 'Alexey Morgun', navLabel: 'Pages', next: 'Next page',
    nav: { home: 'Home', projects: 'Projects', stack: 'Stack', experience: 'Experience', contact: 'Contact' },
    name: ['Alexey', 'Morgun'],
    role: 'Lead Full-Stack Engineer and Security Architect',
    lead: 'I design, write and launch whole systems, from the database to the app in an employee’s hands. In web development since 2008.',
    toProjects: 'See projects', toContact: 'Get in touch', pdf: 'Save as PDF',
    hint: 'Each star on the flag is one of my repositories. There are 121. Point at a star.',
    hintTouch: 'Each star on the flag is one of my repositories. There are 121. Tap a star.',
    facts: [['City', 'Foshan, China'], ['Monthly salary, before tax', SALARY.en], ['Status', 'Open to job offers'], ['In the profession', 'since 2008']],
    does: {
      title: 'A five-year plan in four sprints',
      items: [
        ['Back end', 'Laravel, FastAPI, Symfony, Yii2, 1C-Bitrix. REST APIs, queues, WebSocket, heavy calculations and official reports.'],
        ['Interfaces and apps', 'React, Vue, Next.js, React Native, Electron and C#. The website, the phone, the warehouse scanner and the Windows app come from one pair of hands.'],
        ['Infrastructure', 'Docker, CI/CD, Nginx and Caddy. Server monitoring that restarts a failed service by itself and reports the cause.'],
        ['Information security', 'Roles and access rights, JWT and OAuth, encryption of stored secrets, server and SSH hardening.'],
      ],
    },
    projects: {
      title: 'Projects', lead: 'A government portal, a warehouse system, messengers, mobile and desktop apps. Private projects are shown without names.',
      filterLabel: 'Show projects', filters: { all: 'All', web: 'Web', mobile: 'Mobile', desktop: 'Desktop', security: 'Security', ai: 'AI' },
      open: 'Open on GitHub',
      more: 'These are 11 of 121 repositories. 48 of them are private, so I show that code only in person.',
      items: [
        { big: true, name: 'Teptar', kind: 'Closed government portal, 2022', tags: ['web', 'security'], tech: ['PHP 8', 'MySQL', 'own framework core', 'role-based access'], what: 'Rates the work of local authorities under Russian Presidential Decree No. 607. It calculates dozens of indicators for three levels of government and builds official reports. I wrote the core, access control and security layer by hand, without ready-made frameworks. The portal passed its pilot launch in the Chechen Republic and a security review.' },
        { name: 'LiteWMS', kind: 'Warehouse system for marketplace sellers', tags: ['web', 'mobile', 'desktop'], tech: ['Laravel', 'Vue', 'FastAPI', 'PostgreSQL', 'React Native', 'Electron'], what: 'Stock, orders, finance and CRM with Wildberries and Ozon integrations. It has a web version, an app for warehouse scanners and a Windows app. 300 database migrations and more than 500 test files.' },
        { name: 'Trade with China', kind: 'Private SaaS platform', tags: ['web'], tech: ['Next.js', 'TypeScript', 'Three.js', 'Drizzle', 'PostgreSQL'], what: 'Runs a supply deal from China stage by stage: partners, documents, stock, finance and an online shop. Goods are shown in a 3D showroom in the browser. Many companies work in one system, each with its own data.' },
        { name: 'LiteWMS Chat', kind: 'Messaging service for any website', tags: ['web', 'security'], tech: ['Laravel 13', 'Reverb', 'Redis', 'JWT', 'Swagger'], url: URLS.chat, what: 'Connects with one line of code and serves many sites at once. It never sees user passwords: the site signs a short-lived token. Voice messages, files, groups and push notifications.' },
        { name: 'Messenger', kind: 'Customer support without third-party services', tags: ['web'], tech: ['Laravel Octane', 'FrankenPHP', 'WebSocket', 'Percona', 'Docker'], url: URLS.messenger, what: 'A client opens a personal link and writes, with no sign-up. The operator answers from one panel. Everything runs on your own server.' },
        { name: 'SiteWatch', kind: 'Website guard for Windows and macOS', tags: ['desktop', 'security'], tech: ['C#', '.NET', 'GSM modem', 'DPAPI', 'GitHub Actions'], url: URLS.watch, what: 'Checks websites every 30 seconds. If one goes down, it emails, sends an SMS and calls through a GSM modem, even when the computer has no internet.' },
        { name: 'Market Combat', kind: 'Multiplayer mobile game', tags: ['mobile'], tech: ['React Native', 'Expo', 'TypeScript', 'Laravel', 'Filament'], url: URLS.combat, what: 'A set of duels between marketplace characters, with one account and one in-game currency. The server, admin panel and web version are a separate Laravel project.' },
        { name: 'AI video agent', kind: 'Makes a promo clip from a link', tags: ['ai', 'desktop'], tech: ['Go', 'Wails', 'MiniMax', 'Gemini', 'FFmpeg'], url: URLS.ai, what: 'Watches a video, writes a script, voices it and assembles a clip with an avatar. The core is written with the Go standard library only.' },
        { name: 'Credit history bot', kind: 'Private Telegram bot', tags: ['ai', 'web'], tech: ['Laravel', 'Horizon', 'Gemini', 'PhpWord'], what: 'Accepts a credit report file, reads it with AI and returns finished documents. An admin panel and task queues run behind it.' },
        { name: 'Server guard', kind: 'Monitoring for Linux servers', tags: ['security'], tech: ['Bash', 'systemd', 'cron', 'Telegram'], url: URLS.monitor, what: 'Reports load, open ports, failed services and SSH break-in attempts. It checks that a service really answers, not just that it is running, and restarts it if not.' },
        { name: 'Bitrix portals', kind: 'Private corporate portals and shops', tags: ['web'], tech: ['1C-Bitrix', 'Bitrix24', 'MySQL', 'Elasticsearch', 'payment APIs'], what: 'Corporate portals, catalogues and online shops. Custom delivery and payment modules, CRM integration, product search on Elasticsearch.' },
      ],
    },
    stack: {
      title: 'Stack', lead: 'Each star is a repository. PHP is the core, and eight more directions are built around it.', other: 'Other',
      fwTitle: 'What I build with', fwNote: 'Number of repositories where the technology is used. Forks and third-party code are not counted.',
      yearsTitle: 'New repositories by year', yearsNote: '120 repositories since 2022. One more, Teptar, was opened in 2019.',
      groupsTitle: 'Tools by task',
      groups: [['Server', GROUPS.server], ['Interfaces', GROUPS.ui], ['Mobile and desktop', GROUPS.apps], ['Commerce and CMS', '1C-Bitrix, Bitrix24, WordPress, OpenCart, MODX, Wildberries and Ozon APIs'], ['Data', GROUPS.data], ['Infrastructure', GROUPS.infra], ['Security', 'Role-based access, JWT, OAuth 2.0, bcrypt, Argon2, DPAPI, TLS, SSH hardening, login attempt analysis'], ['AI', 'Gemini, MiniMax, Whisper speech recognition, document parsing'], ['Quality', GROUPS.tests]],
    },
    exp: {
      title: 'Experience', lead: 'The stars climb by year: from the first repository to today.',
      workTitle: 'Work',
      items: [
        { when: 'Since 2017', role: 'Lead Full-Stack Engineer, Information Security Specialist', where: 'Large Russian IT companies, off-staff. Names are under NDA', did: ['Build LiteWMS, a warehouse system for marketplace sellers: web, scanner and Windows apps.', 'Built Teptar, a closed government portal, from its core to its security layer.', 'Ran corporate portals and shops on 1C-Bitrix, with payment, CRM and delivery integrations.', 'Responsible for access control, server protection and monitoring.'] },
        { when: '2014–2017', role: 'Senior Web Developer', where: 'reklamakrasnodar.ru, media, Krasnodar', did: ['Developed the client and server side of a media platform.', 'Led a team of 3 to 4 developers: code review, planning, documentation.'] },
        { when: '2009–2013', role: 'Web Developer, TRIZ Engineer', where: 'triz-ri.com, IT consulting, Rostov-on-Don', did: ['Built full-cycle web applications on PHP and MySQL.', 'Administered servers and turned business tasks into algorithms with TRIZ, the theory of inventive problem solving.'] },
        { when: '2008', role: 'Founder', where: 'pinokia.com, Rostov-on-Don', did: ['Launched a media portal for Nokia smartphone owners from scratch and gathered its team.'] },
      ],
      eduTitle: 'Education',
      edu: [['Don State Technical University', 'Information Systems and Technologies, 2015'], ['Southern Federal University', 'Faculty of History, 2013'], ['TRIZ in Programming', 'TRIZ-CHANCE course, 2013'], ['Big Tech Night', 'T-Bank conference, 2025']],
      langTitle: 'Languages',
      langs: [['Russian', 'Native'], ['English', 'A2, technical'], ['Chinese', 'Learning, living in Foshan']],
    },
    contact: {
      title: 'Get in touch', lead: 'Open to a full-time position in Foshan, Guangzhou and Shenzhen, or remotely.',
      city: 'City', cityValue: 'Foshan, China', pay: 'Salary', payNote: 'a month, before tax', copy: 'Copy', copied: 'Copied', copyFail: 'Select and copy', scan: 'Scan in WeChat to add me', hello: 'Ha-ha, welcome!',
    },
    foot: 'Lead Full-Stack Engineer and Security Architect',
    tip: { closed: 'Private repository', open: 'Public repository', other: 'Private project. I show this code only in person.' },
  },

  // ------------------------------------------------------------------ Chinese
  zh: {
    meta: { title: '阿列克谢·莫尔贡，首席全栈工程师、安全架构师', desc: '阿列克谢·莫尔贡（Alexey Morgun）的个人简历：首席全栈工程师、安全架构师，现居中国佛山。' },
    brand: '阿列克谢·莫尔贡', navLabel: '页面', next: '下一页',
    nav: { home: '首页', projects: '项目', stack: '技术', experience: '经历', contact: '联系' },
    name: ['阿列克谢', '莫尔贡'],
    role: '首席全栈工程师、安全架构师',
    lead: '从数据库到员工手中的应用，我独立完成整套系统的设计、开发和上线。2008 年起从事 Web 开发。',
    toProjects: '查看项目', toContact: '联系我', pdf: '保存为 PDF',
    hint: '旗帜上的每颗星都是我的一个代码仓库，共 121 个。把鼠标移到星星上看看。',
    hintTouch: '旗帜上的每颗星都是我的一个代码仓库，共 121 个。点一下星星看看。',
    facts: [['所在城市', '中国佛山'], ['期望月薪（税前）', SALARY.zh], ['求职状态', '欢迎工作邀约'], ['从业时间', '2008 年至今']],
    does: {
      title: '五年计划，四个冲刺完成',
      items: [
        ['后端开发', 'Laravel、FastAPI、Symfony、Yii2、1C-Bitrix。REST API、消息队列、WebSocket、复杂计算和正式报表。'],
        ['界面与应用', 'React、Vue、Next.js、React Native、Electron 和 C#。网站、手机、仓库扫码终端和 Windows 应用，由一个人全部完成。'],
        ['基础设施', 'Docker、CI/CD、Nginx、Caddy。服务器监控可自动重启故障服务，并报告原因。'],
        ['信息安全', '角色与权限控制、JWT 和 OAuth、敏感数据加密存储、服务器与 SSH 加固。'],
      ],
    },
    projects: {
      title: '项目', lead: '政务平台、仓储系统、即时通讯、移动端和桌面应用。非公开项目不显示名称。',
      filterLabel: '筛选项目', filters: { all: '全部', web: '网站', mobile: '移动端', desktop: '桌面端', security: '安全', ai: '人工智能' },
      open: '在 GitHub 上查看',
      more: '以上是 121 个仓库中的 11 个项目。其中 48 个仓库为私有，代码只在面谈时展示。',
      items: [
        { big: true, name: 'Teptar', kind: '非公开政务平台，2022 年', tags: ['web', 'security'], tech: ['PHP 8', 'MySQL', '自研框架核心', '角色权限'], what: '依据俄罗斯第 607 号总统令，评估地方政府的工作成效。平台为三级政府计算数十项指标，并生成正式报告。框架核心、权限控制和安全层全部由我手写，没有使用现成框架。平台已在车臣共和国完成试点上线，并通过安全审查。' },
        { name: 'LiteWMS', kind: '面向电商卖家的仓储系统', tags: ['web', 'mobile', 'desktop'], tech: ['Laravel', 'Vue', 'FastAPI', 'PostgreSQL', 'React Native', 'Electron'], what: '管理库存、订单、财务和客户，并对接俄罗斯电商平台 Wildberries 和 Ozon。包括网页版、仓库扫码终端应用和 Windows 应用。300 个数据库迁移，500 多个测试文件。' },
        { name: '对华贸易平台', kind: '非公开 SaaS 平台', tags: ['web'], tech: ['Next.js', 'TypeScript', 'Three.js', 'Drizzle', 'PostgreSQL'], what: '分阶段管理从中国采购的每一笔交易：合作伙伴、单据、库存、财务和网上商城。商品可在浏览器的 3D 展厅中查看。多家公司共用一套系统，数据相互独立。' },
        { name: 'LiteWMS Chat', kind: '适用于任何网站的消息服务', tags: ['web', 'security'], tech: ['Laravel 13', 'Reverb', 'Redis', 'JWT', 'Swagger'], url: URLS.chat, what: '一行代码即可接入，可同时服务多个网站。服务不接触用户密码，由网站签发短期令牌。支持语音、文件、群聊和推送通知。' },
        { name: 'Messenger', kind: '不依赖第三方的客服系统', tags: ['web'], tech: ['Laravel Octane', 'FrankenPHP', 'WebSocket', 'Percona', 'Docker'], url: URLS.messenger, what: '客户打开专属链接即可留言，无需注册。客服在同一个面板中回复。所有数据都在自己的服务器上。' },
        { name: 'SiteWatch', kind: 'Windows 和 macOS 网站监控', tags: ['desktop', 'security'], tech: ['C#', '.NET', 'GSM 模块', 'DPAPI', 'GitHub Actions'], url: URLS.watch, what: '每 30 秒检查一次网站。网站出现故障时发送邮件，并通过 GSM 模块发短信、打电话，电脑断网时也能通知。' },
        { name: 'Market Combat', kind: '多人手机游戏', tags: ['mobile'], tech: ['React Native', 'Expo', 'TypeScript', 'Laravel', 'Filament'], url: URLS.combat, what: '电商平台角色之间的对战游戏合集，共用一个账号和一种游戏货币。服务器、管理后台和网页版是独立的 Laravel 项目。' },
        { name: 'AI 视频助手', kind: '输入链接，生成宣传短片', tags: ['ai', 'desktop'], tech: ['Go', 'Wails', 'MiniMax', 'Gemini', 'FFmpeg'], url: URLS.ai, what: '自动观看视频、撰写脚本、配音，并合成带虚拟形象的短片。核心部分只使用 Go 标准库。' },
        { name: '信用报告机器人', kind: '非公开 Telegram 机器人', tags: ['ai', 'web'], tech: ['Laravel', 'Horizon', 'Gemini', 'PhpWord'], what: '接收信用报告文件，由 AI 读取，并返回整理好的文档。后台配有管理面板和任务队列。' },
        { name: '服务器卫士', kind: 'Linux 服务器监控', tags: ['security'], tech: ['Bash', 'systemd', 'cron', 'Telegram'], url: URLS.monitor, what: '报告负载、开放端口、故障服务和 SSH 入侵尝试。不仅看服务是否在运行，还检查它是否真正响应，无响应时自动重启。' },
        { name: 'Bitrix 企业门户', kind: '非公开企业门户和商城', tags: ['web'], tech: ['1C-Bitrix', 'Bitrix24', 'MySQL', 'Elasticsearch', '支付接口'], what: '企业门户、产品目录和网上商城。定制配送和支付模块，对接 CRM，使用 Elasticsearch 搜索商品。' },
      ],
    },
    stack: {
      title: '技术', lead: '每颗星是一个仓库。以 PHP 为核心，向外扩展出八个方向。', other: '其他',
      fwTitle: '我用什么开发', fwNote: '使用该技术的仓库数量。不包括复刻仓库和第三方代码。',
      yearsTitle: '每年新建的仓库', yearsNote: '2022 年以来共 120 个仓库。另有一个仓库 Teptar 建于 2019 年。',
      groupsTitle: '按用途分类的工具',
      groups: [['服务端', GROUPS.server], ['界面', GROUPS.ui], ['移动端和桌面端', GROUPS.apps], ['电商和内容管理', '1C-Bitrix, Bitrix24, WordPress, OpenCart, MODX, Wildberries 和 Ozon 接口'], ['数据', GROUPS.data], ['基础设施', GROUPS.infra], ['安全', '角色权限控制, JWT, OAuth 2.0, bcrypt, Argon2, DPAPI, TLS, SSH 加固, 登录尝试分析'], ['人工智能', 'Gemini, MiniMax, Whisper 语音识别, 文档解析'], ['质量', GROUPS.tests]],
    },
    exp: {
      title: '经历', lead: '星星按年份盘旋上升：从第一个仓库到今天。',
      workTitle: '工作经历',
      items: [
        { when: '2017 年至今', role: '首席全栈工程师、信息安全专家', where: '俄罗斯大型 IT 公司，非在编合作。公司名称受保密协议限制', did: ['开发面向电商卖家的仓储系统 LiteWMS，包括网页版、扫码终端和 Windows 应用。', '开发非公开政务平台 Teptar，从框架核心到安全层。', '负责基于 1C-Bitrix 的企业门户和商城，对接支付、CRM 和配送服务。', '负责权限控制、服务器防护和监控。'] },
        { when: '2014–2017 年', role: '高级 Web 开发工程师', where: 'reklamakrasnodar.ru，媒体，克拉斯诺达尔', did: ['开发媒体平台的前端和后端。', '带领 3 至 4 人的开发团队：代码审查、计划、文档。'] },
        { when: '2009–2013 年', role: 'Web 开发工程师、TRIZ 工程师', where: 'triz-ri.com，IT 咨询，顿河畔罗斯托夫', did: ['使用 PHP 和 MySQL 开发完整的 Web 应用。', '管理服务器，并用 TRIZ（发明问题解决理论）将业务任务转化为算法。'] },
        { when: '2008 年', role: '创始人', where: 'pinokia.com，顿河畔罗斯托夫', did: ['从零创建面向诺基亚智能手机用户的媒体网站，并组建团队。'] },
      ],
      eduTitle: '教育背景',
      edu: [['顿河国立技术大学', '信息系统与技术，2015 年'], ['南联邦大学', '历史系，2013 年'], ['TRIZ 在编程中的应用', 'TRIZ-CHANCE 课程，2013 年'], ['Big Tech Night', 'T-Bank 技术大会，2025 年']],
      langTitle: '语言',
      langs: [['俄语', '母语'], ['英语', 'A2，可阅读技术文档'], ['中文', '学习中，现居佛山']],
    },
    contact: {
      title: '联系我', lead: '期待在佛山、广州、深圳全职工作，也可远程工作。',
      city: '城市', cityValue: '中国佛山', pay: '期望薪资', payNote: '每月，税前', copy: '复制', copied: '已复制', copyFail: '请手动复制', scan: '微信扫一扫，加我为好友', hello: '哈哈，欢迎！',
    },
    foot: '首席全栈工程师、安全架构师',
    tip: { closed: '私有仓库', open: '公开仓库', other: '私有项目，代码仅当面展示。' },
  },

  // ------------------------------------------------------------------ Russian
  ru: {
    meta: { title: 'Моргун Алексей Михайлович, ведущий full-stack инженер', desc: 'Резюме: Моргун Алексей Михайлович, ведущий full-stack инженер и архитектор безопасности, Фошань, Китай.' },
    brand: 'Алексей Моргун', navLabel: 'Страницы', next: 'Дальше',
    nav: { home: 'Главная', projects: 'Проекты', stack: 'Технологии', experience: 'Опыт', contact: 'Контакты' },
    name: ['Моргун', 'Алексей', 'Михайлович'],
    role: 'Ведущий full-stack инженер и архитектор безопасности',
    lead: 'Проектирую, пишу и запускаю системы целиком: от базы данных до приложения в руках сотрудника. В веб-разработке с 2008 года.',
    toProjects: 'Смотреть проекты', toContact: 'Связаться', pdf: 'Сохранить в PDF',
    hint: 'Каждая звезда на флаге — мой репозиторий. Их 121. Наведите на любую.',
    hintTouch: 'Каждая звезда на флаге — мой репозиторий. Их 121. Нажмите на любую.',
    facts: [['Город', 'Фошань, Китай'], ['Зарплата в месяц, до налогов', SALARY.ru], ['Статус', 'Готов к предложениям о работе'], ['В профессии', 'с 2008 года']],
    does: {
      title: 'Пятилетка за четыре спринта',
      items: [
        ['Серверная часть', 'Laravel, FastAPI, Symfony, Yii2, 1С-Битрикс. REST API, очереди, WebSocket, тяжёлые расчёты и официальные отчёты.'],
        ['Интерфейсы и приложения', 'React, Vue, Next.js, React Native, Electron и C#. Сайт, телефон, складской терминал и программа для Windows из одних рук.'],
        ['Инфраструктура', 'Docker, CI/CD, Nginx и Caddy. Мониторинг серверов, который сам поднимает упавший сервис и сообщает причину.'],
        ['Информационная безопасность', 'Роли и права доступа, JWT и OAuth, шифрование секретов, защита серверов и SSH.'],
      ],
    },
    projects: {
      title: 'Проекты', lead: 'Государственный портал, складская система, мессенджеры, мобильные и настольные приложения. Закрытые проекты показаны без названий.',
      filterLabel: 'Показать проекты', filters: { all: 'Все', web: 'Веб', mobile: 'Мобильные', desktop: 'Настольные', security: 'Безопасность', ai: 'ИИ' },
      open: 'Открыть на GitHub',
      more: 'Здесь 11 проектов из 121 репозитория. 48 репозиториев закрыты, их код показываю только на встрече.',
      items: [
        { big: true, name: 'Teptar', kind: 'Закрытый государственный портал, 2022', tags: ['web', 'security'], tech: ['PHP 8', 'MySQL', 'собственное ядро', 'ролевой доступ'], what: 'Оценивает работу органов местного самоуправления по Указу Президента РФ № 607. Считает десятки показателей для трёх уровней власти и готовит официальные отчёты. Ядро, права доступа и защиту я написал вручную, без готовых фреймворков. Портал прошёл пилотный запуск в Чеченской Республике и проверку безопасности.' },
        { name: 'LiteWMS', kind: 'Складская система для продавцов на маркетплейсах', tags: ['web', 'mobile', 'desktop'], tech: ['Laravel', 'Vue', 'FastAPI', 'PostgreSQL', 'React Native', 'Electron'], what: 'Остатки, заявки, финансы и CRM с интеграцией Wildberries и Ozon. Есть веб-версия, приложение для складских терминалов и программа для Windows. 300 миграций базы и больше 500 файлов с тестами.' },
        { name: 'Торговля с Китаем', kind: 'Закрытая SaaS-платформа', tags: ['web'], tech: ['Next.js', 'TypeScript', 'Three.js', 'Drizzle', 'PostgreSQL'], what: 'Ведёт поставку из Китая по этапам: партнёры, документы, склад, финансы и магазин. Товары показаны в 3D-шоуруме прямо в браузере. Много компаний работают в одной системе, у каждой свои данные.' },
        { name: 'LiteWMS Chat', kind: 'Чат, который встраивается в любой сайт', tags: ['web', 'security'], tech: ['Laravel 13', 'Reverb', 'Redis', 'JWT', 'Swagger'], url: URLS.chat, what: 'Подключается одной строкой кода и обслуживает много сайтов сразу. Не видит паролей пользователей: сайт подписывает короткоживущий токен. Голосовые, файлы, группы и push-уведомления.' },
        { name: 'Messenger', kind: 'Поддержка клиентов без сторонних сервисов', tags: ['web'], tech: ['Laravel Octane', 'FrankenPHP', 'WebSocket', 'Percona', 'Docker'], url: URLS.messenger, what: 'Клиент открывает личную ссылку и пишет без регистрации. Оператор отвечает из одной панели. Всё работает на своём сервере.' },
        { name: 'SiteWatch', kind: 'Сторож сайтов для Windows и macOS', tags: ['desktop', 'security'], tech: ['C#', '.NET', 'GSM-модем', 'DPAPI', 'GitHub Actions'], url: URLS.watch, what: 'Проверяет сайты каждые 30 секунд. Если сайт упал, присылает письмо, SMS и звонит через GSM-модем, даже когда у компьютера нет интернета.' },
        { name: 'Market Combat', kind: 'Сетевая мобильная игра', tags: ['mobile'], tech: ['React Native', 'Expo', 'TypeScript', 'Laravel', 'Filament'], url: URLS.combat, what: 'Набор дуэлей между персонажами маркетплейсов с одним аккаунтом и общей игровой валютой. Сервер, админка и веб-версия вынесены в отдельный проект на Laravel.' },
        { name: 'ИИ-видеоагент', kind: 'Делает рекламный ролик по ссылке', tags: ['ai', 'desktop'], tech: ['Go', 'Wails', 'MiniMax', 'Gemini', 'FFmpeg'], url: URLS.ai, what: 'Смотрит видео, пишет сценарий, озвучивает его и собирает ролик с аватаром. Ядро написано только на стандартной библиотеке Go.' },
        { name: 'Бот кредитных историй', kind: 'Закрытый Telegram-бот', tags: ['ai', 'web'], tech: ['Laravel', 'Horizon', 'Gemini', 'PhpWord'], what: 'Принимает файл кредитного отчёта, читает его с помощью ИИ и возвращает готовые документы. За ботом стоят админка и очереди задач.' },
        { name: 'Сторож серверов', kind: 'Мониторинг серверов на Linux', tags: ['security'], tech: ['Bash', 'systemd', 'cron', 'Telegram'], url: URLS.monitor, what: 'Сообщает о нагрузке, открытых портах, упавших сервисах и попытках взлома по SSH. Проверяет, что сервис действительно отвечает, а не просто запущен, и перезапускает его.' },
        { name: 'Порталы на Битрикс', kind: 'Закрытые корпоративные порталы и магазины', tags: ['web'], tech: ['1С-Битрикс', 'Битрикс24', 'MySQL', 'Elasticsearch', 'платёжные API'], what: 'Корпоративные порталы, каталоги и интернет-магазины. Свои модули доставки и оплаты, связь с CRM, поиск товаров на Elasticsearch.' },
      ],
    },
    stack: {
      title: 'Технологии', lead: 'Каждая звезда — репозиторий. PHP — ядро, вокруг него ещё восемь направлений.', other: 'Другое',
      fwTitle: 'На чём я строю', fwNote: 'В скольких репозиториях используется технология. Форки и чужой код не посчитаны.',
      yearsTitle: 'Новые репозитории по годам', yearsNote: '120 репозиториев с 2022 года. Ещё один, Teptar, открыт в 2019-м.',
      groupsTitle: 'Инструменты по задачам',
      groups: [['Сервер', GROUPS.server], ['Интерфейсы', GROUPS.ui], ['Мобильные и настольные', GROUPS.apps], ['Магазины и CMS', '1С-Битрикс, Битрикс24, WordPress, OpenCart, MODX, API Wildberries и Ozon'], ['Данные', GROUPS.data], ['Инфраструктура', GROUPS.infra], ['Безопасность', 'Ролевой доступ, JWT, OAuth 2.0, bcrypt, Argon2, DPAPI, TLS, защита SSH, разбор попыток входа'], ['ИИ', 'Gemini, MiniMax, распознавание речи Whisper, разбор документов'], ['Качество', GROUPS.tests]],
    },
    exp: {
      title: 'Опыт', lead: 'Звёзды поднимаются по годам: от первого репозитория до сегодняшнего дня.',
      workTitle: 'Работа',
      items: [
        { when: 'С 2017 года', role: 'Ведущий full-stack инженер, специалист по информационной безопасности', where: 'Крупные российские IT-компании, вне штата. Названия под NDA', did: ['Разрабатываю LiteWMS, складскую систему для продавцов на маркетплейсах: веб, терминалы и Windows.', 'Создал закрытый государственный портал Teptar, от ядра до защиты.', 'Вёл корпоративные порталы и магазины на 1С-Битрикс: оплата, CRM, доставка.', 'Отвечаю за права доступа, защиту серверов и мониторинг.'] },
        { when: '2014–2017', role: 'Senior Web Developer', where: 'reklamakrasnodar.ru, медиа, Краснодар', did: ['Разрабатывал клиентскую и серверную часть медиаплатформы.', 'Руководил командой из 3–4 разработчиков: проверка кода, планирование, документация.'] },
        { when: '2009–2013', role: 'Веб-разработчик, ТРИЗ-инженер', where: 'triz-ri.com, IT-консалтинг, Ростов-на-Дону', did: ['Создавал веб-приложения полного цикла на PHP и MySQL.', 'Администрировал серверы и превращал задачи бизнеса в алгоритмы с помощью ТРИЗ.'] },
        { when: '2008', role: 'Основатель', where: 'pinokia.com, Ростов-на-Дону', did: ['Запустил с нуля медиапортал для владельцев смартфонов Nokia и собрал его команду.'] },
      ],
      eduTitle: 'Образование',
      edu: [['ДГТУ, Ростов-на-Дону', 'Информационные системы и технологии, 2015'], ['ЮФУ, Ростов-на-Дону', 'Исторический факультет, 2013'], ['ТРИЗ в программировании', 'Курс ТРИЗ-ШАНС, 2013'], ['Big Tech Night', 'Конференция Т-Банка, 2025']],
      langTitle: 'Языки',
      langs: [['Русский', 'Родной'], ['Английский', 'A2, технический'], ['Китайский', 'Изучаю, живу в Фошане']],
    },
    contact: {
      title: 'Связаться', lead: 'Открыт к постоянной работе в Фошане, Гуанчжоу и Шэньчжэне или удалённо.',
      city: 'Город', cityValue: 'Фошань, Китай', pay: 'Зарплата', payNote: 'в месяц, до налогов', copy: 'Скопировать', copied: 'Скопировано', copyFail: 'Выделите и скопируйте', scan: 'Отсканируйте в WeChat, чтобы добавить меня', hello: 'Ха-ха, добро пожаловать!',
    },
    foot: 'Ведущий full-stack инженер и архитектор безопасности',
    tip: { closed: 'Закрытый репозиторий', open: 'Открытый репозиторий', other: 'Закрытый проект. Код показываю только лично.' },
  },
};
