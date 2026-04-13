'use strict';

/* ============================================================
   TRANSLATIONS — English & Arabic
   ============================================================ */
const T = {
  en: {
    'nav.logo':'AA','nav.about':'About','nav.services':'Services',
    'nav.education':'Education','nav.projects':'Projects',
    'nav.testimonials':'Testimonials','nav.contact':'Contact',

    'hero.eyebrow':"Hello, I'm",'hero.name':'Ahmed Ashraf',
    'hero.tagline':'AI & Machine Learning Developer · Communication & Computer Engineering',
    'hero.cta1':'View Projects','hero.cta2':'Contact Me',
    'stat.internships':'Internships','stat.certs':'Certificates','stat.gpa':'GPA',

    'about.label':'About Me','about.title':'Who I Am',
    'about.bio':'I am a Communication and Computer Engineering student at NUB University with a strong interest in Artificial Intelligence and Machine Learning. I have completed a certified Machine Learning course from NTI and worked on projects such as face recognition and house price prediction. Passionate about applying data-driven solutions to real-world engineering problems.',
    'about.bio2':'Currently a member of the IEEE Student Branch (Technology Team), contributing to engineering events and workshops. Open to collaborations, research opportunities, and challenging projects.',
    'about.skillsHeading':'Core Skills','about.contactBtn':'Get In Touch',
    'skill.ml':'Machine Learning','skill.python':'Python','skill.da':'Data Analysis',
    'skill.cv':'Computer Vision','skill.embedded':'Embedded Systems','skill.powerbi':'Power BI',
    'skill.cyber':'Cybersecurity','skill.comms':'Communication Systems',

    'services.label':'What I Offer','services.title':'Offered Services',
    'srv1.title':'Machine Learning Solutions',
    'srv1.desc':'Building and deploying ML models for classification, regression, and prediction tasks using Python, Scikit-learn, and modern data science workflows.',
    'srv2.title':'Data Analysis & Visualization',
    'srv2.desc':'Transforming raw data into actionable insights using Pandas, NumPy, Matplotlib, and Power BI dashboards for business and engineering contexts.',
    'srv3.title':'Computer Vision Projects',
    'srv3.desc':'Developing image-based AI applications including face recognition systems, object detection, and visual data processing pipelines.',
    'srv4.title':'Cybersecurity Consulting',
    'srv4.desc':'Applying fundamentals of network security, system hardening, and threat analysis to help protect digital infrastructure and data assets.',
    'srv5.title':'Embedded Systems Development',
    'srv5.desc':'Designing and programming microcontroller-based systems using Arduino, ARM, and PIC with C/C++, Proteus simulation, and hardware integration.',
    'srv6.title':'Technical Training & Mentoring',
    'srv6.desc':'Sharing knowledge in ML, data analysis, and embedded systems through workshops, study sessions, and IEEE student branch technical events.',

    'edu.label':'Academic Journey','edu.title':'Education & Certificates',
    'edu.degreeHead':'Degree & Internships','edu.certsHead':'Courses & Certificates',
    'edu.degree':'B.Sc. Communication & Computer Engineering',
    'edu.university':'NUB University — Cairo, Egypt',
    'edu.gpa':'GPA: 3.48 · Expected Graduation: 2027',
    'edu.intern1':'Intern — Egyptian Radio & Television (Maspero)',
    'edu.intern1sub':'Communication & Broadcasting Systems Dept.',
    'edu.intern1desc':'Hands-on experience with broadcasting and transmission systems, signal processing, and communication infrastructure maintenance.',
    'edu.intern2':'Intern — Electronics Research Institute (ERI)',
    'edu.intern2sub':'Electronics & Communication Department',
    'edu.intern2desc':'Practical training on electronic circuit design, testing, and real-world communication systems applications.',
    'edu.ieee':'IEEE Student Branch — Technology Team Member',
    'edu.ieeesub':'NUB University',
    'edu.ieeedesc':'Organizing technical events, workshops, and engineering projects within the student branch.',
    'cert1.title':'Machine Learning for Data Analysis','cert1.meta':'NTI · 2025 · 90h technical + 30h freelancing',
    'cert2.title':'Data Analysis Engineer','cert2.meta':'Ministry of Communications & IT + Microsoft · 2025',
    'cert3.title':'Cyber Security Academy','cert3.meta':'NTI · 2024 · 60h technical + 12h freelancing',
    'cert4.title':'Data Analysis for Business','cert4.meta':'LinkedIn Learning · 2024',

    'projects.label':'My Work','projects.title':'Featured Projects',
    'projects.viewLive':'View Live ↗','projects.gitHub':'GitHub ↗',
    'proj1.title':'Face Recognition System',
    'proj1.desc':'A real-time face detection and recognition system using computer vision techniques and machine learning. Capable of identifying and verifying individuals from live camera feeds or image datasets.',
    'proj2.title':'House Price Prediction',
    'proj2.desc':'A supervised machine learning model that predicts housing prices based on features like location, area, and amenities. Built with Scikit-learn using regression algorithms and feature engineering.',
    'proj3.title':'Business Analytics Dashboard',
    'proj3.desc':'An interactive Power BI dashboard providing real-time business intelligence, KPI tracking, and data visualization for decision-making. Connected to SQL data sources.',
    'proj4.title':'Microcontroller-Based Control System',
    'proj4.desc':'An embedded systems project designed and simulated in Proteus, implementing sensor integration, real-time control logic, and serial communication using Arduino and C/C++.',

    'testi.label':'What People Say','testi.title':'Testimonials',
    'testi1.text':'"Ahmed is a highly dedicated student who demonstrates exceptional analytical thinking. His work on machine learning projects during our course was among the most thorough and well-executed I\'ve seen."',
    'testi1.name':'Dr. [Mentor Name]','testi1.role':'ML Instructor — NTI',
    'testi2.text':'"During his internship at Maspero, Ahmed showed great initiative and a strong grasp of broadcasting systems fundamentals. He was eager to learn and contributed meaningfully to the team."',
    'testi2.name':'Eng. [Supervisor Name]','testi2.role':'Senior Engineer — Maspero',
    'testi3.text':'"Ahmed is a reliable and collaborative team member in our IEEE branch. He brings energy and technical knowledge to every workshop and project he participates in."',
    'testi3.name':'[IEEE Branch Lead]','testi3.role':'IEEE Student Branch — NUB',
    'testi.note':'* Testimonial names are placeholders — replace with real references upon request.',

    'contact.label':'Get In Touch','contact.title':"Let's Talk",
    'contact.intro':'Have a project, collaboration, or opportunity? I\'d love to hear from you. Reach out through any channel below or fill in the form.',
    'social.github':'GitHub Profile',
    'form.name':'Name','form.namePlaceholder':'Your full name',
    'form.email':'Email','form.emailPlaceholder':'your@email.com',
    'form.subject':'Subject','form.subjectPlaceholder':"What's this about?",
    'form.message':'Message','form.messagePlaceholder':'Your message here…',
    'form.send':'Send Message →',
    'form.success':"✓ Message sent! I'll be in touch soon.",
    'form.error':'✕ Please fill in all fields.',
    'footer.rights':'All rights reserved.','footer.made':'Built with ♥ and vanilla code.',
  },

  ar: {
    'nav.logo':'أ.أ','nav.about':'عني','nav.services':'خدماتي',
    'nav.education':'التعليم','nav.projects':'مشاريعي',
    'nav.testimonials':'آراء','nav.contact':'تواصل',

    'hero.eyebrow':'مرحباً، أنا','hero.name':'أحمد أشرف',
    'hero.tagline':'مطوّر ذكاء اصطناعي وتعلم آلة · هندسة الاتصالات والحاسبات',
    'hero.cta1':'عرض المشاريع','hero.cta2':'تواصل معي',
    'stat.internships':'تدريبات','stat.certs':'شهادات','stat.gpa':'المعدل',

    'about.label':'عني','about.title':'من أنا',
    'about.bio':'أنا طالب هندسة اتصالات وحاسبات في جامعة NUB، ذو اهتمام قوي بالذكاء الاصطناعي وتعلم الآلة. أتممت دورة معتمدة في تعلم الآلة من NTI وعملت على مشاريع مثل التعرف على الوجوه والتنبؤ بأسعار المنازل. أسعى إلى تطبيق الحلول المبنية على البيانات لمشاكل هندسية حقيقية.',
    'about.bio2':'عضو حالي في فرع IEEE الطلابي (فريق التقنية)، أساهم في الفعاليات والورش الهندسية. منفتح على التعاون وفرص البحث والمشاريع التحديّة.',
    'about.skillsHeading':'المهارات الأساسية','about.contactBtn':'تواصل معي',
    'skill.ml':'تعلم الآلة','skill.python':'بايثون','skill.da':'تحليل البيانات',
    'skill.cv':'رؤية حاسوبية','skill.embedded':'أنظمة مدمجة','skill.powerbi':'Power BI',
    'skill.cyber':'الأمن السيبراني','skill.comms':'أنظمة الاتصالات',

    'services.label':'ماذا أقدّم','services.title':'الخدمات المقدّمة',
    'srv1.title':'حلول تعلم الآلة',
    'srv1.desc':'بناء ونشر نماذج ML للتصنيف والانحدار والتنبؤ باستخدام Python وScikit-learn وسير عمل علوم البيانات الحديثة.',
    'srv2.title':'تحليل البيانات والتصور',
    'srv2.desc':'تحويل البيانات الخام إلى رؤى قابلة للتنفيذ باستخدام Pandas وNumPy وMatplotlib ولوحات Power BI.',
    'srv3.title':'مشاريع الرؤية الحاسوبية',
    'srv3.desc':'تطوير تطبيقات الذكاء الاصطناعي المبنية على الصور، بما فيها أنظمة التعرف على الوجوه وكشف الكائنات.',
    'srv4.title':'استشارات الأمن السيبراني',
    'srv4.desc':'تطبيق مبادئ أمان الشبكات وتحصين الأنظمة وتحليل التهديدات لحماية البنية الرقمية والبيانات.',
    'srv5.title':'تطوير الأنظمة المدمجة',
    'srv5.desc':'تصميم وبرمجة أنظمة مبنية على المتحكمات الدقيقة باستخدام Arduino وARM وPIC ولغتي C/C++ وProteus.',
    'srv6.title':'التدريب والإرشاد التقني',
    'srv6.desc':'مشاركة المعرفة في تعلم الآلة وتحليل البيانات والأنظمة المدمجة عبر الورش وفعاليات فرع IEEE.',

    'edu.label':'المسيرة الأكاديمية','edu.title':'التعليم والشهادات',
    'edu.degreeHead':'الدرجة العلمية والتدريبات','edu.certsHead':'الدورات والشهادات',
    'edu.degree':'بكالوريوس هندسة الاتصالات والحاسبات',
    'edu.university':'جامعة NUB — القاهرة، مصر',
    'edu.gpa':'المعدل: 3.48 · التخرج المتوقع: 2027',
    'edu.intern1':'متدرب — الإذاعة والتليفزيون المصري (ماسبيرو)',
    'edu.intern1sub':'قسم أنظمة البث والاتصالات',
    'edu.intern1desc':'تجربة عملية مع أنظمة البث والإرسال، ومعالجة الإشارات، وصيانة البنية التحتية للاتصالات.',
    'edu.intern2':'متدرب — معهد بحوث الإلكترونيات (ERI)',
    'edu.intern2sub':'قسم الإلكترونيات والاتصالات',
    'edu.intern2desc':'تدريب عملي على تصميم الدوائر الإلكترونية واختبارها وتطبيقات أنظمة الاتصالات الحقيقية.',
    'edu.ieee':'عضو فريق التقنية — فرع IEEE الطلابي',
    'edu.ieeesub':'جامعة NUB',
    'edu.ieeedesc':'تنظيم الفعاليات التقنية والورش والمشاريع الهندسية ضمن الفرع الطلابي.',
    'cert1.title':'تعلم الآلة لتحليل البيانات','cert1.meta':'NTI · 2025 · 90 ساعة تقنية + 30 ساعة مهارات',
    'cert2.title':'مهندس تحليل البيانات','cert2.meta':'وزارة الاتصالات + مايكروسوفت · 2025',
    'cert3.title':'أكاديمية الأمن السيبراني','cert3.meta':'NTI · 2024 · 60 ساعة تقنية + 12 ساعة مهارات',
    'cert4.title':'تحليل البيانات للأعمال','cert4.meta':'LinkedIn Learning · 2024',

    'projects.label':'أعمالي','projects.title':'أبرز المشاريع',
    'projects.viewLive':'عرض مباشر ↗','projects.gitHub':'GitHub ↗',
    'proj1.title':'نظام التعرف على الوجوه',
    'proj1.desc':'نظام كشف وتعرف على الوجوه في الوقت الحقيقي باستخدام تقنيات الرؤية الحاسوبية وتعلم الآلة. قادر على التعرف والتحقق من الأفراد من كاميرات مباشرة أو مجموعات بيانات صور.',
    'proj2.title':'التنبؤ بأسعار المنازل',
    'proj2.desc':'نموذج تعلم آلة متدرَّب يتنبأ بأسعار المساكن بناءً على الموقع والمساحة والمرافق، مبني بـ Scikit-learn باستخدام خوارزميات الانحدار.',
    'proj3.title':'لوحة تحليلات الأعمال',
    'proj3.desc':'لوحة Power BI تفاعلية توفر ذكاء اعمالياً في الوقت الفعلي وتتبع المؤشرات وتصور البيانات لاتخاذ القرارات.',
    'proj4.title':'نظام تحكم بمتحكم دقيق',
    'proj4.desc':'مشروع أنظمة مدمجة مصمَّم ومحاكى في Proteus، يُنفّذ تكامل الاستشعار ومنطق التحكم الفوري والاتصال التسلسلي بـ Arduino وC/C++.',

    'testi.label':'ماذا يقولون','testi.title':'آراء وشهادات',
    'testi1.text':'"أحمد طالب مجتهد جداً يُظهر تفكيراً تحليلياً استثنائياً. كان عمله على مشاريع تعلم الآلة خلال الدورة من بين أكثر الأعمال شمولاً ودقة التي رأيتها."',
    'testi1.name':'د. [اسم المشرف]','testi1.role':'مدرب تعلم الآلة — NTI',
    'testi2.text':'"خلال تدريبه في ماسبيرو، أظهر أحمد مبادرة رائعة وفهماً قوياً لأساسيات أنظمة البث. كان حريصاً على التعلم وأسهم بشكل فعّال في الفريق."',
    'testi2.name':'م. [اسم المشرف]','testi2.role':'مهندس أول — ماسبيرو',
    'testi3.text':'"أحمد عضو موثوق ومتعاون في فرعنا في IEEE. يجلب طاقة ومعرفة تقنية لكل ورشة ومشروع يشارك فيه."',
    'testi3.name':'[قائد فرع IEEE]','testi3.role':'فرع IEEE الطلابي — NUB',
    'testi.note':'* أسماء الشهادات هي عناصر نائبة — استبدلها بمراجع حقيقية عند الطلب.',

    'contact.label':'تواصل','contact.title':'لنتحدث',
    'contact.intro':'هل لديك مشروع أو تعاون أو فرصة؟ يسعدني سماعك. تواصل عبر أي قناة أدناه أو املأ النموذج.',
    'social.github':'ملف GitHub',
    'form.name':'الاسم','form.namePlaceholder':'اسمك الكامل',
    'form.email':'البريد الإلكتروني','form.emailPlaceholder':'بريدك@email.com',
    'form.subject':'الموضوع','form.subjectPlaceholder':'عن ماذا يتحدث الأمر؟',
    'form.message':'الرسالة','form.messagePlaceholder':'اكتب رسالتك هنا…',
    'form.send':'إرسال الرسالة ←',
    'form.success':'✓ تم الإرسال! سأتواصل معك قريباً.',
    'form.error':'✕ يرجى ملء جميع الحقول.',
    'footer.rights':'جميع الحقوق محفوظة.','footer.made':'صُنع بـ ♥ وبرمجة خالصة.',
  }
};

/* ============================================================
   STATE
   ============================================================ */
let lang  = localStorage.getItem('portfolio-lang')  || 'en';
let theme = localStorage.getItem('portfolio-theme') || 'dark';

/* ============================================================
   HELPERS
   ============================================================ */
function applyLang(l) {
  const dict = T[l] || T.en;
  const html  = document.documentElement;
  html.lang = l;
  html.dir  = l === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = dict[el.getAttribute('data-i18n')];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const v = dict[el.getAttribute('data-i18n-placeholder')];
    if (v !== undefined) el.placeholder = v;
  });

  const lbl = document.getElementById('lang-label');
  if (lbl) lbl.textContent = l === 'ar' ? 'EN' : 'AR';

  localStorage.setItem('portfolio-lang', l);
  lang = l;
}

function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('portfolio-theme', t);
  theme = t;
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Apply saved preferences
  applyTheme(theme);
  applyLang(lang);

  // Footer year
  const yr = document.getElementById('footer-year');
  if (yr) yr.textContent = new Date().getFullYear();

  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  });

  // Language toggle
  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    applyLang(lang === 'en' ? 'ar' : 'en');
  });

  // Mobile hamburger
  const burger = document.getElementById('nav-hamburger');
  const menu   = document.getElementById('mobile-menu');
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('open', open);
      menu.setAttribute('aria-hidden', String(!open));
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
    }));
  }

  // Sticky header
  const hdr = document.getElementById('site-header');
  if (hdr) {
    const onS = () => hdr.classList.toggle('scrolled', scrollY > 20);
    window.addEventListener('scroll', onS, { passive: true });
    onS();
  }

  // Scroll reveal
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
      { threshold: 0.11, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach(el => obs.observe(el));
  } else {
    items.forEach(el => el.classList.add('visible'));
  }

  // Back to top
  const btt = document.getElementById('back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => btt.classList.toggle('visible', scrollY > 400), { passive: true });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Contact form feedback
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const dict = T[lang] || T.en;
      form.querySelector('.form-feedback')?.remove();
      const fb = document.createElement('p');
      fb.className = 'form-feedback';
      const allFilled = ['name','email','subject','message'].every(id => form.querySelector(`#${id}`)?.value.trim());
      if (!allFilled) {
        fb.textContent = dict['form.error'];
        fb.style.cssText = 'color:#ff6b6b;font-size:.88rem;margin-top:.75rem';
      } else {
        fb.textContent = dict['form.success'];
        fb.style.cssText = 'color:var(--accent);font-size:.88rem;margin-top:.75rem';
        form.reset();
      }
      form.appendChild(fb);
    });
  }
});
