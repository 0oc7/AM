/* ═══════════════════════════════════════════════════════════
   WEDDING INVITATION — script.js
   Bilingual (Arabic / English) + Full i18n System
   ═══════════════════════════════════════════════════════════ */

'use strict';

const API_BASE = 'http://localhost:3000';

/* ══════════════════════════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════════════════════════ */
const translations = {
  en: {
    // Navbar
    'nav.families':  'The Families',
    'nav.couple':    'The Couple',
    'nav.countdown': 'Countdown',
    'nav.location':  'Location',
    'nav.rsvp':      'RSVP',
    'nav.guestbook': 'Wishes',

    // Hero
    'hero.eyebrow':    'Wedding Invitation · دعوة زفاف',
    'hero.quranTrans': '"And of His signs is that He created for you mates from among yourselves" — Ar-Rum: 21',
    'hero.brideName':  'Layla',
    'hero.ampersand':  '&',
    'hero.groomName':  'Karim',
    'hero.tagline':    'Together Forever · إلى الأبد معاً',
    'hero.date':       '✦   June 14, 2026   ✦',
    'hero.scroll':     'scroll',

    // Families
    'families.eyebrow':       'With the blessings of',
    'families.title':         'The Families',
    'families.sub':           'Two families, one beautiful beginning',
    'families.bride.role':    "Bride's Family",
    'families.bride.parents': 'Mr. Ahmed Al-Hassan &',
    'families.bride.parents2':'Mrs. Fatima Al-Hassan',
    'families.bride.name':    'Layla',
    'families.center.and':    '&',
    'families.center.invite': 'joyfully invite you',
    'families.groom.role':    "Groom's Family",
    'families.groom.parents': 'Mr. Omar Al-Rashidi &',
    'families.groom.parents2':'Mrs. Nadia Al-Rashidi',
    'families.groom.name':    'Karim',

    // Couple
    'couple.eyebrow':       'The Happy Couple',
    'couple.titleBride':    'Layla',
    'couple.titleAmp':      '&',
    'couple.titleGroom':    'Karim',
    'couple.bride.role':    'The Bride',
    'couple.bride.name':    'Layla',
    'couple.bride.lastname':'Al-Hassan',
    'couple.bride.family':  'Daughter of Ahmed & Fatima Al-Hassan',
    'couple.bride.bio':     'A soul as graceful as her smile, Layla brings joy, warmth, and a love of art and literature to every room she enters. Today she begins her most beautiful chapter.',
    'couple.groom.role':    'The Groom',
    'couple.groom.name':    'Karim',
    'couple.groom.lastname':'Al-Rashidi',
    'couple.groom.family':  'Son of Omar & Nadia Al-Rashidi',
    'couple.groom.bio':     "Kind-hearted and steadfast, Karim carries a quiet strength that complements Layla's spirit perfectly. With her by his side, he builds not just a home, but a lifelong love story.",

    // Countdown
    'countdown.eyebrow': 'The Big Day Is Coming',
    'countdown.heading': 'Counting Every Moment…',
    'countdown.days':    'Days',
    'countdown.hours':   'Hours',
    'countdown.minutes': 'Minutes',
    'countdown.seconds': 'Seconds',

    // Location
    'location.eyebrow': 'You Are Invited',
    'location.title':   'Location & Venue',
    'location.sub':     "Join us at an evening you'll always remember",
    'venue.name':        'The Grand Palace Ballroom',
    'venue.address':     '12 Nile Corniche Street, Garden City, Cairo, Egypt',
    'venue.date':        'Sunday, June 14, 2026',
    'venue.time':        'Doors open at 7:00 PM · Ceremony at 8:00 PM',
    'venue.dresscode':   'Black Tie Optional',
    'venue.dresscodeSub':'Dinner, dancing & celebrations to follow the ceremony',
    'venue.parking':     'Complementary Valet Parking',
    'venue.parkingSub':  'Available at the main entrance on Nile Corniche',

    // RSVP
    'rsvp.eyebrow':           'Kindly Reply By May 1st, 2026',
    'rsvp.title':             'Confirm Your Attendance',
    'rsvp.sub':               'Your presence is our greatest gift',
    'rsvp.name.label':        'Full Name *',
    'rsvp.name.placeholder':  'Your full name',
    'rsvp.phone.label':       'Phone Number',
    'rsvp.phone.placeholder': '+20 100 000 0000',
    'rsvp.attend.label':      'Will you be attending? *',
    'rsvp.attend.yes':        '🎉   Joyfully Accept',
    'rsvp.attend.no':         '😔   Regretfully Decline',
    'rsvp.companions.label':  'Number of Companions',
    'rsvp.companions.0':      'Just me',
    'rsvp.companions.1':      '+ 1 companion',
    'rsvp.companions.2':      '+ 2 companions',
    'rsvp.companions.3':      '+ 3 companions',
    'rsvp.companions.4':      '+ 4 companions',
    'rsvp.dietary.label':     'Dietary Notes',
    'rsvp.dietary.placeholder':'Any dietary requirements?',
    'rsvp.submit':            'Send RSVP ✦',

    // Form feedback messages
    'rsvp.err.required':    'Please fill in your name and attendance preference.',
    'rsvp.err.server':      'Something went wrong. Please try again.',
    'rsvp.err.connection':  'Could not connect to the server. Please try again later.',
    'gb.err.required':      'Please enter your name and a message.',
    'gb.err.server':        'Something went wrong. Please try again.',
    'gb.err.connection':    'Could not connect to the server. Please try again later.',

    // Guestbook
    'guestbook.eyebrow':       'Leave Your Wishes',
    'guestbook.title':         'A Message to the Couple',
    'guestbook.sub':           'Your words will be cherished forever',
    'guestbook.notice.title':  'Completely Private',
    'guestbook.notice.text':   'Your message will be sent directly and privately to Layla & Karim only. It will not be displayed publicly on this page.',
    'guestbook.name.label':    'Your Name *',
    'guestbook.name.placeholder':'Your name',
    'guestbook.msg.label':     'Your Congratulatory Message *',
    'guestbook.msg.placeholder':'Write your warm wishes, blessings, or a personal message to the couple…',
    'guestbook.submit':        'Send Private Message 💌',

    // Audio
    'audio.title':  'أخيران',
    'audio.artist': 'محمود العسيلي',

    // Footer
    'footer.brideName': 'Layla',
    'footer.amp':       '&',
    'footer.groomName': 'Karim',
    'footer.date':      'June 14, 2026',
    'footer.quote':     '"The best of you are those who are best to their spouses."',
    'footer.copy':      'Made with love for Layla Al-Hassan & Karim Al-Rashidi · All rights reserved © 2026',

    // Lang toggle label (what to show when currently in this lang)
    'lang.switchLabel': 'ع',
  },

  ar: {
    // Navbar
    'nav.families':  'الأسرة',
    'nav.couple':    'العروسان',
    'nav.countdown': 'العد التنازلي',
    'nav.location':  'المكان',
    'nav.rsvp':      'تأكيد الحضور',
    'nav.guestbook': 'تهنئة',

    // Hero
    'hero.eyebrow':    'دعوة زفاف · Wedding Invitation',
    'hero.quranTrans': '« وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا » — الروم: ٢١',
    'hero.brideName':  'ليلى',
    'hero.ampersand':  'و',
    'hero.groomName':  'كريم',
    'hero.tagline':    'إلى الأبد معاً · Together Forever',
    'hero.date':       '✦   ١٤ يونيو ٢٠٢٦   ✦',
    'hero.scroll':     'تمرير',

    // Families
    'families.eyebrow':        'بمباركة ودعاء',
    'families.title':          'العائلتان الكريمتان',
    'families.sub':            'عائلتان، وبداية جميلة واحدة',
    'families.bride.role':     'عائلة العروس',
    'families.bride.parents':  'المحترم أحمد الحسن وحرمه',
    'families.bride.parents2': 'الفاضلة فاطمة الحسن',
    'families.bride.name':     'ليلى',
    'families.center.and':     '&',
    'families.center.invite':  'يتشرفان بدعوتكم',
    'families.groom.role':     'عائلة العريس',
    'families.groom.parents':  'المحترم عمر الرشيدي وحرمه',
    'families.groom.parents2': 'الفاضلة نادية الرشيدي',
    'families.groom.name':     'كريم',

    // Couple
    'couple.eyebrow':       'العروسان السعيدان',
    'couple.titleBride':    'ليلى',
    'couple.titleAmp':      'و',
    'couple.titleGroom':    'كريم',
    'couple.bride.role':    'العروس',
    'couple.bride.name':    'ليلى',
    'couple.bride.lastname':'الحسن',
    'couple.bride.family':  'كريمة الحاج أحمد وفاطمة الحسن',
    'couple.bride.bio':     'روح رقيقة كابتسامتها، تُضفي ليلى البهجة والدفء وحبّ الفن والأدب على كل مكان تحلّ فيه. واليوم تبدأ أجمل فصول حياتها.',
    'couple.groom.role':    'العريس',
    'couple.groom.name':    'كريم',
    'couple.groom.lastname':'الرشيدي',
    'couple.groom.family':  'نجل الحاج عمر ونادية الرشيدي',
    'couple.groom.bio':     'طيّب القلب وراسخ العزيمة، يحمل كريم قوةً هادئة تُكمل روح ليلى بامتياز. ومعها إلى جانبه، يبني بيتاً وقصة حب تدوم العمر.',

    // Countdown
    'countdown.eyebrow': 'اليوم الكبير يقترب',
    'countdown.heading': 'نعدّ كل لحظة…',
    'countdown.days':    'يوم',
    'countdown.hours':   'ساعة',
    'countdown.minutes': 'دقيقة',
    'countdown.seconds': 'ثانية',

    // Location
    'location.eyebrow': 'أنتم مدعوّون',
    'location.title':   'المكان والقاعة',
    'location.sub':     'انضموا إلينا في أمسية لن تُنسى',
    'venue.name':        'قاعة القصر الكبير',
    'venue.address':     '١٢ شارع كورنيش النيل، جاردن سيتي، القاهرة',
    'venue.date':        'الأحد، ١٤ يونيو ٢٠٢٦',
    'venue.time':        'تفتح الأبواب الساعة ٧ مساءً · مراسم الزفاف الساعة ٨ مساءً',
    'venue.dresscode':   'اللباس رسمي أو شبه رسمي',
    'venue.dresscodeSub':'يعقب المراسمَ عشاءٌ وأمسية راقصة احتفالية',
    'venue.parking':     'خدمة الفاليه المجانية',
    'venue.parkingSub':  'متاحة عند المدخل الرئيسي على كورنيش النيل',

    // RSVP
    'rsvp.eyebrow':           'يُرجى الرد بحلول ١ مايو ٢٠٢٦',
    'rsvp.title':             'تأكيد الحضور',
    'rsvp.sub':               'حضوركم هو أغلى هدية',
    'rsvp.name.label':        'الاسم الكامل *',
    'rsvp.name.placeholder':  'اسمك الكامل',
    'rsvp.phone.label':       'رقم الهاتف',
    'rsvp.phone.placeholder': '٠١٠٠ ٠٠٠ ٠٠٠٠',
    'rsvp.attend.label':      'هل ستحضر؟ *',
    'rsvp.attend.yes':        '🎉   أقبل بكل سرور',
    'rsvp.attend.no':         '😔   أعتذر بأسف',
    'rsvp.companions.label':  'عدد المرافقين',
    'rsvp.companions.0':      'بمفردي',
    'rsvp.companions.1':      '+ مرافق واحد',
    'rsvp.companions.2':      '+ مرافقان',
    'rsvp.companions.3':      '+ ثلاثة مرافقين',
    'rsvp.companions.4':      '+ أربعة مرافقين',
    'rsvp.dietary.label':     'ملاحظات غذائية',
    'rsvp.dietary.placeholder':'هل لديك متطلبات غذائية خاصة؟',
    'rsvp.submit':            'إرسال التأكيد ✦',

    // Form feedback
    'rsvp.err.required':   'يرجى إدخال اسمك وتأكيد الحضور.',
    'rsvp.err.server':     'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    'rsvp.err.connection': 'تعذّر الاتصال بالخادم. يرجى المحاولة لاحقاً.',
    'gb.err.required':     'يرجى إدخال اسمك ورسالتك.',
    'gb.err.server':       'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
    'gb.err.connection':   'تعذّر الاتصال بالخادم. يرجى المحاولة لاحقاً.',

    // Guestbook
    'guestbook.eyebrow':        'اتركوا تهنئتكم',
    'guestbook.title':          'رسالة إلى العروسَين',
    'guestbook.sub':            'كلماتكم ستبقى في القلب للأبد',
    'guestbook.notice.title':   'خاصة تماماً',
    'guestbook.notice.text':    'رسالتك ستُرسَل مباشرةً وبشكل خاص إلى ليلى وكريم فقط، ولن تُعرَض علناً على هذه الصفحة.',
    'guestbook.name.label':     'اسمك *',
    'guestbook.name.placeholder':'اسمك',
    'guestbook.msg.label':      'رسالة التهنئة *',
    'guestbook.msg.placeholder':'اكتب تهنئتك أو دعاءك أو رسالة شخصية للعروسَين…',
    'guestbook.submit':         'إرسال الرسالة الخاصة 💌',

    // Audio
    'audio.title':  'أخيران',
    'audio.artist': 'محمود العسيلي',

    // Footer
    'footer.brideName': 'ليلى',
    'footer.amp':       'و',
    'footer.groomName': 'كريم',
    'footer.date':      '١٤ يونيو ٢٠٢٦',
    'footer.quote':     '« خيركم خيركم لأهله »',
    'footer.copy':      'صُنع بمحبة لليلى الحسن وكريم الرشيدي · جميع الحقوق محفوظة © ٢٠٢٦',

    // Lang toggle label
    'lang.switchLabel': 'EN',
  },
};

/* ══════════════════════════════════════════════════════════
   i18n ENGINE
══════════════════════════════════════════════════════════ */
let currentLang = localStorage.getItem('wedding-lang') || 'en';

function t(key) {
  return translations[currentLang]?.[key] ?? translations['en']?.[key] ?? key;
}

function applyLang(lang) {
  currentLang = lang;
  const isRTL = lang === 'ar';

  // 1 — html attributes
  document.documentElement.lang = lang;
  document.documentElement.dir  = isRTL ? 'rtl' : 'ltr';

  // 2 — Update all data-i18n text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = translations[lang]?.[key];
    if (val !== undefined) el.textContent = val;
  });

  // 3 — Update placeholder attributes
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = translations[lang]?.[key];
    if (val !== undefined) el.placeholder = val;
  });

  // 4 — Language toggle button shows opposite language
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    const label = translations[lang]?.['lang.switchLabel'] ?? (lang === 'ar' ? 'EN' : 'ع');
    langBtn.textContent = label;
    langBtn.setAttribute('aria-label', isRTL ? 'Switch to English' : 'Switch to Arabic');
  }

  // 5 — RSVP button original text (for loading state)
  const rsvpBtn = document.getElementById('rsvp-submit');
  if (rsvpBtn) rsvpBtn.dataset.originalText = translations[lang]?.['rsvp.submit'] ?? 'Send RSVP ✦';

  const gbBtn = document.getElementById('guestbook-submit');
  if (gbBtn) gbBtn.dataset.originalText = translations[lang]?.['guestbook.submit'] ?? 'Send Private Message 💌';

  // 6 — Save preference
  localStorage.setItem('wedding-lang', lang);
}

function initI18n() {
  applyLang(currentLang);

  document.getElementById('lang-toggle')?.addEventListener('click', () => {
    const next = currentLang === 'en' ? 'ar' : 'en';
    // Animate transition
    document.body.style.transition = 'opacity 0.2s ease';
    document.body.style.opacity = '0.7';
    setTimeout(() => {
      applyLang(next);
      document.body.style.opacity = '1';
    }, 200);
  });
}

/* ══════════════════════════════════════════════════════════
   PAGE INIT
══════════════════════════════════════════════════════════ */
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 600);

  initI18n();
  initNavbar();
  initScrollReveal();
  initCountdown();
  initPetals();
  initAudioPlayer();
  initForms();
  initTutorial();
});

/* ══════════════════════════════════════════════════════════
   STICKY NAVBAR
══════════════════════════════════════════════════════════ */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  toggle?.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* ══════════════════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════════════════ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════════════════
   COUNTDOWN TIMER
══════════════════════════════════════════════════════════ */
function initCountdown() {
  // Wedding: June 14, 2026 at 20:00 Cairo (UTC+3)
  const weddingDate = new Date('2026-06-14T20:00:00+03:00');

  const els = {
    days:    document.getElementById('cd-days'),
    hours:   document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
  };

  const pad = (n, len = 2) => String(Math.max(0, n)).padStart(len, '0');

  function pulse(el) {
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
  }

  let prev = { days: -1, hours: -1, minutes: -1, seconds: -1 };

  function tick() {
    const diff = weddingDate - new Date();
    if (diff <= 0) {
      Object.values(els).forEach(el => { if (el) el.textContent = '00'; });
      return;
    }

    const days    = Math.floor(diff / 86400000);
    const hours   = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000)  / 60000);
    const seconds = Math.floor((diff % 60000)    / 1000);

    if (days    !== prev.days)    { if (els.days)    { els.days.textContent    = pad(days, 3); pulse(els.days);    } }
    if (hours   !== prev.hours)   { if (els.hours)   { els.hours.textContent   = pad(hours);   pulse(els.hours);   } }
    if (minutes !== prev.minutes) { if (els.minutes) { els.minutes.textContent = pad(minutes); pulse(els.minutes); } }
    if (seconds !== prev.seconds) { if (els.seconds) { els.seconds.textContent = pad(seconds); pulse(els.seconds); } }

    prev = { days, hours, minutes, seconds };
  }

  tick();
  setInterval(tick, 1000);
}

/* ══════════════════════════════════════════════════════════
   ROSE PETAL CANVAS
══════════════════════════════════════════════════════════ */
function initPetals() {
  const canvas = document.getElementById('petals-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height, petals;

  const PETAL_COUNT = 28;
  const COLORS = [
    'rgba(215,180,185,0.55)',
    'rgba(197,140,150,0.45)',
    'rgba(232,205,210,0.5)',
    'rgba(255,230,235,0.4)',
  ];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  }

  const newPetal = () => ({
    x:          Math.random() * width,
    y:          Math.random() * -height,
    size:       Math.random() * 12 + 6,
    speedY:     Math.random() * 1.2 + 0.4,
    speedX:     (Math.random() - 0.5) * 0.6,
    rot:        Math.random() * Math.PI * 2,
    rotSpeed:   (Math.random() - 0.5) * 0.025,
    color:      COLORS[Math.floor(Math.random() * COLORS.length)],
    opacity:    Math.random() * 0.4 + 0.3,
    wobble:     Math.random() * Math.PI * 2,
    wobbleSpeed:Math.random() * 0.015 + 0.005,
  });

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle   = p.color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(p.size * 0.5, -p.size * 0.8, p.size, -p.size * 0.4, 0, p.size);
    ctx.bezierCurveTo(-p.size, -p.size * 0.4, -p.size * 0.5, -p.size * 0.8, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    petals.forEach(p => {
      p.wobble += p.wobbleSpeed;
      p.x += p.speedX + Math.sin(p.wobble) * 0.5;
      p.y += p.speedY;
      p.rot += p.rotSpeed;
      if (p.y > height + 20) Object.assign(p, newPetal(), { y: -20, x: Math.random() * width });
      drawPetal(p);
    });
    requestAnimationFrame(animate);
  }

  resize();
  petals = Array.from({ length: PETAL_COUNT }, () => ({ ...newPetal(), y: Math.random() * height }));
  window.addEventListener('resize', resize, { passive: true });
  animate();
}

/* ══════════════════════════════════════════════════════════
   AUDIO PLAYER — YouTube IFrame API
   Video: "وأخيراً" - Mahmoud El Esseily  (GMihmMfeazY)
══════════════════════════════════════════════════════════ */
let ytPlayer      = null;
let ytReady       = false;
let ytPlayPending = false;
let isPlaying     = false;

// YouTube IFrame API callback (called globally by the API)
window.onYouTubeIframeAPIReady = function () {
  ytReady = true;
  ytPlayer = new YT.Player('yt-player', {
    height: '0',
    width:  '0',
    videoId: 'GMihmMfeazY',
    playerVars: {
      autoplay:       0,
      controls:       0,
      loop:           1,
      playlist:      'GMihmMfeazY',
      rel:            0,
      modestbranding: 1,
    },
    events: {
      onReady: (e) => {
        const vol = parseFloat(document.getElementById('audio-volume')?.value ?? 0.5);
        e.target.setVolume(Math.round(vol * 100));
        if (ytPlayPending) { e.target.playVideo(); ytPlayPending = false; }
      },
      onStateChange: (e) => {
        const playing = e.data === YT.PlayerState.PLAYING;
        setAudioState(playing);
      },
      onError: () => {
        console.warn('[Audio] YouTube playback error — check network/region.');
      },
    },
  });
};

function setAudioState(playing) {
  isPlaying = playing;
  const icon   = document.getElementById('audio-icon');
  const player = document.getElementById('audio-player');
  if (icon)   icon.textContent = playing ? '⏸' : '▶';
  if (player) player.classList.toggle('playing', playing);
  document.getElementById('audio-toggle')?.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
}

function initAudioPlayer() {
  const toggleBtn = document.getElementById('audio-toggle');
  const volSlider = document.getElementById('audio-volume');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    if (!ytReady || !ytPlayer) return;
    if (isPlaying) {
      ytPlayer.pauseVideo();
    } else {
      ytPlayer.playVideo();
    }
  });

  volSlider?.addEventListener('input', () => {
    const vol = Math.round(parseFloat(volSlider.value) * 100);
    if (ytPlayer?.setVolume) ytPlayer.setVolume(vol);
  });

  // Auto-play on first user gesture
  let tried = false;
  const tryPlay = () => {
    if (tried) return;
    tried = true;
    if (!ytReady || !ytPlayer) { ytPlayPending = true; return; }
    ytPlayer.playVideo();
  };
  ['click', 'touchstart', 'keydown'].forEach(ev =>
    document.addEventListener(ev, tryPlay, { once: true })
  );
}

/* ══════════════════════════════════════════════════════════
   TUTORIAL / ONBOARDING SYSTEM
══════════════════════════════════════════════════════════ */
function initTutorial() {
  // Don't show if user already dismissed
  if (localStorage.getItem('wedding-tour-done') === '1') return;

  const tutSteps = {
    en: [
      {
        icon: '🌹',
        title: "Welcome to Layla & Karim's Wedding",
        body:  "This page is your digital invitation. Scroll down to explore all sections — from the couple's story to the RSVP form.",
        target: null,
        next: 'Explore →',
      },
      {
        icon: '🌍',
        title: 'Switch Language',
        body:  'Tap the «ع» button in the top-right corner to switch between Arabic and English at any time.',
        target: '#lang-toggle',
        tooltip: 'Switch language here',
        next: 'Got it →',
      },
      {
        icon: '🎵',
        title: 'Background Music',
        body:  "Tap the ▶ play button in the bottom corner to play «أخيران» by Mahmoud El Esseily — the couple's special song.",
        target: '#audio-player',
        tooltip: 'Play the song here',
        next: 'Nice! →',
      },
      {
        icon: '⏳',
        title: 'Countdown to the Big Day',
        body:  'The live timer counts down every second until June 14, 2026 — the wedding day!',
        target: '#countdown',
        tooltip: 'Watch the countdown',
        next: 'Next →',
      },
      {
        icon: '✅',
        title: 'Confirm Your Attendance',
        body:  "Please fill out the RSVP form to let the couple know you're coming. Kindly reply before May 1st, 2026.",
        target: '#rsvp',
        tooltip: 'RSVP here',
        next: 'Next →',
      },
      {
        icon: '💌',
        title: 'Leave a Private Message',
        body:  'Write your congratulations in the Guestbook. Your message is sent privately and only Layla & Karim will see it.',
        target: '#guestbook',
        tooltip: 'Write your wishes here',
        next: 'Done ✓',
      },
    ],
    ar: [
      {
        icon: '🌹',
        title: 'مرحباً في دعوة ليلى وكريم',
        body:  'هذه صفحتك الرقمية لحفل الزفاف. مرّر للأسفل لاستكشاف جميع الأقسام — من قصة العروسَين حتى تأكيد الحضور.',
        target: null,
        next: 'استكشف →',
      },
      {
        icon: '🌍',
        title: 'تبديل اللغة',
        body:  'انقر على زر «EN» في أعلى الصفحة للتبديل بين العربية والإنجليزية في أي وقت.',
        target: '#lang-toggle',
        tooltip: 'بدّل اللغة من هنا',
        next: 'فهمت →',
      },
      {
        icon: '🎵',
        title: 'الموسيقى الخلفية',
        body:  'اضغط على زر ▶ في الزاوية لتشغيل أغنية «وأخيراً» لمحمود العسيلي — الأغنية المختارة من العروسَين.',
        target: '#audio-player',
        tooltip: 'شغّل الأغنية من هنا',
        next: 'رائع! →',
      },
      {
        icon: '⏳',
        title: 'العد التنازلي لليوم الكبير',
        body:  'المؤقت يعدّ كل ثانية حتى ١٤ يونيو ٢٠٢٦ — يوم حفل الزفاف!',
        target: '#countdown',
        tooltip: 'تابع العد التنازلي',
        next: 'التالي →',
      },
      {
        icon: '✅',
        title: 'تأكيد حضورك',
        body:  'يرجى ملء استمارة تأكيد الحضور لإعلام العروسَين بمجيئك. يُرجى الرد قبل ١ مايو ٢٠٢٦.',
        target: '#rsvp',
        tooltip: 'أكّد حضورك هنا',
        next: 'التالي →',
      },
      {
        icon: '💌',
        title: 'اترك رسالة خاصة',
        body:  'اكتب تهنئتك في سجل الضيوف. رسالتك ستُرسَل بشكل خاص ولن يراها إلا ليلى وكريم.',
        target: '#guestbook',
        tooltip: 'اكتب تهنئتك هنا',
        next: 'تم ✓',
      },
    ],
  };

  const overlay   = document.getElementById('tutorial-overlay');
  const card      = document.getElementById('tut-card');
  const stepsEl   = document.getElementById('tut-steps');
  const iconEl    = document.getElementById('tut-icon');
  const titleEl   = document.getElementById('tut-title');
  const bodyEl    = document.getElementById('tut-body');
  const nextBtn   = document.getElementById('tut-next');
  const skipBtn   = document.getElementById('tut-skip');
  const spotlight = document.getElementById('tut-spotlight');
  const tooltip   = document.getElementById('tut-tooltip');

  if (!overlay) return;

  let step = 0;

  function getSteps() {
    return tutSteps[currentLang] || tutSteps.en;
  }

  function buildDots(total) {
    stepsEl.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const d = document.createElement('div');
      d.className = 'tut-dot';
      stepsEl.appendChild(d);
    }
  }

  function updateDots(current, total) {
    const dots = stepsEl.querySelectorAll('.tut-dot');
    dots.forEach((d, i) => {
      d.className = 'tut-dot' + (i === current ? ' active' : i < current ? ' done' : '');
    });
  }

  function positionSpotlight(el) {
    if (!el) {
      spotlight.classList.remove('visible');
      tooltip.classList.remove('visible');
      return;
    }
    const rect = el.getBoundingClientRect();
    const pad  = 16;
    spotlight.style.left   = (rect.left - pad) + 'px';
    spotlight.style.top    = (rect.top  - pad) + 'px';
    spotlight.style.width  = (rect.width  + pad * 2) + 'px';
    spotlight.style.height = (rect.height + pad * 2) + 'px';
    spotlight.style.borderRadius = window.getComputedStyle(el).borderRadius || '12px';
    spotlight.classList.add('visible');
  }

  function showTooltip(text, targetEl) {
    if (!text || !targetEl) { tooltip.classList.remove('visible'); return; }
    const rect  = targetEl.getBoundingClientRect();
    tooltip.textContent = text;
    tooltip.classList.remove('below', 'visible');

    // Position above or below
    const below = rect.top < 150;
    if (below) {
      tooltip.style.top  = (rect.bottom + 12) + 'px';
      tooltip.style.left = rect.left + 'px';
      tooltip.classList.add('below');
    } else {
      tooltip.style.top  = (rect.top - 46) + 'px';
      tooltip.style.left = rect.left + 'px';
    }
    requestAnimationFrame(() => tooltip.classList.add('visible'));
  }

  function showStep(idx) {
    const steps = getSteps();
    const s = steps[idx];
    if (!s) { closeTutorial(); return; }

    // Animate card out then in
    card.style.opacity = '0';
    card.style.transform = 'translateX(-50%) translateY(10px)';

    setTimeout(() => {
      iconEl.textContent  = s.icon;
      titleEl.textContent = s.title;
      bodyEl.textContent  = s.body;
      nextBtn.textContent = s.next || 'Next →';
      skipBtn.textContent = currentLang === 'ar' ? 'تخطّي' : 'Skip';

      updateDots(idx, steps.length);

      // Scroll target into view & spotlight it
      let targetEl = s.target ? document.querySelector(s.target) : null;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
          positionSpotlight(targetEl);
          showTooltip(s.tooltip, targetEl);
        }, 500);
      } else {
        positionSpotlight(null);
        tooltip.classList.remove('visible');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // Fade card back in
      requestAnimationFrame(() => {
        card.style.transition = 'opacity 0.35s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
        card.style.opacity   = '1';
        card.style.transform = 'translateX(-50%) translateY(0)';
      });
    }, 200);
  }

  function closeTutorial() {
    overlay.classList.remove('active');
    spotlight.classList.remove('visible');
    tooltip.classList.remove('visible');
    setTimeout(() => overlay.classList.add('hidden'), 500);
    localStorage.setItem('wedding-tour-done', '1');
    document.body.style.overflow = '';
  }

  // Init
  const steps = getSteps();
  buildDots(steps.length);
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(() => showStep(0), 300);

  nextBtn.addEventListener('click', () => {
    step++;
    if (step >= getSteps().length) { closeTutorial(); return; }
    showStep(step);
  });

  skipBtn.addEventListener('click', () => closeTutorial());

  // Close on backdrop click
  document.querySelector('.tut-backdrop')?.addEventListener('click', () => closeTutorial());

  // Re-run tour button (can be triggered from anywhere)
  window.startTour = () => {
    step = 0;
    const steps = getSteps();
    buildDots(steps.length);
    overlay.classList.remove('hidden');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(() => showStep(0), 300);
  };
}

/* ══════════════════════════════════════════════════════════
   FORM UTILITIES
══════════════════════════════════════════════════════════ */
function showFeedback(el, type, key) {
  el.className = `form-feedback ${type}`;
  el.textContent = t(key);
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function setLoading(btn, loading) {
  btn.disabled = loading;
  const spanEl = btn.querySelector('span');
  if (spanEl) {
    spanEl.textContent = loading
      ? (currentLang === 'ar' ? 'جارٍ الإرسال…' : 'Sending…')
      : (btn.dataset.originalText || spanEl.textContent);
  }
}

/* ══════════════════════════════════════════════════════════
   FORMS
══════════════════════════════════════════════════════════ */
function initForms() {
  /* ── RSVP ── */
  const rsvpForm     = document.getElementById('rsvp-form');
  const rsvpSubmit   = document.getElementById('rsvp-submit');
  const rsvpFeedback = document.getElementById('rsvp-feedback');

  if (rsvpSubmit) rsvpSubmit.dataset.originalText = t('rsvp.submit');

  rsvpForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(rsvpForm);
    const name      = fd.get('name')?.trim();
    const attending = fd.get('attending');

    if (!name || !attending) {
      showFeedback(rsvpFeedback, 'error', 'rsvp.err.required');
      return;
    }

    setLoading(rsvpSubmit, true);
    try {
      const res  = await fetch(`${API_BASE}/api/rsvp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone:      fd.get('phone')?.trim() || '',
          attending,
          companions: parseInt(fd.get('companions')) || 0,
          dietary:    fd.get('dietary')?.trim() || '',
        }),
      });
      const data = await res.json();
      if (data.success) {
        rsvpFeedback.className = 'form-feedback success';
        rsvpFeedback.textContent = data.message;
        rsvpFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        rsvpForm.reset();
      } else {
        showFeedback(rsvpFeedback, 'error', 'rsvp.err.server');
      }
    } catch {
      showFeedback(rsvpFeedback, 'error', 'rsvp.err.connection');
    } finally {
      setLoading(rsvpSubmit, false);
    }
  });

  /* ── GUESTBOOK ── */
  const gbForm     = document.getElementById('guestbook-form');
  const gbSubmit   = document.getElementById('guestbook-submit');
  const gbFeedback = document.getElementById('guestbook-feedback');

  if (gbSubmit) gbSubmit.dataset.originalText = t('guestbook.submit');

  gbForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name    = document.getElementById('guest-name')?.value.trim();
    const message = document.getElementById('guest-message')?.value.trim();

    if (!name || !message) {
      showFeedback(gbFeedback, 'error', 'gb.err.required');
      return;
    }

    setLoading(gbSubmit, true);
    try {
      const res  = await fetch(`${API_BASE}/api/guestbook`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message }),
      });
      const data = await res.json();
      if (data.success) {
        gbFeedback.className = 'form-feedback success';
        gbFeedback.textContent = data.message;
        gbFeedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        gbForm.reset();
      } else {
        showFeedback(gbFeedback, 'error', 'gb.err.server');
      }
    } catch {
      showFeedback(gbFeedback, 'error', 'gb.err.connection');
    } finally {
      setLoading(gbSubmit, false);
    }
  });
}
