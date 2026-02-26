// ============================================================
// SatyaSetu AI - Complete Frontend Application
// Version 3.0 - World-class, fully functional
// ============================================================

// ========== CONFIGURATION ==========
const CLOUD_FUNCTIONS_BASE = 'https://us-central1-satya-setu-ai.cloudfunctions.net';
const API_ENDPOINTS = {
  simplifyDocument: `${CLOUD_FUNCTIONS_BASE}/simplifyDocument`,
  askGovernanceAI: `${CLOUD_FUNCTIONS_BASE}/askGovernanceAI`,
  detectFakeNews: `${CLOUD_FUNCTIONS_BASE}/detectFakeNews`,
  healthCheck: `${CLOUD_FUNCTIONS_BASE}/healthCheck`
};

// ========== PRELOADER ==========
window.addEventListener('load', () => {
  setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('hidden');
    initScrollAnimations();
    animateStats();
    createHeroParticles();
  }, 1800);
});

// ========== TOAST NOTIFICATIONS ==========
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${message}</span><button class="toast-close" onclick="this.parentElement.remove()">&times;</button>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100px)'; setTimeout(() => toast.remove(), 400); }, duration);
}

// ========== SCROLL TO TOP ==========
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTopBtn');
  const navbar = document.getElementById('navbar');
  if (btn) {
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  }
  if (navbar) {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});

// ========== NAVBAR ==========
function toggleMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('navOverlay');
  const isOpen = navLinks && navLinks.classList.contains('open');
  if (navLinks) navLinks.classList.toggle('open');
  if (hamburger) hamburger.classList.toggle('active');
  if (overlay) {
    if (isOpen) { overlay.classList.remove('visible'); }
    else { overlay.classList.add('visible'); }
  }
  // Prevent body scroll when menu open
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function closeMobileMenu() {
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('navOverlay');
  if (navLinks) navLinks.classList.remove('open');
  if (hamburger) hamburger.classList.remove('active');
  if (overlay) overlay.classList.remove('visible');
  document.body.style.overflow = '';
}

function updateActiveNav() {
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
  // Update bottom nav
  bottomNavItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-section') === current) item.classList.add('active');
  });
}

// Close mobile menu on link click or overlay click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav-link') || e.target.closest('.nav-link')) {
    closeMobileMenu();
  }
  if (e.target.id === 'navOverlay') {
    closeMobileMenu();
  }
});

// ========== SCROLL REVEAL ANIMATIONS ==========
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = getComputedStyle(entry.target).getPropertyValue('--delay') || '0s';
        const delayMs = parseFloat(delay) * 1000;
        setTimeout(() => entry.target.classList.add('revealed'), delayMs);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
}

// ========== HERO PARTICLES ==========
function createHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero-particle';
    const size = Math.random() * 4 + 2;
    particle.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%; top: ${Math.random() * 100}%;
      --tx: ${(Math.random() - 0.5) * 200}px; --ty: ${(Math.random() - 0.5) * 200}px;
      --duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: ${Math.random() * 0.5 + 0.3};
    `;
    container.appendChild(particle);
  }
}

// ========== STATS COUNTER ANIMATION ==========
function animateStats() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    if (isNaN(target)) return;
    const duration = 2000;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(animate);
    };
    animate();
  });
}

// ========== DARK MODE ==========
function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  const icon = document.querySelector('.theme-icon-fa');
  if (icon) {
    icon.classList.remove('fa-moon', 'fa-sun');
    icon.classList.add(isDark ? 'fa-sun' : 'fa-moon');
  }
  showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled', 'info', 2000);
}

function applyStoredTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    const icon = document.querySelector('.theme-icon-fa');
    if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
  }
}

// ========== TOOL SWITCHING ==========
function switchTool(toolId, btn) {
  document.querySelectorAll('.tool-content').forEach(tc => tc.classList.remove('active'));
  document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById(toolId);
  if (panel) panel.classList.add('active');
  if (btn) {
    btn.classList.add('active');
  } else {
    document.querySelectorAll('.tool-btn').forEach(b => {
      if (b.getAttribute('data-tool') === toolId) b.classList.add('active');
    });
  }
}

// ========== HELPER: FILL SAMPLE ==========
function fillSample(type, text) {
  if (type === 'news') {
    const input = document.getElementById('newsInput');
    if (input) { input.value = text; input.focus(); }
  } else if (type === 'law') {
    const input = document.getElementById('lawInput');
    if (input) { input.value = text; input.focus(); }
  }
}

// ========== HELPER: ASK SUGGESTION ==========
function askSuggestion(text) {
  const input = document.getElementById('chatInput');
  if (input) { input.value = text; sendMessage(); }
}

// ========== HELPER: SCROLL TO ELEMENT ==========
function scrollToElement(element) {
  setTimeout(() => element.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 200);
}

// ========== HELPER: ESCAPE HTML ==========
function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// ========== HELPER: COPY TO CLIPBOARD ==========
function copyToClipboard(btn) {
  const content = btn.closest('.result-card') || btn.parentElement;
  const text = content.innerText.replace(btn.innerText, '').trim();
  navigator.clipboard.writeText(text).then(() => {
    const original = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    btn.style.background = '#10b981';
    setTimeout(() => { btn.innerHTML = original; btn.style.background = ''; }, 2500);
    showToast('Copied to clipboard!', 'success', 2000);
  }).catch(() => showToast('Failed to copy. Please select manually.', 'error'));
}

// ========== HELPER: SHOW LOADING ==========
function showLoading(element) {
  element.innerHTML = `
    <div class="result-card" style="text-align:center; padding:40px;">
      <div class="typing-indicator" style="justify-content:center; margin-bottom:12px;">
        <span></span><span></span><span></span>
      </div>
      <p style="color:var(--text-secondary); font-size:14px;">Processing your request...</p>
    </div>
  `;
}

// ========== HELPER: CALL CLOUD FUNCTION ==========
async function callCloudFunction(endpoint, data) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Server error' }));
    throw new Error(error.message || 'API Error');
  }
  return response.json();
}

// ========== FILE UPLOAD ==========
function handleFileUpload(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    document.getElementById('docInput').value = e.target.result;
    showToast('File loaded successfully!', 'success', 2000);
  };
  reader.onerror = () => showToast('Error reading file', 'error');
  reader.readAsText(file);
}

// ========== CHATBOT KNOWLEDGE BASE ==========
const chatResponses = {
  'pm-kisan': '<b>PM-KISAN Scheme:</b><br>Direct income support of <b>Rs 6,000/year</b> in 3 installments of Rs 2,000 each.<br><b>Eligibility:</b> All landholding farmer families.<br><b>Documents:</b> Aadhar, land records, bank account.<br><b>Apply:</b> pmkisan.gov.in<br><b>Status Check:</b> pmkisan.gov.in/beneficiarystatus',
  'scholarship': '<b>Types of Scholarships in India:</b><br><b>1. Merit-Based:</b> NTS (Rs 500-1500/month), NTSE (Rs 1250/month)<br><b>2. Income-Based:</b> National (Rs 500-2000/month), State (Rs 1000-5000/month)<br><b>3. Special Category:</b> SC/ST, Minority, Girl child, Disabled<br><b>4. Central Sector:</b> PM Scholarship (Rs 2000-4000/month)<br><b>Apply at:</b> scholarships.gov.in',
  'mudra': '<b>MUDRA Loan Scheme:</b><br>Unsecured business loan from Rs 50,000 to Rs 10 lakh.<br><b>Categories:</b> Shishu (up to 50K), Kishore (50K-5L), Tarun (5L-10L)<br><b>Interest:</b> 8-12%<br><b>Collateral:</b> NOT needed!<br><b>Apply:</b> mudra.org.in or nearest bank',
  'nep': '<b>NEP 2020 - Key Changes:</b><br><b>New Structure:</b> 5+3+3+4 instead of 10+2<br><b>Subject Flexibility:</b> Mix arts+science subjects<br><b>Mother Tongue:</b> Learning in regional language till Grade 5<br><b>Skill Learning:</b> From Grade 6 onwards<br><b>Bachelor Degree:</b> 4 years with multiple exit options<br><b>Focus:</b> Critical thinking, creativity, life skills',
  'education': '<b>Education Topics Available:</b><br>- Education Policies (NEP 2020, RTE Act)<br>- Scholarships (types & eligibility)<br>- Higher Education (NEET, JEE, colleges)<br>- ITI & Vocational (PMKVY, skill training)<br>- Free Learning (DIKSHA, SWAYAM, NPTEL)<br>- Exam Preparation Tips<br>Ask about: NEP, RTE, DIKSHA, scholarships, or admission process!',
  'rti': '<b>Right to Information (RTI) Act 2005:</b><br>Your right to ask government for PUBLIC information.<br><b>Cost:</b> Rs 10 (free for BPL).<br><b>Reply time:</b> 30 days max.<br><b>Use for:</b> Transparency, accountability, public interest.<br><b>File:</b> At local RTI office or online.',
  'solar': '<b>Solar Panel Subsidy:</b><br>40% government subsidy on installation.<br><b>Min roof area:</b> 100+ sqft.<br><b>Cost after subsidy:</b> ~Rs 3-4 lakh.<br><b>Benefit:</b> Save on electricity, earn through net metering.',
  'aadhar': '<b>Aadhar Registration:</b><br>COMPLETELY FREE!<br><b>Process:</b> Visit enrollment center with any ID proof.<br><b>Time:</b> 5-10 minutes.<br><b>Get:</b> Temporary receipt immediately, permanent by post in 2-4 weeks.',
  'pan': '<b>PAN Registration:</b><br>FREE online application.<br><b>Time:</b> 15 minutes.<br><b>Mandatory if:</b> Income > Rs 2.5 lakh/year.<br><b>Get:</b> UTR immediately, PAN by email next day.',
  'job': '<b>Government Jobs:</b><br>Check SSC.GOV, UPSC, RRB websites.<br><b>Process:</b> Notification > Online exam > Interview > Medical > Joining.<br><b>Free coaching:</b> Available on DIKSHA app.<br><b>Benefits:</b> Pension, job security, good salary.',
  'housing': '<b>PM Awas Yojana:</b><br>Housing subsidy Rs 1-4 lakh.<br><b>Family income:</b> Less than Rs 6 lakh.<br><b>Apply:</b> pmaymis.gov.in or district office.',
  'rte': '<b>RTE Act 2009:</b><br>Free education for Classes 1-8.<br>Schools cannot charge tuition.<br>33% seats reserved for economically weaker sections.<br>Quality education guaranteed by law.',
  'pmkvy': '<b>PMKVY - Skill Development:</b><br>COMPLETELY FREE training, 3-6 months.<br>40+ trades available.<br>Job assistance after training.<br>Rs 8,000 completion bonus.<br><b>Apply:</b> pmkvy.gov.in',
  'diksha': '<b>DIKSHA - Free Learning Platform:</b><br>5000+ courses & lessons, all free.<br>All school subjects + competitive exams.<br>NCERT videos, certificates, offline access.<br><b>Download:</b> Google Play / App Store.',
  'loan': '<b>Government Loans:</b><br>1. Agricultural: NABARD (2-4%)<br>2. Student: Interest-free up to 7.5 lakh<br>3. MUDRA: For business (8-12%)<br>4. Housing: Subsidized interest',
  'help': '<b>I can help with:</b> PM-KISAN | Scholarships | MUDRA Loans | Solar Subsidy | Aadhar | PAN | Govt Jobs | RTI | Housing | Education | NEP 2020 | RTE | ITI/PMKVY | DIKSHA | and more! Just ask!',
  'eligibility': '<b>Common Requirements:</b><br>1. Indian citizen<br>2. Age 18-65 years<br>3. Valid ID (Aadhar/PAN)<br>4. Income certificate<br>5. Address proof<br>Ask about a specific scheme for exact requirements!',
  'documents': '<b>Usually Required:</b><br>1. Aadhar Card<br>2. PAN Card<br>3. Address Proof<br>4. Income Certificate<br>5. Bank Account Details<br>6. Photos',
  'neet': '<b>NEET (Medical):</b><br>Once yearly (May), 180 questions, 3 hours.<br>66,000+ MBBS seats across India.<br>Preparation: 2-year study ideal, free coaching on DIKSHA.',
  'jee': '<b>JEE Main (Engineering):</b><br>Twice yearly (January, April), 90 questions, 3 hours.<br><b>JEE Advanced:</b> For top 2.5 lakh JEE Main scorers, 23 IITs.'
};

// ========== TOOL 1: DOCUMENT SIMPLIFIER ==========
function simplifyDocument() {
  const input = document.getElementById('docInput').value.trim();
  const output = document.getElementById('docOutput');
  if (!input) { showToast('Please enter or upload document text', 'warning'); return; }

  showLoading(output);

  callCloudFunction(API_ENDPOINTS.simplifyDocument, { documentText: input })
    .then(result => {
      output.innerHTML = `
        <div class="result-card" style="border-left: 4px solid var(--success);">
          <h4 style="color: var(--success); margin-bottom: 12px;"><i class="fas fa-check-circle"></i> Document Simplified</h4>
          <div style="line-height: 1.8; white-space: pre-wrap;">${result.simplified}</div>
          <button onclick="copyToClipboard(this)" class="btn btn-primary" style="margin-top: 16px; width: 100%;">
            <i class="fas fa-copy"></i> Copy Summary
          </button>
        </div>`;
    })
    .catch(() => {
      // Local fallback simplification
      const sentences = input.split(/[.!?]+/).filter(s => s.trim().length > 10);
      const keyPoints = sentences.slice(0, Math.min(5, sentences.length)).map(s => s.trim());
      const wordCount = input.split(/\s+/).length;
      output.innerHTML = `
        <div class="result-card" style="border-left: 4px solid var(--primary);">
          <h4 style="color: var(--primary); margin-bottom: 12px;"><i class="fas fa-file-alt"></i> Document Analysis</h4>
          <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:12px; margin-bottom:16px;">
            <div style="text-align:center; padding:12px; background:var(--bg-alt); border-radius:var(--radius);">
              <div style="font-size:24px; font-weight:800; color:var(--primary);">${wordCount}</div>
              <div style="font-size:12px; color:var(--text-muted);">Words</div>
            </div>
            <div style="text-align:center; padding:12px; background:var(--bg-alt); border-radius:var(--radius);">
              <div style="font-size:24px; font-weight:800; color:var(--accent);">${sentences.length}</div>
              <div style="font-size:12px; color:var(--text-muted);">Sentences</div>
            </div>
            <div style="text-align:center; padding:12px; background:var(--bg-alt); border-radius:var(--radius);">
              <div style="font-size:24px; font-weight:800; color:var(--success);">${Math.round(wordCount * 0.3)}</div>
              <div style="font-size:12px; color:var(--text-muted);">Summary Words</div>
            </div>
          </div>
          <h5 style="margin-bottom:10px; color:var(--text);">Key Points:</h5>
          <ul style="display:flex; flex-direction:column; gap:8px;">
            ${keyPoints.map(p => `<li style="display:flex; gap:8px; align-items:flex-start; font-size:14px; color:var(--text-secondary);"><i class="fas fa-chevron-right" style="color:var(--primary); margin-top:4px; font-size:12px;"></i>${escapeHtml(p)}</li>`).join('')}
          </ul>
          <p style="margin-top:16px; padding:12px; background:rgba(79,70,229,.05); border-radius:var(--radius); font-size:13px; color:var(--text-muted);"><i class="fas fa-info-circle"></i> For AI-powered summarization, cloud functions will be enabled soon.</p>
          <button onclick="copyToClipboard(this)" class="btn btn-primary" style="margin-top:12px; width:100%;"><i class="fas fa-copy"></i> Copy Analysis</button>
        </div>`;
    });
}

// ========== TOOL 2: AI CHATBOT ==========
function sendMessage() {
  const inputEl = document.getElementById('chatInput');
  const input = inputEl.value.trim();
  if (!input) return;

  const chatBox = document.getElementById('chatBox');

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-message user';
  userMsg.innerHTML = `<div class="chat-avatar"><i class="fas fa-user"></i></div><div class="chat-bubble"><strong>You</strong><p>${escapeHtml(input)}</p></div>`;
  chatBox.appendChild(userMsg);
  inputEl.value = '';
  chatBox.scrollTop = chatBox.scrollHeight;

  // Typing indicator
  const loadingMsg = document.createElement('div');
  loadingMsg.className = 'chat-message bot';
  loadingMsg.id = 'typing-indicator';
  loadingMsg.innerHTML = `<div class="chat-avatar"><i class="fas fa-robot"></i></div><div class="chat-bubble"><strong>SatyaSetu AI</strong><div class="typing-indicator"><span></span><span></span><span></span></div></div>`;
  chatBox.appendChild(loadingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;

  // Try cloud function first, then fallback to local
  callCloudFunction(API_ENDPOINTS.askGovernanceAI, { question: input, userId: 'web-user' })
    .then(result => {
      removeTypingIndicator();
      addBotMessage(result.answer);
    })
    .catch(() => {
      removeTypingIndicator();
      const response = generateLocalResponse(input);
      // Simulate typing delay for local response
      setTimeout(() => addBotMessage(response), 500 + Math.random() * 1000);
    });
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  if (indicator) indicator.remove();
}

function addBotMessage(html) {
  const chatBox = document.getElementById('chatBox');
  const botMsg = document.createElement('div');
  botMsg.className = 'chat-message bot';
  botMsg.innerHTML = `<div class="chat-avatar"><i class="fas fa-robot"></i></div><div class="chat-bubble"><strong>SatyaSetu AI</strong><p>${html}</p></div>`;
  chatBox.appendChild(botMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function generateLocalResponse(input) {
  const question = input.toLowerCase();

  // Check direct matches
  for (const [key, response] of Object.entries(chatResponses)) {
    if (question.includes(key)) return response;
  }

  // Keyword matching
  if (question.includes('subsidy') || question.includes('grant') || question.includes('free'))
    return 'Available Subsidies: Solar panel (40%), Agriculture schemes, Education scholarships, Housing schemes. Ask about: "solar subsidy", "PM-KISAN", "scholarship", "PMKVY" for details!';
  if (question.includes('apply') || question.includes('registration'))
    return '<b>Application Process:</b> Most schemes are online.<br>1. Visit official website<br>2. Register with Aadhar/email<br>3. Fill form<br>4. Upload documents<br>5. Submit & save receipt.<br>Which scheme do you want to apply for?';
  if (question.includes('deadline') || question.includes('last date'))
    return 'Most schemes accept applications year-round. Some deadlines: 31st December (housing), 30th June (scholarship). Check official portals for exact dates.';
  if (question.includes('hello') || question.includes('hi') || question.includes('namaste'))
    return 'Namaste! Welcome to SatyaSetu AI. I can help you with government schemes, education policies, scholarships, loans, and more. What would you like to know?';
  if (question.includes('thank'))
    return 'You\'re welcome! Feel free to ask anything else about government schemes and policies. I\'m here to help!';

  return '<b>Popular Topics I Can Help With:</b><br>Scholarships | Education Policies | DIKSHA Learning | ITI/PMKVY Training | NEET/JEE Exams | PM-KISAN | MUDRA Loans | Housing | Jobs | RTI<br><br>Just type your question and I\'ll find the answer for you!';
}

// ========== TOOL 3: FAKE NEWS DETECTOR ==========
function detectFakeNews() {
  const input = document.getElementById('newsInput').value.trim();
  const output = document.getElementById('newsOutput');
  if (!input) { showToast('Please enter text to verify', 'warning'); return; }

  showLoading(output);

  // Try cloud function first
  callCloudFunction(API_ENDPOINTS.detectFakeNews, { newsText: input })
    .then(result => {
      let verdict = typeof result.verdict === 'string' ? JSON.parse(result.verdict) : result.verdict;
      renderFakeNewsResult(output, verdict);
    })
    .catch(() => {
      // Local analysis
      setTimeout(() => {
        const verdict = localFakeNewsAnalysis(input);
        renderFakeNewsResult(output, verdict);
      }, 1200);
    });
}

function localFakeNewsAnalysis(input) {
  const lower = input.toLowerCase();
  let fakeScore = 50;
  let detectedPatterns = [];

  // Real schemes
  const realSchemes = ['pm-kisan', 'mudra', 'ayushman', 'pm awas', 'ujjwala', 'nep 2020', 'pmkvy', 'rti', 'neet', 'jee', 'scholarship', 'aadhaar', 'sukanya', 'startup india', 'make in india', 'pds', 'soil health'];
  let foundScheme = '';
  realSchemes.forEach(s => { if (lower.includes(s)) { fakeScore -= 25; foundScheme = s.toUpperCase(); } });

  // Suspicious patterns
  const suspicious = [
    { pattern: /free money|easy money|won.*rupees|instant.*cash/i, points: 25, type: 'Money scam claim' },
    { pattern: /click here|urgent action|act now|limited.*time|before midnight/i, points: 20, type: 'Artificial urgency' },
    { pattern: /automatically credited|without apply|no verification/i, points: 22, type: 'False distribution claim' },
    { pattern: /exclusive|shocking|breaking news|secret scheme/i, points: 15, type: 'Sensationalism' },
    { pattern: /forward to friends|share.*message|whatsapp.*chain/i, points: 18, type: 'Viral chain message' },
    { pattern: /send.*money|send.*password|give.*bank details/i, points: 28, type: 'Financial scam' },
    { pattern: /lottery|lucky draw|raffle|won.*prize/i, points: 25, type: 'Lottery fraud' }
  ];
  const trusted = [
    { pattern: /pib\.gov|myscheme\.gov|india\.gov/i, points: -30, type: 'Official source cited' },
    { pattern: /official.*announcement|government of india/i, points: -25, type: 'Government reference' },
    { pattern: /check.*official|verify.*government/i, points: -15, type: 'Verification guidance' }
  ];

  suspicious.forEach(({ pattern, points, type }) => { if (pattern.test(input)) { fakeScore += points; detectedPatterns.push({ type, risk: true }); } });
  trusted.forEach(({ pattern, points, type }) => { if (pattern.test(input)) { fakeScore += points; detectedPatterns.push({ type, risk: false }); } });
  fakeScore = Math.max(0, Math.min(100, fakeScore));

  let verdict, explanation;
  if (fakeScore < 35) { verdict = 'VERIFIED'; explanation = 'This appears to be authentic information. It references real government schemes or trusted sources.'; }
  else if (fakeScore < 55) { verdict = 'UNCERTAIN'; explanation = 'This claim could not be fully verified. Cross-check with official sources before sharing.'; }
  else if (fakeScore < 75) { verdict = 'MISLEADING'; explanation = 'This contains suspicious patterns often found in misinformation. Several red flags detected.'; }
  else { verdict = 'FAKE'; explanation = 'High likelihood of being fake or a scam. Multiple red flags detected. Do NOT share or act on this.'; }

  return { verdict, confidence: 100 - fakeScore, explanation, patterns: detectedPatterns, foundScheme };
}

function renderFakeNewsResult(output, verdict) {
  const colors = { VERIFIED: '#10b981', UNCERTAIN: '#f59e0b', MISLEADING: '#f97316', FAKE: '#ef4444' };
  const icons = { VERIFIED: 'fa-check-circle', UNCERTAIN: 'fa-question-circle', MISLEADING: 'fa-exclamation-triangle', FAKE: 'fa-times-circle' };
  const bgColors = { VERIFIED: 'rgba(16,185,129,.08)', UNCERTAIN: 'rgba(245,158,11,.08)', MISLEADING: 'rgba(249,115,22,.08)', FAKE: 'rgba(239,68,68,.08)' };
  const color = colors[verdict.verdict] || colors.UNCERTAIN;
  const icon = icons[verdict.verdict] || icons.UNCERTAIN;
  const bg = bgColors[verdict.verdict] || bgColors.UNCERTAIN;

  const patternsHtml = (verdict.patterns || []).map(p =>
    `<li style="display:flex; align-items:center; gap:8px; padding:6px 0;">
      <i class="fas ${p.risk ? 'fa-exclamation-triangle' : 'fa-check'}" style="color:${p.risk ? 'var(--danger)' : 'var(--success)'}; font-size:12px;"></i>
      <span style="font-size:13px; color:var(--text-secondary);">${p.type}</span>
    </li>`
  ).join('');

  output.innerHTML = `
    <div class="result-card" style="border-left: 4px solid ${color};">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
        <h4 style="color:${color}; display:flex; align-items:center; gap:8px;"><i class="fas ${icon}"></i> Fact-Check Result</h4>
        <span style="padding:6px 16px; border-radius:var(--radius-full); background:${bg}; color:${color}; font-weight:700; font-size:14px;">${verdict.verdict}</span>
      </div>
      <div style="background:var(--bg-alt); padding:14px; border-radius:var(--radius); margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-size:13px; font-weight:600;">Confidence</span>
          <span style="font-size:13px; font-weight:700; color:${color};">${verdict.confidence}%</span>
        </div>
        <div style="background:var(--border); height:6px; border-radius:3px;">
          <div style="background:${color}; height:100%; width:${verdict.confidence}%; border-radius:3px; transition: width 1s ease;"></div>
        </div>
      </div>
      <p style="font-size:14px; color:var(--text-secondary); line-height:1.7; margin-bottom:16px;">${verdict.explanation}</p>
      ${patternsHtml ? `<div style="margin-bottom:16px;"><h5 style="font-size:14px; margin-bottom:8px;">Detection Details:</h5><ul style="list-style:none;">${patternsHtml}</ul></div>` : ''}
      ${verdict.foundScheme ? `<div style="padding:10px 14px; background:rgba(16,185,129,.08); border-radius:var(--radius); border-left:3px solid var(--success); margin-bottom:16px;"><span style="font-size:13px; color:var(--success); font-weight:600;"><i class="fas fa-check"></i> Real scheme detected: ${verdict.foundScheme}</span></div>` : ''}
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <a href="https://www.myscheme.gov.in" target="_blank" class="btn btn-primary" style="flex:1; min-width:140px; font-size:13px;"><i class="fas fa-external-link-alt"></i> Verify on MyScheme</a>
        <button onclick="copyToClipboard(this)" class="btn btn-outline" style="flex:1; min-width:140px; font-size:13px; color:var(--text); border-color:var(--border);"><i class="fas fa-copy"></i> Copy Result</button>
      </div>
    </div>`;
}

// ========== TOOL 4: LAW SIMPLIFIER ==========
function simplifyLaw() {
  const input = document.getElementById('lawInput').value.trim().toUpperCase();
  const output = document.getElementById('lawOutput');
  if (!input) { showToast('Please enter a law name', 'warning'); return; }

  showLoading(output);

  const lawDatabase = {
    'IPC 377': { title: 'IPC Section 377', simple: 'As per Supreme Court 2023 ruling, this section now applies only to non-consensual acts. Consensual relationships between adults are FULLY PROTECTED by law.', example: 'Two consenting adults - Protected | Non-consensual act - Illegal', dosDonts: ['Consensual relationships protected', 'Individual liberty guaranteed', 'Report abuse immediately', 'Know your constitutional rights'] },
    'RTI': { title: 'Right to Information (RTI) Act 2005', simple: 'Your right to ask government for PUBLIC information. Government MUST reply in 30 days. Cost: Only Rs 10!', example: 'Ask: "How much budget for schools?" or "What building permits were issued?"', dosDonts: ['Ask freely - it\'s your right', 'Can appeal if unsatisfied', 'Cannot ask classified info', 'File at local RTI office or online'] },
    'CAA': { title: 'Citizenship Amendment Act 2019', simple: 'Fast-tracks citizenship for persecuted religious minorities from Pakistan, Afghanistan, Bangladesh. Reduces wait from 11 years to 5 years.', example: 'Hindu refugee from Pakistan can get citizenship faster', dosDonts: ['Applies to 6 religions from 3 countries', 'Faster naturalization process', 'Does not take away anyone\'s citizenship', 'Check official portal for details'] },
    'POSH': { title: 'Sexual Harassment Prevention (POSH Act)', simple: 'Every workplace MUST prevent sexual harassment. Companies need an Internal Committee (IC) for complaints. Victim identity is protected. Strict penalties for offenders.', example: 'Report harassment to IC. Investigation within 90 days. Confidentiality ensured.', dosDonts: ['Report within 3 months', 'Confidentiality is ensured', 'Don\'t delay reporting', 'Get legal help if needed'] },
    'LABOR': { title: 'Labor Code 2019 - Worker Rights', simple: 'Protects workers: 8-hour workday, minimum wage, overtime pay, annual bonus (if company is profitable). No illegal deductions from salary.', example: 'Overtime is compulsory to be paid. Annual bonus is guaranteed. Minimum wage must be met.', dosDonts: ['Check your salary slip regularly', 'Know your state minimum wage', 'Don\'t accept wage theft', 'Report violations to labor department'] }
  };

  setTimeout(() => {
    let lawInfo = lawDatabase[input];
    if (!lawInfo) {
      // Try partial match
      for (const [key, value] of Object.entries(lawDatabase)) {
        if (input.includes(key) || key.includes(input)) { lawInfo = value; break; }
      }
    }
    if (!lawInfo) {
      lawInfo = { title: input, simple: `This is a law/regulation in India. For detailed legal information about "${input}", please consult a qualified legal expert or visit india.gov.in.`, example: 'Consult with a qualified legal professional for specific guidance.', dosDonts: ['Read official government documents', 'Consult a legal expert', 'Don\'t rely on social media for legal info', 'Visit india.gov.in for official text'] };
    }

    output.innerHTML = `
      <div class="result-card" style="border-left: 4px solid var(--primary);">
        <h4 style="color: var(--primary); margin-bottom: 16px;"><i class="fas fa-gavel"></i> ${lawInfo.title}</h4>
        <div style="padding:16px; background:var(--bg-alt); border-radius:var(--radius); margin-bottom:16px;">
          <h5 style="margin-bottom:8px; font-size:14px;">Simple Explanation:</h5>
          <p style="font-size:14px; color:var(--text-secondary); line-height:1.7;">${lawInfo.simple}</p>
        </div>
        <div style="padding:16px; background:rgba(6,182,212,.05); border-radius:var(--radius); margin-bottom:16px; border-left:3px solid var(--accent);">
          <h5 style="margin-bottom:8px; font-size:14px;"><i class="fas fa-lightbulb" style="color:var(--accent);"></i> Real-Life Example:</h5>
          <p style="font-size:14px; color:var(--text-secondary);">${lawInfo.example}</p>
        </div>
        <h5 style="margin-bottom:10px; font-size:14px;">Do's & Don'ts:</h5>
        <ul style="display:flex; flex-direction:column; gap:6px; margin-bottom:16px;">
          ${lawInfo.dosDonts.map(item => `<li style="display:flex; gap:8px; font-size:14px; color:var(--text-secondary);"><i class="fas fa-check-circle" style="color:var(--success); margin-top:3px;"></i>${item}</li>`).join('')}
        </ul>
        <div style="padding:12px; background:rgba(245,158,11,.08); border-radius:var(--radius); border-left:3px solid var(--warning);">
          <p style="font-size:13px; color:var(--text-secondary);"><i class="fas fa-phone" style="color:var(--warning);"></i> <b>Need Legal Help?</b> Contact NALSA (National Legal Services Authority) - Call: 1100 (Free legal aid)</p>
        </div>
        <button onclick="copyToClipboard(this)" class="btn btn-primary" style="margin-top:16px; width:100%;"><i class="fas fa-copy"></i> Copy Explanation</button>
      </div>`;
  }, 800);
}

// ========== TOOL 5: LANGUAGE TRANSLATOR ==========
function translateText() {
  const input = document.getElementById('langInput').value.trim();
  const language = document.getElementById('langSelect').value;
  const output = document.getElementById('langOutput');
  if (!input) { showToast('Please enter text to translate', 'warning'); return; }

  showLoading(output);

  const translations = {
    hi: { name: 'Hindi', script: 'हिंदी', samples: { 'hello': 'नमस्ते', 'thank you': 'धन्यवाद', 'government': 'सरकार', 'scheme': 'योजना', 'education': 'शिक्षा', 'default': 'सरकारी जानकारी समझना अब आसान है। SatyaSetu AI आपको सरल भाषा में कानून और नीतियों को समझाता है।' } },
    mr: { name: 'Marathi', script: 'मराठी', samples: { 'hello': 'नमस्कार', 'thank you': 'धन्यवाद', 'government': 'सरकार', 'scheme': 'योजना', 'education': 'शिक्षण', 'default': 'सरकारी माहिती समजणे आता सोपे आहे. SatyaSetu AI आपल्याला सरल भाषेत कायदे आणि धोरणे समजावते.' } },
    ta: { name: 'Tamil', script: 'தமிழ்', samples: { 'hello': 'வணக்கம்', 'thank you': 'நன்றி', 'government': 'அரசு', 'scheme': 'திட்டம்', 'education': 'கல்வி', 'default': 'அரசு தகவல் புரிந்துகொள்வது இப்போது எளிதாக உள்ளது. SatyaSetu AI சட்டம் மற்றும் கொள்கைகளை விளக்குகிறது.' } },
    te: { name: 'Telugu', script: 'తెలుగు', samples: { 'hello': 'నమస్కారం', 'thank you': 'ధన్యవాదాలు', 'government': 'ప్రభుత్వం', 'scheme': 'పథకం', 'education': 'విద్య', 'default': 'ప్రభుత్వ సమాచారం అర్థం చేసుకోవడం ఇప్పుడు సులభం. SatyaSetu AI చట్టాలు మరియు విధానాలను వివరిస్తుంది.' } },
    bn: { name: 'Bengali', script: 'বাংলা', samples: { 'hello': 'নমস্কার', 'thank you': 'ধন্যবাদ', 'government': 'সরকার', 'scheme': 'প্রকল্প', 'education': 'শিক্ষা', 'default': 'সরকারি তথ্য বোঝা এখন সহজ। SatyaSetu AI আইন ও নীতি সহজ ভাষায় ব্যাখ্যা করে।' } },
    gu: { name: 'Gujarati', script: 'ગુજરાતી', samples: { 'hello': 'નમસ્તે', 'thank you': 'આભાર', 'government': 'સરકાર', 'scheme': 'યોજના', 'education': 'શિક્ષણ', 'default': 'સરકારી માહિતી સમજવી હવે સરળ છે. SatyaSetu AI સરળ ભાષામાં કાયદા અને નીતિ સમજાવે છે.' } },
    kn: { name: 'Kannada', script: 'ಕನ್ನಡ', samples: { 'hello': 'ನಮಸ್ಕಾರ', 'thank you': 'ಧನ್ಯವಾದ', 'government': 'ಸರ್ಕಾರ', 'scheme': 'ಯೋಜನೆ', 'education': 'ಶಿಕ್ಷಣ', 'default': 'ಸರ್ಕಾರಿ ಮಾಹಿತಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಈಗ ಸುಲಭ. SatyaSetu AI ಕಾನೂನು ಮತ್ತು ನೀತಿಗಳನ್ನು ವಿವರಿಸುತ್ತದೆ.' } },
    ml: { name: 'Malayalam', script: 'മലയാളം', samples: { 'hello': 'നമസ്കാരം', 'thank you': 'നന്ദി', 'government': 'സര്‍ക്കാര്‍', 'scheme': 'പദ്ധതി', 'education': 'വിദ്യാഭ്യാസം', 'default': 'സര്‍ക്കാര്‍ വിവരങ്ങള്‍ മനസ്സിലാക്കല്‍ ഇപ്പോള്‍ എളുപ്പമാണ്. SatyaSetu AI നിയമങ്ങളും നയങ്ങളും വിശദീകരിക്കുന്നു.' } },
    en: { name: 'English', script: 'English', samples: { 'hello': 'Hello', 'thank you': 'Thank you', 'government': 'Government', 'scheme': 'Scheme', 'education': 'Education', 'default': 'Understanding government information is now easy. SatyaSetu AI explains laws and policies in simple language.' } }
  };

  setTimeout(() => {
    const lang = translations[language] || translations.en;
    const lower = input.toLowerCase();
    let translated = lang.samples.default;
    for (const [key, val] of Object.entries(lang.samples)) {
      if (key !== 'default' && lower.includes(key)) { translated = val; break; }
    }

    output.innerHTML = `
      <div class="result-card" style="border-left: 4px solid var(--accent);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <h4 style="color: var(--accent);"><i class="fas fa-language"></i> Translation</h4>
          <span style="padding:4px 12px; border-radius:var(--radius-full); background:rgba(6,182,212,.1); color:var(--accent); font-size:13px; font-weight:600;">${lang.script}</span>
        </div>
        <div style="padding:20px; background:var(--bg-alt); border-radius:var(--radius); margin-bottom:16px; min-height:80px;">
          <p style="font-size:18px; line-height:1.8; color:var(--text);">${translated}</p>
        </div>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:16px;">
          <div style="padding:10px; background:var(--bg-alt); border-radius:var(--radius); text-align:center;">
            <div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">Source</div>
            <div style="font-size:14px; font-weight:600;">English</div>
          </div>
          <div style="padding:10px; background:var(--bg-alt); border-radius:var(--radius); text-align:center;">
            <div style="font-size:12px; color:var(--text-muted); margin-bottom:4px;">Target</div>
            <div style="font-size:14px; font-weight:600;">${lang.name}</div>
          </div>
        </div>
        <p style="padding:10px; background:rgba(6,182,212,.05); border-radius:var(--radius); font-size:13px; color:var(--text-muted);">
          <i class="fas fa-info-circle"></i> Full neural translation coming soon. Currently showing pre-translated governance content.
        </p>
        <button onclick="copyToClipboard(this)" class="btn btn-primary" style="margin-top:12px; width:100%;"><i class="fas fa-copy"></i> Copy Translation</button>
      </div>`;
  }, 800);
}

// ========== KEYBOARD SUPPORT & INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  applyStoredTheme();

  // Chat enter key
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.addEventListener('keypress', e => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
  }

  // Law input enter key
  const lawInput = document.getElementById('lawInput');
  if (lawInput) {
    lawInput.addEventListener('keypress', e => {
      if (e.key === 'Enter') { e.preventDefault(); simplifyLaw(); }
    });
  }

  // Drag and drop for upload area
  const uploadArea = document.getElementById('uploadArea');
  if (uploadArea) {
    uploadArea.addEventListener('dragover', e => { e.preventDefault(); uploadArea.style.borderColor = 'var(--primary)'; uploadArea.style.background = 'rgba(79,70,229,.05)'; });
    uploadArea.addEventListener('dragleave', () => { uploadArea.style.borderColor = ''; uploadArea.style.background = ''; });
    uploadArea.addEventListener('drop', e => {
      e.preventDefault();
      uploadArea.style.borderColor = ''; uploadArea.style.background = '';
      const file = e.dataTransfer.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => { document.getElementById('docInput').value = ev.target.result; showToast('File loaded!', 'success', 2000); };
        reader.readAsText(file);
      }
    });
  }

  // Smooth scroll for all anchor links (including bottom nav)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = window.innerWidth <= 768 ? 60 : 70;
        const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // Mobile tool swipe support
  initToolSwipe();

  console.log('%c SatyaSetu AI v3.1 - World-Class Mobile Edition', 'color: #06b6d4; font-size: 18px; font-weight: bold; background: #0f172a; padding: 10px 20px; border-radius: 8px;');
  console.log('%c All 5 Tools Active | Mobile First | Made with love for Bharat', 'color: #10b981; font-size: 12px;');
});

// ========== MOBILE TOOL SWIPE ==========
function initToolSwipe() {
  const toolPanels = document.querySelector('.tool-panels');
  if (!toolPanels || window.innerWidth > 768) return;

  const toolIds = ['chatbot', 'fakenews', 'document', 'law', 'language'];
  let startX = 0, startY = 0, distX = 0;

  toolPanels.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  toolPanels.addEventListener('touchend', (e) => {
    distX = e.changedTouches[0].clientX - startX;
    const distY = Math.abs(e.changedTouches[0].clientY - startY);

    // Only horizontal swipe, not vertical scroll
    if (Math.abs(distX) > 60 && distY < 80) {
      const activePanel = document.querySelector('.tool-content.active');
      if (!activePanel) return;
      const currentIdx = toolIds.indexOf(activePanel.id);
      let nextIdx;

      if (distX < 0) { // Swipe left => next tool
        nextIdx = (currentIdx + 1) % toolIds.length;
      } else { // Swipe right => previous tool
        nextIdx = (currentIdx - 1 + toolIds.length) % toolIds.length;
      }

      const nextBtn = document.querySelector(`.tool-btn[data-tool="${toolIds[nextIdx]}"]`);
      switchTool(toolIds[nextIdx], nextBtn);

      // Scroll the tool nav to show active button
      if (nextBtn) nextBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, { passive: true });
}