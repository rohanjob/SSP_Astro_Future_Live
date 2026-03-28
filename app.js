// ===== DATA =====
const ZODIAC_SIGNS = [
  { name: 'Aries', icon: '♈', dates: 'Mar 21 - Apr 19', element: 'Fire', ruler: 'Mars', lucky: '9, 18, 27', color: 'Red' },
  { name: 'Taurus', icon: '♉', dates: 'Apr 20 - May 20', element: 'Earth', ruler: 'Venus', lucky: '6, 15, 24', color: 'Green' },
  { name: 'Gemini', icon: '♊', dates: 'May 21 - Jun 20', element: 'Air', ruler: 'Mercury', lucky: '5, 14, 23', color: 'Yellow' },
  { name: 'Cancer', icon: '♋', dates: 'Jun 21 - Jul 22', element: 'Water', ruler: 'Moon', lucky: '2, 11, 20', color: 'Silver' },
  { name: 'Leo', icon: '♌', dates: 'Jul 23 - Aug 22', element: 'Fire', ruler: 'Sun', lucky: '1, 10, 19', color: 'Gold' },
  { name: 'Virgo', icon: '♍', dates: 'Aug 23 - Sep 22', element: 'Earth', ruler: 'Mercury', lucky: '5, 14, 23', color: 'Brown' },
  { name: 'Libra', icon: '♎', dates: 'Sep 23 - Oct 22', element: 'Air', ruler: 'Venus', lucky: '6, 15, 24', color: 'Pink' },
  { name: 'Scorpio', icon: '♏', dates: 'Oct 23 - Nov 21', element: 'Water', ruler: 'Mars', lucky: '9, 18, 27', color: 'Crimson' },
  { name: 'Sagittarius', icon: '♐', dates: 'Nov 22 - Dec 21', element: 'Fire', ruler: 'Jupiter', lucky: '3, 12, 21', color: 'Purple' },
  { name: 'Capricorn', icon: '♑', dates: 'Dec 22 - Jan 19', element: 'Earth', ruler: 'Saturn', lucky: '8, 17, 26', color: 'Black' },
  { name: 'Aquarius', icon: '♒', dates: 'Jan 20 - Feb 18', element: 'Air', ruler: 'Saturn', lucky: '8, 17, 26', color: 'Blue' },
  { name: 'Pisces', icon: '♓', dates: 'Feb 19 - Mar 20', element: 'Water', ruler: 'Jupiter', lucky: '3, 12, 21', color: 'Sea Green' }
];

const HOROSCOPE_DATA = {
  daily: {
    Aries: "Today brings a surge of energy and confidence. Mars empowers you to take bold decisions. Career prospects look promising — a new opportunity may knock at your door. Love life sparkles with romance; plan a surprise for your partner. Financial gains through past investments are indicated.",
    Taurus: "The Moon's gentle energy brings peace and stability. Focus on financial planning today. A creative project at work may gain recognition. Health remains good if you maintain routines. Romantic relationships deepen through heartfelt conversations.",
    Gemini: "Mercury's influence sharpens your communication skills. Networking brings valuable connections. Students may receive good news regarding results. Minor health issues may surface — stay hydrated. Travel plans firm up for the weekend.",
    Cancer: "Emotional sensitivity is heightened today. Family matters require attention and patience. Property-related matters progress favorably. Financial stability improves through careful budgeting. A nostalgic encounter brings joy.",
    Leo: "The Sun's powerful rays illuminate your path. Leadership opportunities arise at work. Creative endeavors bring applause and recognition. Romance is adventurous — try something new. Health is robust; maintain your exercise routine.",
    Virgo: "An analytical day ahead — perfect for important decisions. Work projects reach completion milestones. Health consciousness increases; consider dietary changes. A mentor figure may offer guidance. Financial discipline pays off today.",
    Libra: "Harmony and balance characterize your day. Partnerships — both personal and professional — flourish. Legal matters resolve in your favor. Artistic pursuits bring joy. Social gatherings provide networking opportunities.",
    Scorpio: "Transformation and depth define today's energy. Hidden truths may surface — handle with wisdom. Intimate relationships intensify. Research work yields breakthroughs. Financial recovery from past difficulties gains momentum.",
    Sagittarius: "Adventure calls! Jupiter blesses travel and learning. Educational pursuits show positive progress. A philosophical conversation inspires growth. Foreign connections prove beneficial. Optimism attracts positive opportunities.",
    Capricorn: "Discipline and structure lead to success today. Career ambitions take concrete shape. Authority figures notice your hard work. Long-term investments look favorable. Health improves through structured routines.",
    Aquarius: "Innovation and originality mark your day. Technology-related projects gain traction. Friendship circles expand with like-minded individuals. Humanitarian causes attract your attention. Unexpected financial gains surprise you.",
    Pisces: "Intuition runs deep today — trust your inner voice. Creative and spiritual activities bring fulfillment. Musical or artistic talents receive appreciation. Romantic connections feel soulful and deep. Health benefits from meditation and rest."
  }
};

const ASTROLOGERS = [
  { name: 'Acharya Vikram Sharma', specialty: 'Vedic Astrology, KP System', exp: '18 Years', rating: '4.9 ★★★★★', price: '₹15/min', languages: 'Hindi, English', status: 'online' },
  { name: 'Pandit Ravi Shankar', specialty: 'Kundli, Vastu, Remedies', exp: '22 Years', rating: '4.8 ★★★★★', price: '₹20/min', languages: 'Hindi, Sanskrit', status: 'online' },
  { name: 'Jyotishi Anita Devi', specialty: 'Tarot, Numerology', exp: '12 Years', rating: '4.9 ★★★★★', price: '₹12/min', languages: 'Hindi, English, Punjabi', status: 'online' },
  { name: 'Dr. Suresh Mishra', specialty: 'Lal Kitab, Palmistry', exp: '25 Years', rating: '4.7 ★★★★☆', price: '₹25/min', languages: 'Hindi, English', status: 'busy' },
  { name: 'Acharya Priya Gupta', specialty: 'Marriage, Career Guidance', exp: '15 Years', rating: '4.8 ★★★★★', price: '₹18/min', languages: 'Hindi, English, Marathi', status: 'online' },
  { name: 'Pandit Deepak Joshi', specialty: 'Vedic Yagya, Gemstones', exp: '20 Years', rating: '4.9 ★★★★★', price: '₹22/min', languages: 'Hindi, English', status: 'online' }
];

const TESTIMONIALS = [
  { stars: '★★★★★', quote: 'The Kundli analysis was incredibly accurate! Pandit Ravi Shankar predicted my job change perfectly. Highly recommended.', author: 'Rajesh Kumar', location: 'Delhi, India' },
  { stars: '★★★★★', quote: 'Best astrology platform I\'ve ever used. The matchmaking report helped our families make an informed decision. Thank you SSP Astro!', author: 'Priya Sharma', location: 'Mumbai, India' },
  { stars: '★★★★☆', quote: 'The gemstone recommendation worked wonders for my career. Within 3 months of wearing the suggested stone, I got promoted!', author: 'Amit Patel', location: 'Ahmedabad, India' },
  { stars: '★★★★★', quote: 'Acharya Anita\'s tarot reading was so precise. She predicted my relationship changes 6 months in advance. Amazing!', author: 'Sneha Reddy', location: 'Hyderabad, India' },
  { stars: '★★★★★', quote: 'The WhatsApp consultation feature is so convenient. I got my doubts resolved within minutes. Great service!', author: 'Vikram Singh', location: 'Jaipur, India' },
  { stars: '★★★★★', quote: 'Free kundli and horoscope features are very detailed. Much better than other astrology websites I have tried.', author: 'Meena Iyer', location: 'Chennai, India' }
];

const BLOG_POSTS = [
  { tag: 'Horoscope 2026', title: 'Year 2026 Predictions: What All 12 Zodiac Signs Can Expect', meta: 'Mar 25, 2026 • 8 min read', desc: 'Comprehensive yearly horoscope covering career, love, health and finance for every zodiac sign.' },
  { tag: 'Vedic Astrology', title: 'Understanding Mahadasha: How Planetary Periods Shape Your Life', meta: 'Mar 22, 2026 • 12 min read', desc: 'Deep dive into Vimshottari Dasha system and its impact on major life events.' },
  { tag: 'Remedies', title: 'Top 10 Powerful Vedic Remedies for Sade Sati Relief', meta: 'Mar 20, 2026 • 6 min read', desc: 'Effective mantras, yagyas, and gemstone remedies to mitigate Saturn\'s challenging transit.' },
  { tag: 'Gemstones', title: 'Complete Guide to Wearing Gemstones According to Your Birth Chart', meta: 'Mar 18, 2026 • 10 min read', desc: 'Learn which gemstone suits you best and the correct rituals for maximum benefit.' },
  { tag: 'Vastu', title: 'Vastu Tips for Home Office: Boost Productivity & Prosperity', meta: 'Mar 15, 2026 • 7 min read', desc: 'Scientific Vastu guidance for creating a harmonious and prosperous work-from-home setup.' },
  { tag: 'Panchang', title: 'Chaitra Navratri 2026: Dates, Muhurat & Spiritual Significance', meta: 'Mar 12, 2026 • 5 min read', desc: 'Complete guide to Navratri celebrations, auspicious timings, and worship rituals.' }
];

const CHATBOT_RESPONSES = {
  'daily horoscope': 'Please select your zodiac sign:\n♈ Aries | ♉ Taurus | ♊ Gemini | ♋ Cancer | ♌ Leo | ♍ Virgo | ♎ Libra | ♏ Scorpio | ♐ Sagittarius | ♑ Capricorn | ♒ Aquarius | ♓ Pisces\n\nOr visit our Horoscope page for detailed readings! 🌟',
  'free kundli': 'To generate your free Kundli, I\'ll need:\n📅 Date of Birth\n⏰ Time of Birth\n📍 Place of Birth\n\nVisit our Kundli page to generate your complete birth chart instantly! 📜\n\nOr I can redirect you to WhatsApp for a personalized consultation.',
  'talk to astrologer': 'We have 120+ verified expert astrologers available! 🧑‍💻\n\n📞 Call consultation: Starting ₹12/min\n💬 Chat consultation: Starting ₹10/min\n\nPopular experts:\n⭐ Acharya Vikram Sharma (Vedic)\n⭐ Jyotishi Anita Devi (Tarot)\n\nShall I redirect you to WhatsApp to book a session?',
  'match making': 'For Kundli Matching, I need details of both partners:\n\n👤 Partner 1: Name, DOB, TOB, POB\n👤 Partner 2: Name, DOB, TOB, POB\n\nWe check 36 Gunas, Mangal Dosha, Nadi Dosha & more!\n\nVisit our Match Making page or connect on WhatsApp for instant matching! 💑',
  'gemstones': 'We offer certified gemstones with lab reports! 💎\n\n🔴 Ruby (Manikya) - Sun\n🟢 Emerald (Panna) - Mercury\n🔵 Blue Sapphire (Neelam) - Saturn\n⚪ Pearl (Moti) - Moon\n🟡 Yellow Sapphire (Pukhraj) - Jupiter\n\nVisit our Shop for authentic gems at best prices!\n\nNeed a recommendation based on your chart? Connect on WhatsApp!',
  'default': 'Thank you for reaching out! 🙏\n\nI can help you with:\n🌟 Daily Horoscope\n📜 Free Kundli\n💑 Match Making\n🧑‍💻 Talk to Astrologer\n💎 Gemstones\n🏠 Vastu Consultation\n\nType any topic or tap a quick reply below!\n\nFor personalized consultation, I can redirect you to our WhatsApp expert.'
};

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initZodiacGrid();
  initAstrologers();
  initTestimonials();
  initBlogGrid();
  initChatbot();
  initScrollAnimations();
  initScrollTop();
  initCounterAnimation();
});

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      hamburger.classList.toggle('active');
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }
}

// ===== ZODIAC GRID =====
function initZodiacGrid() {
  const grid = document.getElementById('zodiacGrid');
  if (!grid) return;

  grid.innerHTML = ZODIAC_SIGNS.map((sign, i) => `
    <div class="zodiac-card" data-index="${i}" tabindex="0" role="button" aria-label="View ${sign.name} horoscope">
      <span class="zodiac-icon">${sign.icon}</span>
      <h4>${sign.name}</h4>
      <div class="dates">${sign.dates}</div>
    </div>
  `).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.zodiac-card');
    if (card) showHoroscope(parseInt(card.dataset.index));
  });
}

function showHoroscope(index) {
  const sign = ZODIAC_SIGNS[index];
  const display = document.getElementById('horoscopeDisplay');
  if (!display) return;

  display.style.display = 'block';
  document.getElementById('selectedSignIcon').textContent = sign.icon;
  document.getElementById('selectedSignName').textContent = `${sign.name} Horoscope — Today`;
  document.getElementById('selectedSignDates').textContent = sign.dates;
  document.getElementById('horoscopeText').textContent = HOROSCOPE_DATA.daily[sign.name] || 'Horoscope content loading...';

  const details = document.getElementById('horoscopeDetails');
  details.innerHTML = `
    <div class="panchang-item"><div class="label">Element</div><div class="value">${sign.element}</div></div>
    <div class="panchang-item"><div class="label">Ruling Planet</div><div class="value">${sign.ruler}</div></div>
    <div class="panchang-item"><div class="label">Lucky Numbers</div><div class="value">${sign.lucky}</div></div>
    <div class="panchang-item"><div class="label">Lucky Color</div><div class="value">${sign.color}</div></div>
  `;

  display.scrollIntoView({ behavior: 'smooth', block: 'start' });

  document.querySelectorAll('.zodiac-card').forEach((c, i) => {
    c.style.borderColor = i === index ? 'var(--gold)' : '';
    c.style.background = i === index ? 'var(--bg-card-hover)' : '';
  });
}

// ===== ASTROLOGERS =====
function initAstrologers() {
  const grid = document.getElementById('astrologerGrid');
  if (!grid) return;

  grid.innerHTML = ASTROLOGERS.map(a => `
    <div class="astrologer-card">
      <div style="height:180px;background:linear-gradient(135deg,var(--purple),var(--cosmic-blue));display:flex;align-items:center;justify-content:center;">
        <span style="font-size:4rem;">🧑‍🏫</span>
      </div>
      <div class="astrologer-info">
        <h4>${a.name}</h4>
        <div class="specialty">${a.specialty}</div>
        <div class="experience">📅 ${a.exp} • 🗣️ ${a.languages}</div>
        <div class="rating">${a.rating}</div>
        <div class="price">${a.price} ${a.status === 'online' ? '<span style="color:#25D366;font-size:0.8rem;">● Online</span>' : '<span style="color:var(--saffron);font-size:0.8rem;">● Busy</span>'}</div>
        <div class="astrologer-actions">
          <a href="tel:+919876543210" class="btn btn-call">📞 Call</a>
          <a href="#" class="btn btn-chat" onclick="openWhatsAppChat('${a.name}')">💬 Chat</a>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== TESTIMONIALS =====
function initTestimonials() {
  const container = document.getElementById('testimonialsContainer');
  if (!container) return;

  container.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="stars">${t.stars}</div>
      <div class="quote">"${t.quote}"</div>
      <div class="author">${t.author}</div>
      <div class="location">📍 ${t.location}</div>
    </div>
  `).join('');
}

// ===== BLOG =====
function initBlogGrid() {
  const grid = document.getElementById('blogGrid');
  if (!grid) return;
  const posts = BLOG_POSTS.slice(0, 3);

  grid.innerHTML = posts.map(b => `
    <div class="blog-card">
      <div style="height:200px;background:linear-gradient(135deg,var(--purple-light),var(--cosmic-blue));display:flex;align-items:center;justify-content:center;">
        <span style="font-size:3rem;">📰</span>
      </div>
      <div class="blog-content">
        <span class="blog-tag">${b.tag}</span>
        <h3>${b.title}</h3>
        <p style="color:var(--text-secondary);font-size:0.9rem;margin:8px 0 12px;">${b.desc}</p>
        <div class="blog-meta">${b.meta}</div>
      </div>
    </div>
  `).join('');
}

// ===== CHATBOT =====
function initChatbot() {
  const btn = document.getElementById('whatsappBtn');
  const popup = document.getElementById('chatbotPopup');
  const closeBtn = document.getElementById('closeChat');
  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendChat');
  const quickReplies = document.querySelectorAll('.quick-reply');

  if (!btn || !popup) return;

  btn.addEventListener('click', () => popup.classList.toggle('active'));
  if (closeBtn) closeBtn.addEventListener('click', () => popup.classList.remove('active'));

  const sendMessage = () => {
    const msg = input.value.trim();
    if (!msg) return;
    addChatMessage(msg, 'user');
    input.value = '';
    setTimeout(() => {
      const response = getChatResponse(msg);
      addChatMessage(response, 'bot');
    }, 800);
  };

  if (sendBtn) sendBtn.addEventListener('click', sendMessage);
  if (input) input.addEventListener('keypress', e => { if (e.key === 'Enter') sendMessage(); });

  quickReplies.forEach(qr => {
    qr.addEventListener('click', () => {
      const msg = qr.dataset.msg;
      addChatMessage(msg, 'user');
      setTimeout(() => {
        const response = getChatResponse(msg);
        addChatMessage(response, 'bot');
      }, 800);
    });
  });
}

function addChatMessage(text, type) {
  const container = document.getElementById('chatMessages');
  if (!container) return;
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  const div = document.createElement('div');
  div.classList.add('chat-msg', type);
  div.innerHTML = `${text.replace(/\n/g, '<br>')}<span class="time">${time}</span>`;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;

  if (type === 'bot' && text.includes('WhatsApp')) {
    const waBtn = document.createElement('a');
    waBtn.href = 'https://wa.me/919876543210?text=Hello%20SSP%20Astro%20Future%20Live';
    waBtn.target = '_blank';
    waBtn.className = 'btn btn-sm';
    waBtn.style.cssText = 'background:#25D366;color:#fff;margin-top:8px;display:inline-flex;font-size:0.8rem;padding:8px 16px;border-radius:20px;text-decoration:none;';
    waBtn.textContent = '📱 Open WhatsApp';
    div.appendChild(waBtn);
  }
}

function getChatResponse(msg) {
  const lower = msg.toLowerCase();
  for (const [key, val] of Object.entries(CHATBOT_RESPONSES)) {
    if (key !== 'default' && lower.includes(key)) return val;
  }
  // Check zodiac sign names
  const sign = ZODIAC_SIGNS.find(s => lower.includes(s.name.toLowerCase()));
  if (sign) {
    return `${sign.icon} ${sign.name} (${sign.dates})\n\n${HOROSCOPE_DATA.daily[sign.name]}\n\n🌟 Lucky Numbers: ${sign.lucky}\n🎨 Lucky Color: ${sign.color}\n🪐 Ruling Planet: ${sign.ruler}`;
  }
  return CHATBOT_RESPONSES.default;
}

function openWhatsAppChat(astrologerName) {
  const msg = encodeURIComponent(`Hello, I want to consult with ${astrologerName} on SSP Astro Future Live.`);
  window.open(`https://wa.me/919876543210?text=${msg}`, '_blank');
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ===== SCROLL TOP =====
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== COUNTER ANIMATION =====
function initCounterAnimation() {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el, target) {
  let current = 0;
  const duration = 2000;
  const step = target / (duration / 16);
  const suffix = target >= 1000 ? (target >= 100000 ? '+' : '+') : '+';

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    if (target >= 100000) {
      el.textContent = Math.floor(current / 1000) + 'K+';
    } else if (target >= 1000) {
      el.textContent = Math.floor(current / 1000) + 'K+';
    } else {
      el.textContent = Math.floor(current) + '+';
    }
  }, 16);
}

// ===== HOROSCOPE TABS =====
document.addEventListener('click', e => {
  if (e.target.classList.contains('horoscope-tab')) {
    document.querySelectorAll('.horoscope-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
  }
});

// ===== PANCHANG (for panchang page) =====
function initPanchang() {
  const today = new Date();
  const panchangData = {
    'Tithi': 'Shukla Dashami',
    'Nakshatra': 'Pushya',
    'Yoga': 'Shubha',
    'Karana': 'Bava',
    'Sunrise': '6:12 AM',
    'Sunset': '6:28 PM',
    'Moonrise': '1:45 PM',
    'Rahukaal': '12:00 PM - 1:30 PM',
    'Gulikai Kaal': '10:30 AM - 12:00 PM',
    'Yamaganda': '7:30 AM - 9:00 AM',
    'Auspicious Time': '9:00 AM - 10:30 AM',
    'Inauspicious Time': '12:00 PM - 1:30 PM'
  };

  const grid = document.getElementById('panchangGrid');
  if (!grid) return;

  grid.innerHTML = Object.entries(panchangData).map(([k, v]) => `
    <div class="panchang-item">
      <div class="label">${k}</div>
      <div class="value">${v}</div>
    </div>
  `).join('');
}

// ===== KUNDLI FORM =====
function initKundliForm() {
  const form = document.getElementById('kundliForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    generateKundli(Object.fromEntries(data));
  });
}

function generateKundli(data) {
  const result = document.getElementById('kundliResult');
  if (!result) return;

  const houses = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  const planets = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

  result.style.display = 'block';
  result.innerHTML = `
    <h3 style="font-family:'Cinzel',serif;color:var(--gold);margin-bottom:20px;">📜 Birth Chart of ${data.name || 'User'}</h3>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2px;max-width:500px;margin:0 auto 30px;">
      ${Array.from({length: 12}, (_, i) => `
        <div style="background:var(--bg-card);border:1px solid var(--glass-border);padding:16px;text-align:center;min-height:80px;">
          <div style="font-size:0.7rem;color:var(--text-muted);">House ${i + 1}</div>
          <div style="color:var(--gold);font-size:0.85rem;margin-top:4px;">${houses[i]}</div>
          <div style="color:var(--saffron);font-size:0.75rem;margin-top:4px;">${planets[Math.floor(Math.random() * planets.length)]}</div>
        </div>
      `).join('')}
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px;">
      ${planets.map(p => `
        <div class="panchang-item">
          <div class="label">${p}</div>
          <div class="value">${houses[Math.floor(Math.random() * 12)]}</div>
        </div>
      `).join('')}
    </div>
    <div style="text-align:center;margin-top:30px;">
      <a href="#" class="btn btn-primary" onclick="openWhatsAppChat('Kundli Expert')">📱 Get Detailed Analysis on WhatsApp</a>
    </div>
  `;
  result.scrollIntoView({ behavior: 'smooth' });
}

// ===== MATCH MAKING =====
function initMatchMaking() {
  const form = document.getElementById('matchForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    showMatchResult();
  });
}

function showMatchResult() {
  const result = document.getElementById('matchResult');
  if (!result) return;

  const score = Math.floor(Math.random() * 12) + 24; // 24-36
  const gunas = [
    { name: 'Varna', max: 1, got: Math.round(Math.random()) },
    { name: 'Vashya', max: 2, got: Math.floor(Math.random() * 3) },
    { name: 'Tara', max: 3, got: Math.floor(Math.random() * 4) },
    { name: 'Yoni', max: 4, got: Math.floor(Math.random() * 5) },
    { name: 'Graha Maitri', max: 5, got: Math.floor(Math.random() * 6) },
    { name: 'Gana', max: 6, got: Math.floor(Math.random() * 7) },
    { name: 'Bhakoot', max: 7, got: Math.floor(Math.random() * 8) },
    { name: 'Nadi', max: 8, got: Math.floor(Math.random() * 9) }
  ];

  result.style.display = 'block';
  result.innerHTML = `
    <div class="match-result-card">
      <div class="match-score">${score}/36</div>
      <h3 style="font-family:'Cinzel',serif;color:var(--gold);margin-bottom:8px;">${score >= 28 ? '💑 Excellent Match!' : score >= 24 ? '✨ Good Match' : '🤔 Average Match'}</h3>
      <p style="color:var(--text-secondary);margin-bottom:24px;">Based on Ashta Koota Matching System</p>
      <table style="width:100%;border-collapse:collapse;text-align:left;">
        <thead><tr style="border-bottom:2px solid var(--glass-border);">
          <th style="padding:10px;color:var(--gold);">Koota</th>
          <th style="padding:10px;color:var(--gold);">Max Points</th>
          <th style="padding:10px;color:var(--gold);">Obtained</th>
        </tr></thead>
        <tbody>${gunas.map(g => `
          <tr style="border-bottom:1px solid var(--glass-border);">
            <td style="padding:10px;color:var(--text-primary);">${g.name}</td>
            <td style="padding:10px;color:var(--text-muted);">${g.max}</td>
            <td style="padding:10px;color:${g.got >= g.max / 2 ? 'var(--emerald)' : 'var(--vermillion)'};">${g.got}</td>
          </tr>
        `).join('')}</tbody>
      </table>
      <div style="margin-top:24px;">
        <a href="#" class="btn btn-primary" onclick="openWhatsAppChat('Matchmaking Expert')">📱 Get Detailed Report on WhatsApp</a>
      </div>
    </div>
  `;
  result.scrollIntoView({ behavior: 'smooth' });
}

// Init page-specific features
if (document.getElementById('panchangGrid')) initPanchang();
if (document.getElementById('kundliForm')) initKundliForm();
if (document.getElementById('matchForm')) initMatchMaking();
