/* Madar — structured content (CMS-ready).
 * Every record carries ar / en fields. Render functions read MADAR.lang.
 * No fabricated awards, certifications, partners, or numbers.
 */
window.MADAR_DATA = (function () {
  'use strict';

  /* ---------------- Impact statistics (conservative, §7) ---------------- */
  var stats = [
    { value: 135, suffix: '+',  key: 'students' },
    { value: 1,   suffix: '',   key: 'program' },
    { value: 13,  suffix: '+',  key: 'team' },
    { value: 5,   suffix: '+',   key: 'projects' },
    { value: 15,  suffix: '+',  key: 'domains' },
    { value: 0,   suffix: '∞',  key: 'future', isInfinity: true }
  ];

  /* ---------------- Technology domains (§12) ---------------- */
  var domains = [
    { icon: 'shield',  ar: 'الأمن السيبراني',        en: 'Cybersecurity' },
    { icon: 'ai',      ar: 'الذكاء الاصطناعي',        en: 'Artificial Intelligence' },
    { icon: 'data',    ar: 'تحليل البيانات',          en: 'Data Analytics' },
    { icon: 'data',    ar: 'علم البيانات',            en: 'Data Science' },
    { icon: 'code',    ar: 'الهندسة البرمجية',        en: 'Software Engineering' },
    { icon: 'web',     ar: 'تطوير الويب',             en: 'Web Development' },
    { icon: 'mobile',  ar: 'تطوير الأجهزة المحمولة',  en: 'Mobile Development' },
    { icon: 'cloud',   ar: 'الحوسبة السحابية',        en: 'Cloud Computing' },
    { icon: 'devops',  ar: 'ديف أوبس',                en: 'DevOps' },
    { icon: 'iot',     ar: 'إنترنت الأشياء',          en: 'Internet of Things' },
    { icon: 'net',     ar: 'الشبكات',                 en: 'Networking' },
    { icon: 'uiux',    ar: 'تصميم الواجهات',          en: 'UI/UX' },
    { icon: 'content', ar: 'المحتوى الرقمي',          en: 'Digital Content' },
    { icon: 'market',  ar: 'التسويق الرقمي',          en: 'Digital Marketing' },
    { icon: 'pm',      ar: 'إدارة المشاريع التقنية',  en: 'Technical Project Management' }
  ];

  /* ---------------- Technology stack (§30) ---------------- */
  var stack = [
    { ar: 'Python',        en: 'Python' },
    { ar: 'Streamlit',     en: 'Streamlit' },
    { ar: 'Wazuh',         en: 'Wazuh' },
    { ar: 'Velociraptor',  en: 'Velociraptor' },
    { ar: 'OpenSearch',    en: 'OpenSearch' },
    { ar: 'MITRE ATT&CK',  en: 'MITRE ATT&CK' },
    { ar: 'TheHive',       en: 'TheHive' },
    { ar: 'Grafana',       en: 'Grafana' },
    { ar: 'Telegram',      en: 'Telegram' },
    { ar: 'Linux',         en: 'Linux' },
    { ar: 'Windows',       en: 'Windows' },
    { ar: 'VirtualBox',    en: 'VirtualBox' },
    { ar: 'Random Forest', en: 'Random Forest' },
    { ar: 'SIEM',          en: 'SIEM' },
    { ar: 'SOAR',          en: 'SOAR' },
    { ar: 'EDR',           en: 'EDR' },
    { ar: 'UEBA',          en: 'UEBA' }
  ];

  /* ---------------- Achievements (§29, factual only) ---------------- */
  var achievements = [
    {
      metric: '135+',
      ar: { title: 'مستفيد من برنامج الاختراق الأخلاقي', desc: 'برنامج تدريبي واحد في الأمن السيبراني وصل إلى أكثر من ١٣٥ طالباً وطالبة.' },
      en: { title: 'Students benefited from the Ethical Hacking program', desc: 'A single cybersecurity training program reached more than 135 students.' }
    },
    {
      metric: '5+',
      ar: { title: 'مشاريع تقنية متقدمة', desc: 'منصات أمنية متكاملة، بيئات SOC افتراضية، ومحركات تحليل سلوكي.' },
      en: { title: 'Advanced technology projects', desc: 'Integrated security platforms, virtualized SOC environments, and behavioral analytics engines.' }
    },
    {
      metric: '13+',
      ar: { title: 'أعضاء فريق نشطون', desc: 'فريق متعدد التخصصات من المواهب التقنية السعودية.' },
      en: { title: 'Active team members', desc: 'A multidisciplinary team of Saudi technical talent.' }
    },
    {
      metric: '15+',
      ar: { title: 'مجال تقني مستكشَف', desc: 'من الأمن السيبراني إلى الذكاء الاصطناعي والبيانات والسحابة.' },
      en: { title: 'Technology domains explored', desc: 'From cybersecurity to AI, data, and cloud.' }
    },
    {
      metric: 'SIEM/XDR',
      ar: { title: 'تقنيات متكاملة', desc: 'دمج منصات مراقبة وأمن متقدمة في مشاريع عملية.' },
      en: { title: 'Integrated technologies', desc: 'Bringing advanced monitoring and security platforms into real projects.' }
    },
    {
      metric: '∞',
      ar: { title: 'إمكانيات المستقبل', desc: 'مبادرات قادمة في الأكاديمية، والمختبرات، والبحث، والمجتمع.' },
      en: { title: 'Future possibilities', desc: 'Upcoming initiatives in academy, labs, research, and community.' }
    }
  ];

  /* ---------------- Testimonials (cleaned authentic feedback, §15/§14) ---------------- */
  var testimonials = [
    {
      ar: { quote: 'الدورة بسّطت لنا المفاهيم المعقدة، وفتحت عيوننا على أشياء لم نكن منتبهين لها.' },
      en: { quote: 'The course made complex concepts simple and opened our eyes to things we had never noticed before.' },
      role: { ar: 'مشارك في برنامج الاختراق الأخلاقي', en: 'Ethical Hacking Program participant' }
    },
    {
      ar: { quote: 'الاختراق الأخلاقي هو استخدام نفس أساليب المخترقين، لكن بشكل قانوني وبموافقة الجهة، بهدف اكتشاف الثغرات قبل أن يستغلها أشخاص سيئون.' },
      en: { quote: 'Ethical hacking uses the same methods as attackers, but legally and with permission — to find vulnerabilities before malicious actors exploit them.' },
      role: { ar: 'مشارك في برنامج الاختراق الأخلاقي', en: 'Ethical Hacking Program participant' }
    },
    {
      ar: { quote: 'الدورة نقلتنا من الكلام النظري إلى التطبيق العملي.' },
      en: { quote: 'The course took us from theory to real, hands-on practice.' },
      role: { ar: 'مشارك في برنامج الاختراق الأخلاقي', en: 'Ethical Hacking Program participant' }
    },
    {
      ar: { quote: 'الأمن الرقمي ليس مجرد برامج حماية، بل وعي وسلوك.' },
      en: { quote: 'Digital security is not just protection software — it is awareness and behavior.' },
      role: { ar: 'مشارك في برنامج الاختراق الأخلاقي', en: 'Ethical Hacking Program participant' }
    },
    {
      ar: { quote: 'الدورة غيّرت نظرتي: من مجرد استخدام التقنية، إلى فهم كيفية حمايتها بنشاط.' },
      en: { quote: 'The course changed my perspective — from simply using technology to actively understanding how to protect it.' },
      role: { ar: 'مشارك في برنامج الاختراق الأخلاقي', en: 'Ethical Hacking Program participant' }
    },
    {
      ar: { quote: 'استفدت جداً، واتضحت لي المفاهيم الأساسية للأمن السيبراني والاختراق الأخلاقي.' },
      en: { quote: 'I benefited greatly; the fundamentals of cybersecurity and ethical hacking became clear to me.' },
      role: { ar: 'مشارك في برنامج الاختراق الأخلاقي', en: 'Ethical Hacking Program participant' }
    }
  ];

  /* ---------------- Future initiatives (§27, clearly planned) ---------------- */
  var future = [
    { tag: 'planned',     icon: 'shield', ar: { title: 'أكاديمية مدار للأمن السيبراني', desc: 'بيئة تعليمية منظّمة للأمن السيبراني.' }, en: { title: 'Madar Cyber Academy', desc: 'A structured cybersecurity learning environment.' } },
    { tag: 'planned',     icon: 'soc',    ar: { title: 'مختبر مدار للعمليات الأمنية (SOC)', desc: 'مختبر تعاوني متقدم لمركز العمليات الأمنية.' }, en: { title: 'Madar SOC Lab', desc: 'An advanced collaborative Security Operations Center laboratory.' } },
    { tag: 'planned',     icon: 'ai',     ar: { title: 'مختبر مدار للذكاء الاصطناعي', desc: 'بحث وتجارب في الذكاء الاصطناعي.' }, en: { title: 'Madar AI Lab', desc: 'Research and experimentation in artificial intelligence.' } },
    { tag: 'planned',     icon: 'data',   ar: { title: 'مختبر مدار للبيانات', desc: 'مشاريع تحليل البيانات وعلم البيانات.' }, en: { title: 'Madar Data Lab', desc: 'Data analytics and data science projects.' } },
    { tag: 'planned',     icon: 'flag',   ar: { title: 'مدار CTF', desc: 'مسابقات الأمن السيبراني (Capture The Flag).' }, en: { title: 'Madar CTF', desc: 'Cybersecurity Capture The Flag competitions.' } },
    { tag: 'explore',     icon: 'research',ar: { title: 'برنامج مدار للبحث', desc: 'مبادرات البحث التقني والنشر.' }, en: { title: 'Madar Research Program', desc: 'Technical research and publication initiatives.' } },
    { tag: 'explore',     icon: 'bulb',   ar: { title: 'حاضنة مدار للابتكار', desc: 'بيئة تعاونية لبناء حلول تقنية.' }, en: { title: 'Madar Innovation Hub', desc: 'A collaborative environment for building technology solutions.' } },
    { tag: 'explore',     icon: 'users',  ar: { title: 'مجتمع مدار', desc: 'ورش، حملات توعية، وفعاليات تقنية ومجتمعية.' }, en: { title: 'Madar Community', desc: 'Workshops, awareness campaigns, technical events, and community programs.' } }
  ];

  /* ---------------- Projects (§16–§21) ---------------- */
  var projects = [
    {
      id: 'purpleops',
      code: 'PROJECT 01',
      name: 'PurpleOps Pro',
      category: ['cybersecurity', 'soc', 'research'],
      subtitle: { ar: 'منصة تقييم أمني آلية للفريق البنفسجي', en: 'Automated Purple Team Security Assessment Platform' },
      description: {
        ar: 'منصة متقدمة للتقييم الأمني وعمليات الأمان تجمع بين محاكاة هجوم الفريق البنفسجي، ومراقبة SIEM، والاستجابة الحية EDR، واكتشاف التهديدات، والاستجابة النشطة الآلية، وإعداد التقارير الأمنية في لوحة موحّدة.',
        en: 'An advanced cybersecurity assessment and security operations platform combining Purple Team attack simulation, SIEM monitoring, EDR live response, threat detection, automated active response, and security reporting in a unified dashboard.'
      },
      problem: {
        ar: 'تشتّت أدوات الأمن بين عدة واجهات، وبطء في الاستجابة، وصعوبة ربط الهجوم بالدفاع في منصة واحدة.',
        en: 'Security tooling was fragmented across consoles, response was slow, and linking attack to defense in one place was hard.'
      },
      solution: {
        ar: 'منصة موحّدة تربط محاكاة الهجوم بمراقبة الدفاع وترصد النتائج وتستجيب آلياً مع تقارير قابلة للتنفيذ.',
        en: 'A unified platform that connects attack simulation to defensive monitoring, detects outcomes, responds automatically, and produces actionable reports.'
      },
      architecture: [
        { ar: 'طبقة المحاكاة (MITRE ATT&CK)', en: 'Simulation layer (MITRE ATT&CK)' },
        { ar: 'طبقة المراقبة (Wazuh + OpenSearch)', en: 'Monitoring layer (Wazuh + OpenSearch)' },
        { ar: 'طبقة الاستجابة (Velociraptor EDR)', en: 'Response layer (Velociraptor EDR)' },
        { ar: 'لوحة التحكم (Streamlit + Python)', en: 'Dashboard (Streamlit + Python)' },
        { ar: 'الإشعارات (Telegram + SSH)', en: 'Notifications (Telegram + SSH)' }
      ],
      features: [
        { ar: 'محاكاة هجوم وفق MITRE ATT&CK', en: 'MITRE ATT&CK Attack Simulation' },
        { ar: 'تقييم أمني للفريق البنفسجي', en: 'Purple Team Security Assessment' },
        { ar: 'مراقبة تنبيهات Wazuh لحظياً', en: 'Real-Time Wazuh Alert Monitoring' },
        { ar: 'استجابة حية عبر Velociraptor EDR', en: 'Velociraptor EDR Live Response' },
        { ar: 'استجابة نشطة آلية', en: 'Automated Active Response' },
        { ar: 'اكتشاف وتحليل التهديدات', en: 'Threat Detection & Analysis' },
        { ar: 'مراقبة الشبكة والنقاط الطرفية', en: 'Network & Endpoint Monitoring' },
        { ar: 'لوحة أمنية تفاعلية', en: 'Interactive Security Dashboard' },
        { ar: 'ربط تقنيات MITRE ATT&CK', en: 'MITRE ATT&CK Technique Mapping' },
        { ar: 'تقارير أمنية PDF آلية', en: 'Automated PDF Security Reports' },
        { ar: 'إشعارات أمنية عبر Telegram', en: 'Telegram Security Notifications' },
        { ar: 'إدارة عن بُعد عبر SSH', en: 'SSH-Based Remote Management' },
        { ar: 'مؤشرات أمنية', en: 'Security Metrics' },
        { ar: 'رؤية لنقاط Windows وLinux', en: 'Windows & Linux Endpoint Visibility' }
      ],
      tech: ['Wazuh', 'Velociraptor', 'OpenSearch', 'MITRE ATT&CK', 'Streamlit', 'Python', 'Windows', 'Linux'],
      status: { ar: 'قيد التطوير', en: 'In development' },
      statusKey: 'dev', progress: 82,
      period: { ar: '٢٠٢٦ — مستمر', en: '2026 — Ongoing' },
      topTech: ['Wazuh', 'Velociraptor', 'OpenSearch', 'MITRE ATT&CK', 'Streamlit'],
      team: ['Meshal Aljathmi', 'Remas Alqahtani'],
      github: 'https://github.com/ish3-is/R-MPurpleOps-Pro',
      tags: ['Purple Team', 'SIEM', 'EDR', 'SOC']
    },
    {
      id: 'rm-sentinel',
      code: 'PROJECT 02',
      name: 'RM_Sentinel',
      category: ['cybersecurity', 'soc', 'software'],
      subtitle: { ar: 'نظام كشف اختراقات مضيف لحظي ولوحة SOC', en: 'Real-Time Host-Based IDS & SOC Dashboard' },
      description: {
        ar: 'نظام كشف اختراقات قائم على المضيف في الوقت الفعلي يدعم مراقبة سلامة الملفات، وتسجيل المخاطر الديناميكي، وتصوّر التهديدات، والاستجابة للحوادث.',
        en: 'A real-time Host-Based Intrusion Detection System featuring File Integrity Monitoring, dynamic risk scoring, threat visualization, and incident response.'
      },
      problem: {
        ar: 'صعوبة رصد التغييرات المشبوهة على الملفات والأنظمة لحظياً وقياس خطورتها.',
        en: 'Hard to detect suspicious file/system changes in real time and gauge their severity.'
      },
      solution: {
        ar: 'مراقبة مستمرة للملفات مع تسجيل مخاطر ديناميكي ولوحة SOC تفاعلية وإشعارات فورية.',
        en: 'Continuous file monitoring with dynamic risk scoring, an interactive SOC dashboard, and instant alerts.'
      },
      architecture: [
        { ar: 'مراقبة الأحداث (Watchdog + Python)', en: 'Event monitoring (Watchdog + Python)' },
        { ar: 'تسجيل المخاطر (0–100%)', en: 'Risk scoring (0–100%)' },
        { ar: 'التصوّر (Streamlit)', en: 'Visualization (Streamlit)' },
        { ar: 'الإشعارات (Telegram + Geolocation)', en: 'Alerting (Telegram + Geolocation)' }
      ],
      features: [
        { ar: 'مراقبة سلامة الملفات', en: 'File Integrity Monitoring' },
        { ar: 'كشف إنشاء الملفات', en: 'File creation detection' },
        { ar: 'كشف تعديل الملفات', en: 'File modification detection' },
        { ar: 'كشف حذف الملفات', en: 'File deletion detection' },
        { ar: 'كشف النشاط المشبوه', en: 'Suspicious activity detection' },
        { ar: 'كشف هجمات القوة الغاشمة', en: 'Brute-force detection' },
        { ar: 'مراقبة النقاط الطرفية', en: 'Endpoint monitoring' },
        { ar: 'تسجيل مخاطر ديناميكي', en: 'Dynamic Risk Scoring' },
        { ar: 'لوحة SOC تفاعلية', en: 'Interactive SOC Dashboard' },
        { ar: 'تخطيط التهديدات', en: 'Threat Mapping' },
        { ar: 'استجابة فورية للحوادث', en: 'Instant Incident Response' },
        { ar: 'إشعارات Telegram', en: 'Telegram Notifications' },
        { ar: 'مراقبة لحظية', en: 'Real-Time Monitoring' }
      ],
      tech: ['Python', 'Streamlit', 'Watchdog', 'Telegram', 'Geolocation APIs'],
      riskScore: '0–100%',
      status: { ar: 'تجريبي', en: 'Prototype' },
      statusKey: 'proto', progress: 70,
      period: { ar: '٢٠٢٦', en: '2026' },
      topTech: ['Python', 'Streamlit', 'Watchdog', 'Telegram'],
      team: ['Meshal Aljathmi'],
      github: 'https://github.com/ish3-is/RM_Sentinel',
      tags: ['HIDS', 'SOC', 'Monitoring']
    },
    {
      id: 'enterprise-soc-lab',
      code: 'PROJECT 03',
      name: 'Enterprise SOC Lab',
      category: ['cybersecurity', 'soc', 'research'],
      subtitle: { ar: 'مختبر Wazuh SIEM/XDR والاستجابة الأمنية الآلية', en: 'Wazuh SIEM/XDR & Automated Cyber Response' },
      description: {
        ar: 'مركز عمليات أمنية منزلي مُحاكى بالكامل لجمع الأحداث الأمنية وت_correlتها وتحليلها من بيئات Linux وWindows مع تنسيق استجابة دفاعية آلية. محاكاة الهجوم تتم ضمن بيئة مختبر مصرّح بها فقط.',
        en: 'A fully virtualized Security Operations Center home lab designed to ingest, correlate, and analyze security events from Linux and Windows environments while orchestrating automated defensive responses. Attack simulation is performed only in an authorized lab environment.'
      },
      problem: {
        ar: 'الحاجة إلى بيئة عملية آمنة لدراسة كشف الهجوم والاستجابة له دون مخاطرة.',
        en: 'Need for a safe, practical environment to study attack detection and response without risk.'
      },
      solution: {
        ar: 'مختبر افتراضي يربط مدير Wazuh بوكلاء على أنظمة متعددة ويطبّق استجابة نشطة آلية.',
        en: 'A virtual lab linking a Wazuh manager to agents across systems and applying automated active response.'
      },
      architecture: [
        { ar: 'مدير Wazuh', en: 'Wazuh Manager' },
        { ar: 'نقطة Ubuntu', en: 'Ubuntu Endpoint' },
        { ar: 'Windows Server 2019', en: 'Windows Server 2019' },
        { ar: 'وكلاء Wazuh', en: 'Wazuh Agents' },
        { ar: 'بيئة محاكاة هجوم Kali Linux', en: 'Kali Linux attack-simulation environment' },
        { ar: 'Oracle VirtualBox', en: 'Oracle VirtualBox' }
      ],
      features: [
        { ar: 'جمع السجلات مركزياً', en: 'Centralized log collection' },
        { ar: 'ارتباط الأحداث الأمنية', en: 'Security event correlation' },
        { ar: 'كشف هجمات القوة الغاشمة SSH', en: 'SSH brute-force detection' },
        { ar: 'محاكاة هجوم (مختبر مصرّح)', en: 'Attack simulation (authorized lab)' },
        { ar: 'استجابة نشطة', en: 'Active Response' },
        { ar: 'تخفيف دفاعي آلي', en: 'Automated defensive mitigation' },
        { ar: 'مراقبة Windows', en: 'Windows monitoring' },
        { ar: 'مراقبة Linux', en: 'Linux monitoring' }
      ],
      tech: ['Wazuh', 'Windows Server 2019', 'Ubuntu', 'Kali Linux', 'VirtualBox'],
      status: { ar: 'مختبر', en: 'Lab' },
      statusKey: 'lab', progress: 100,
      period: { ar: '٢٠٢٦', en: '2026' },
      topTech: ['Wazuh', 'VirtualBox', 'Windows Server', 'Ubuntu', 'Kali Linux'],
      team: ['Meshal Aljathmi'],
      github: 'https://github.com/ish3-is/Wazuh-SIEM-SOC-Lab',
      tags: ['SIEM', 'XDR', 'Lab']
    },
    {
      id: 'ueba',
      code: 'PROJECT 04',
      name: 'Continuous-Auth UEBA',
      category: ['ai', 'cybersecurity', 'research'],
      subtitle: { ar: 'محرك توثيق مستمر بالقياسات الحيوية للسلوك', en: 'Keystroke Dynamics Continuous Authentication Engine' },
      description: {
        ar: 'حل موجّه للمؤسسات للتحليل السلوكي للمستخدمين والكيانات يعتمد على القياسات الحيوية السلوكية وديناميكا ضربات المفاتيح.',
        en: 'An enterprise-oriented User and Entity Behavior Analytics solution based on behavioral biometrics and keystroke dynamics.'
      },
      problem: {
        ar: 'كلمات المرور وحدها لا تكفي لإثبات الهوية باستمرار أثناء الجلسة.',
        en: 'Passwords alone are insufficient to prove identity continuously during a session.'
      },
      solution: {
        ar: 'توثيق مستمر يعتمد على نمط الكتابة والانحراف السلوكي مع نموذج غابات عشوائية.',
        en: 'Continuous authentication from typing patterns and behavioral drift using a Random Forest model.'
      },
      architecture: [
        { ar: 'جمع ديناميكا الضغط', en: 'Keystroke capture' },
        { ar: 'استخراج الميزات (dwell/flight time)', en: 'Feature extraction (dwell/flight time)' },
        { ar: 'تصنيف غابة عشوائية', en: 'Random Forest classification' },
        { ar: 'رصد الانحراف السلوكي', en: 'Behavioral drift monitoring' },
        { ar: 'تكامل SOC/SIEM', en: 'SOC / SIEM integration' }
      ],
      features: [
        { ar: 'توثيق مستمر', en: 'Continuous authentication' },
        { ar: 'تحقق Zero Trust', en: 'Zero Trust validation' },
        { ar: 'ديناميكا ضربات المفاتيح', en: 'Keystroke dynamics' },
        { ar: 'تحليل زمن البقاء', en: 'Dwell time analysis' },
        { ar: 'تحليل زمن الانتقال', en: 'Flight time analysis' },
        { ar: 'بناء ملف سلوكي', en: 'Behavioral profiling' },
        { ar: 'رصد الانحراف اللحظي', en: 'Real-time behavioral drift monitoring' },
        { ar: 'لوحة SOC', en: 'SOC dashboard' },
        { ar: 'تكامل SIEM', en: 'SIEM integration' }
      ],
      tech: ['Python', 'Random Forest', 'Streamlit', 'SIEM'],
      performance: { ar: 'دقة >95% (نتيجة تجريبية مبلّغة)', en: '>95% accuracy (project-reported experimental result)' },
      status: { ar: 'بحثي', en: 'Research' },
      statusKey: 'research', progress: 90,
      period: { ar: '٢٠٢٦', en: '2026' },
      topTech: ['Python', 'Random Forest', 'Streamlit', 'SIEM'],
      team: ['Meshal Aljathmi'],
      github: 'https://github.com/ish3-is/R-M-UEBA-AI-Engine',
      tags: ['UEBA', 'Zero Trust', 'Behavioral Biometrics']
    },
    {
      id: 'mr-soc',
      code: 'PROJECT 05',
      name: 'MR-SOC — DualShield',
      category: ['cybersecurity', 'soc', 'software'],
      subtitle: { ar: 'مركز عمليات أمنية آلي مع Wazuh SIEM وSOAR', en: 'Automated SOC with Wazuh SIEM, SOAR & Real-Time Dashboards' },
      description: {
        ar: 'مركز عمليات أمنية آلي يجمع كشف التهديدات لحظياً، وقواعد كشف مخصصة، وحظر عناوين آلي، وتنسيق SOAR، وإدارة دورة الحوادث.',
        en: 'An automated Security Operations Center combining real-time threat detection, custom rules, automated IP blocking, SOAR orchestration, and incident lifecycle management.'
      },
      problem: {
        ar: 'بطء دورة الاستجابة للحوادث وتشتّت أدواتها عبر أنظمة منفصلة.',
        en: 'Slow incident-response cycle and fragmented tooling across separate systems.'
      },
      solution: {
        ar: 'ربط الكشف بالقرار والاستجابة والإشعار والتحقيق والتقرير في تدفق واحد.',
        en: 'A single flow linking detection → analysis → decision → response → notification → investigation → reporting.'
      },
      architecture: [
        { ar: 'الكشف (Wazuh SIEM)', en: 'Detection (Wazuh SIEM)' },
        { ar: 'التحليل (قواعد مخصصة)', en: 'Analysis (custom rules)' },
        { ar: 'القرار (حظر IP آلي)', en: 'Decision (automated IP blocking)' },
        { ar: 'الاستجابة (SOAR + TheHive)', en: 'Response (SOAR + TheHive)' },
        { ar: 'التصوّر (Grafana + لوحة مخصصة)', en: 'Visualization (Grafana + custom dashboard)' },
        { ar: 'الإشعار والتقرير (Telegram + PDF)', en: 'Notification & reporting (Telegram + PDF)' }
      ],
      features: [
        { ar: 'كشف التهديدات لحظياً', en: 'Real-Time Threat Detection' },
        { ar: 'Wazuh SIEM', en: 'Wazuh SIEM' },
        { ar: 'كشف هجمات القوة الغاشمة SSH', en: 'SSH brute-force detection' },
        { ar: 'تحليل سلوكي', en: 'Behavioral analysis' },
        { ar: 'قواعد كشف مخصصة', en: 'Custom detection rules' },
        { ar: 'حظر عناوين IP آلي', en: 'Automated IP blocking' },
        { ar: 'تنسيق SOAR', en: 'SOAR orchestration' },
        { ar: 'إشعارات Telegram', en: 'Telegram notifications' },
        { ar: 'إدارة الحوادث TheHive', en: 'TheHive incident management' },
        { ar: 'تحليلات Grafana', en: 'Grafana analytics' },
        { ar: 'لوحة أمنية مخصصة', en: 'Custom security dashboard' },
        { ar: 'تقارير PDF', en: 'PDF reporting' },
        { ar: 'إدارة دورة الحادث', en: 'Incident lifecycle management' }
      ],
      tech: ['Wazuh', 'SOAR', 'TheHive', 'Grafana', 'Python', 'Telegram'],
      pipeline: ['Detection', 'Analysis', 'Decision', 'Response', 'Notification', 'Investigation', 'Reporting'],
      status: { ar: 'قيد التطوير', en: 'In development' },
      statusKey: 'dev', progress: 88,
      period: { ar: '٢٠٢٦ — مستمر', en: '2026 — Ongoing' },
      topTech: ['Wazuh', 'TheHive', 'Grafana', 'SOAR', 'Python', 'Telegram'],
      team: ['Meshal Aljathmi', 'Remas Alqahtani'],
      github: 'https://github.com/ish3-is/MR-SOC---DualShield',
      tags: ['SOC', 'SOAR', 'SIEM']
    }
  ];

  /* ---------------- Team (§22–§25) ---------------- */
  /* group: 'male' | 'female'. No private data. Skills as ar/en arrays. */
  var team = [
    /* Male */
    {
      id: 'mesh-al', group: 'male', initials: 'مع',
      name: { ar: 'مشعل الجذمي', en: 'Meshal Aljathmi' },
      role: { ar: 'المؤسس', en: 'Founder' },
      university: { ar: 'جامعة الملك خالد', en: 'King Khalid University' },
      major: { ar: 'نظم المعلومات — مسار الأمن السيبراني', en: 'Information Systems — Cybersecurity Track' },
      skills: { ar: ['الأمن السيبراني', 'التدريب التقني', 'الاختراق الأخلاقي', 'إدارة المشاريع'], en: ['Cybersecurity', 'Technical Training', 'Ethical Hacking', 'Project Management'] },
      interests: { ar: ['بناء المجتمعات التقنية', 'تطوير المواهب'], en: ['Building tech communities', 'Talent development'] },
      links: { linkedin: '', github: '', portfolio: '' },
      founder: true
    },
    {
      id: 'moh-al', group: 'male', initials: 'مع',
      name: { ar: 'محمد ذياب العمري', en: 'Mohammed Dhiab Alomari' },
      role: { ar: 'مسار الأمن السيبراني / التحقيقات الرقمية', en: 'Cybersecurity / Digital Forensics Track' },
      university: { ar: 'جامعة بيشة', en: 'University of Bisha' },
      major: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
      skills: { ar: ['الأمن السيبراني', 'التحقيقات الرقمية'], en: ['Cybersecurity', 'Digital Forensics'] },
      interests: { ar: ['التحقيقات الرقمية', 'التحقيقات الأمنية'], en: ['Digital forensics', 'Cyber investigations'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'tur-al', group: 'male', initials: 'تر',
      name: { ar: 'تركي سعيد مارع القحطاني', en: 'Turki Saeed Marea Al-Qahtani' },
      role: { ar: 'مسار الذكاء الاصطناعي / الأمن السيبراني', en: 'AI / Cybersecurity Track' },
      university: { ar: 'جامعة الملك خالد', en: 'King Khalid University' },
      major: { ar: 'الهندسة الحاسوبية', en: 'Computer Engineering' },
      skills: { ar: ['الذكاء الاصطناعي', 'الأمن السيبراني', 'تحليل البيانات', 'إنترنت الأشياء'], en: ['AI', 'Cybersecurity', 'Data Analysis', 'IoT'] },
      interests: { ar: ['الذكاء الاصطناعي', 'الأمن السيبراني', 'تحليل البيانات', 'إنترنت الأشياء'], en: ['AI', 'Cybersecurity', 'Data Analysis', 'IoT'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    /* Female */
    {
      id: 'mai-sh', group: 'female', initials: 'مش',
      name: { ar: 'ميسم سعيد عبدالله الشهراني', en: 'Maisam Saeed Abdullah Al-Shahrani' },
      role: { ar: 'مديرة مشاريع تقنية', en: 'Technical Project Manager' },
      university: { ar: 'جامعة الملك خالد', en: 'King Khalid University' },
      major: { ar: 'نظم المعلومات — مسار الأمن السيبراني', en: 'Information Systems — Cybersecurity Track' },
      skills: { ar: ['الأمن السيبراني', 'البرمجة', 'تحليل البيانات', 'علم البيانات', 'إدارة المشاريع', 'صناعة المحتوى'], en: ['Cybersecurity', 'Programming', 'Data Analysis', 'Data Science', 'Project Management', 'Content Creation'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'alj-mu', group: 'female', initials: 'عل',
      name: { ar: 'الجوري تركي ناصر المعوي', en: 'Aljory Turki Nasser Al-Muawi' },
      role: { ar: 'مهندسة ذكاء اصطناعي', en: 'AI Engineer' },
      university: { ar: 'جامعة بيشة', en: 'University of Bisha' },
      major: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence' },
      skills: { ar: ['الذكاء الاصطناعي', 'تحليل البيانات', 'علم البيانات', 'تطوير الأجهزة المحمولة', 'الشبكات', 'إنترنت الأشياء', 'إدارة المشاريع التقنية'], en: ['AI', 'Data Analysis', 'Data Science', 'Mobile Development', 'Networking', 'IoT', 'Technical Project Management'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'rem-qa', group: 'female', initials: 'رع',
      name: { ar: 'ریماس هادي عایض القحطاني', en: 'Remas Hadi Ayed Al-Qahtani' },
      role: { ar: 'مسار الأمن السيبراني / هندسة الأمن', en: 'Cybersecurity / Security Engineering Track' },
      university: { ar: 'جامعة بيشة', en: 'University of Bisha' },
      major: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
      skills: { ar: ['الأمن السيبراني', 'تحليل البيانات', 'علم البيانات', 'تصميم الواجهات', 'ديف أوبس', 'إنترنت الأشياء'], en: ['Cybersecurity', 'Data Analysis', 'Data Science', 'UI/UX', 'DevOps', 'IoT'] },
      collaborator: ['PurpleOps Pro', 'MR-SOC DualShield', 'RM_Sentinel'],
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'luj-mu', group: 'female', initials: 'لم',
      name: { ar: 'لجين عبدالله المبارك', en: 'Lujain Abdullah Al-Mubarak' },
      role: { ar: 'مهندسة ذكاء اصطناعي', en: 'AI Engineer' },
      university: { ar: 'جامعة الملك خالد', en: 'King Khalid University' },
      major: { ar: 'نظم المعلومات', en: 'Information Systems' },
      skills: { ar: ['الذكاء الاصطناعي', 'تحليل البيانات', 'علم البيانات', 'الحوسبة السحابية', 'تصميم الواجهات', 'إدارة المشاريع'], en: ['AI', 'Data Analysis', 'Data Science', 'Cloud Computing', 'UI/UX', 'Project Management'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'gha-gh', group: 'female', initials: 'غع',
      name: { ar: 'غیدة سعيد عبدالله الغربين', en: 'Ghaida Saeed Abdullah Al-Gharbin' },
      role: { ar: 'محللة بيانات', en: 'Data Analyst' },
      university: { ar: 'جامعة الملك خالد', en: 'King Khalid University' },
      major: { ar: 'نظم المعلومات', en: 'Information Systems' },
      skills: { ar: ['تحليل البيانات', 'التصميم الجرافيكي', 'صناعة المحتوى', 'التسويق الرقمي'], en: ['Data Analysis', 'Graphic Design', 'Content Creation', 'Digital Marketing'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'sad-qa', group: 'female', initials: 'سق',
      name: { ar: 'سديم القحطاني', en: 'Sadeem Al-Qahtani' },
      role: { ar: 'اختبار الاختراق / مسار الأمن السيبراني', en: 'Penetration Testing / Cybersecurity Track' },
      university: { ar: 'جامعة بيشة', en: 'University of Bisha' },
      major: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
      skills: { ar: ['الأمن السيبراني', 'تحليل البيانات', 'الشبكات', 'إنترنت الأشياء'], en: ['Cybersecurity', 'Data Analysis', 'Networking', 'IoT'] },
      interests: { ar: ['الأمن السيبراني', 'تحليل البيانات', 'الشبكات', 'إنترنت الأشياء'], en: ['Cybersecurity', 'Data Analysis', 'Networking', 'IoT'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'man-hu', group: 'female', initials: 'من',
      name: { ar: 'منار مسلم سعيد الحسيني', en: 'Manar Muslim Saeed Al-Husseini' },
      role: { ar: 'ريادة الأعمال / المشاريع التقنية', en: 'Entrepreneurship / Technical Projects' },
      university: { ar: 'المؤسسة العامة للتدريب التقني والمهني', en: 'Technical and Vocational Training Corporation' },
      major: { ar: 'إدارة المكاتب', en: 'Office Management' },
      skills: { ar: ['صناعة المحتوى', 'التسويق الرقمي'], en: ['Content Creation', 'Digital Marketing'] },
      interests: { ar: ['الذكاء الاصطناعي', 'البيانات', 'تطوير الويب', 'تطوير الأجهزة المحمولة', 'ديف أوبس', 'السحابة', 'إنترنت الأشياء', 'إدارة المشاريع التقنية'], en: ['AI', 'Data', 'Web Development', 'Mobile Development', 'DevOps', 'Cloud', 'IoT', 'Technical Project Management'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'jum-gh', group: 'female', initials: 'جم',
      name: { ar: 'جمانة ناصر الغامدي', en: 'Jumana Nasser Al-Ghamdi' },
      role: { ar: 'محللة بيانات', en: 'Data Analyst' },
      university: { ar: 'جامعة بيشة', en: 'University of Bisha' },
      major: { ar: 'الذكاء الاصطناعي', en: 'Artificial Intelligence' },
      skills: { ar: ['الذكاء الاصطناعي', 'تحليل البيانات', 'علم البيانات', 'إدارة المشاريع', 'صناعة المحتوى', 'التسويق الرقمي'], en: ['AI', 'Data Analysis', 'Data Science', 'Project Management', 'Content Creation', 'Digital Marketing'] },
      links: { linkedin: '', github: '', portfolio: '' }
    },
    {
      id: 'nou-sh', group: 'female', initials: 'نش',
      name: { ar: 'نوف بندر فيصل الشهراني', en: 'Nouf Bandar Fayez Al-Shahrani' },
      role: { ar: 'محللة بيانات', en: 'Data Analyst' },
      university: { ar: 'جامعة بيشة', en: 'University of Bisha' },
      major: { ar: 'نظم المعلومات', en: 'Information Systems' },
      skills: { ar: ['تحليل البيانات', 'علم البيانات', 'الحوسبة السحابية', 'إنترنت الأشياء', 'إدارة المشاريع التقنية'], en: ['Data Analysis', 'Data Science', 'Cloud Computing', 'IoT', 'Technical Project Management'] },
      links: { linkedin: '', github: '', portfolio: '' }
    }
  ];

  /* ---------------- Volunteer educational channels (§14 / new request) ---------------- */
  /* Course-explainer Telegram channels for computer-science students at partner universities. */
  var volunteerChannels = [
    {
      id: 'kk-hub', icon: 'kk',
      title: { ar: 'حاسبات KKU | مدار', en: 'KKU Computing | Madar' },
      university: { ar: 'جامعة الملك خالد', en: 'King Khalid University' },
      beneficiaries: { ar: '١٥٠٠+ مستفيد', en: '1500+ beneficiaries' },
      url: 'https://t.me/sh3_o'
    },
    {
      id: 'ub-hub', icon: 'ub',
      title: { ar: 'حاسبات بيشة | مدار', en: 'Bisha Computing | Madar' },
      university: { ar: 'جامعة بيشة', en: 'University of Bisha' },
      beneficiaries: { ar: '+٢٠٠ مستفيد', en: '200+ beneficiaries' },
      url: 'https://t.me/mesh_UB'
    },
    {
      id: 'kk-mis', icon: 'mis',
      title: { ar: 'ماستر MIS | مدار', en: 'MIS Master | Madar' },
      university: { ar: 'جامعة الملك خالد — ماجستير معلوماتية إدارية', en: 'King Khalid University — MIS Master’s' },
      beneficiaries: { ar: '٢٥+ مستفيد', en: '25+ beneficiaries' },
      url: 'https://t.me/mstr_mis'
    },
    {
      id: 'jz-hub', icon: 'jz',
      title: { ar: 'حاسبات JZU | مدار', en: 'Jazan Computing | Madar' },
      university: { ar: 'جامعة جازان', en: 'Jazan University' },
      beneficiaries: { ar: 'مستفيدون', en: 'Beneficiaries' },
      url: 'https://t.me/sh3_JU'
    },
    {
      id: 'tu-hub', icon: 'tu',
      title: { ar: 'حاسبات تبوك | مدار', en: 'Tabuk Computing | Madar' },
      university: { ar: 'جامعة تبوك', en: 'University of Tabuk' },
      beneficiaries: { ar: 'مستفيدون', en: 'Beneficiaries' },
      url: 'https://t.me/mesh_TU'
    },
    {
      id: 'youtube', icon: 'youtube',
      title: { ar: 'القناة الشاملة | مدار', en: 'Madar Comprehensive Channel' },
      university: { ar: 'يوتيوب — شروحات مقررات الحاسب', en: 'YouTube — course explainers' },
      beneficiaries: { ar: '٢٠٠٠+ مستفيد · ٤٥٠٠+ ساعة مشاهدة', en: '2000+ beneficiaries · 4500+ watch hours' },
      url: 'https://www.youtube.com/@sh3_IS'
    }
  ];

  return {
    stats: stats, domains: domains, stack: stack, achievements: achievements,
    testimonials: testimonials, future: future, projects: projects, team: team,
    volunteerChannels: volunteerChannels
  };
})();
