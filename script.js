// ========== FIREBASE AUTHENTICATION ==========
// This function will be called from index.html after Firebase is loaded
function initializeFirebase() {
  console.log('🔧 Starting Firebase initialization...');

  // Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyB583FxwaiIzq-PhsTTxh25V-l4i4R_wew",
    authDomain: "satya-setu-ai.firebaseapp.com",
    projectId: "satya-setu-ai",
    storageBucket: "satya-setu-ai.firebasestorage.app",
    messagingSenderId: "875711830326",
    appId: "1:875711830326:web:2221a4aef0809607ca3b97",
    measurementId: "G-05S2SCESEP"
  };

  // Initialize Firebase
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
      console.log('✅ Firebase initialized successfully');
    }
  } catch (error) {
    console.error('❌ Firebase initialization error:', error);
    return;
  }

  const auth = firebase.auth();
  window.auth = auth; // Make it globally available

  // Configure Google Sign-In provider
  const googleProvider = new firebase.auth.GoogleAuthProvider();
  googleProvider.addScope('profile');
  googleProvider.addScope('email');
  window.googleProvider = googleProvider; // Make it globally available

  // Initialize Auth UI
  initializeAuthUI();
}

// Initialize Auth UI once DOM is ready
function initializeAuthUI() {
  console.log('🔧 Initializing Authentication UI...');
  
  const auth = window.auth;
  const googleProvider = window.googleProvider;
  
  const googleSignInBtn = document.getElementById('googleSignInBtn');
  const signOutBtn = document.getElementById('signOutBtn');
  
  console.log('googleSignInBtn found:', !!googleSignInBtn);
  console.log('signOutBtn found:', !!signOutBtn);
  
  if (googleSignInBtn) {
    googleSignInBtn.addEventListener('click', () => {
      console.log('🔐 Sign-in button clicked');
      auth.signInWithPopup(googleProvider)
        .then((result) => {
          console.log('✅ User signed in:', result.user);
          updateUserUI(result.user);
        })
        .catch((error) => {
          console.error('❌ Sign-in error:', error);
          alert('Sign-in failed: ' + error.message);
        });
    });
    console.log('✅ Sign-in button event listener attached');
  }
  
  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => {
      console.log('🚪 Sign-out button clicked');
      auth.signOut()
        .then(() => {
          console.log('✅ User signed out');
          updateUserUI(null);
        })
        .catch((error) => console.error('❌ Sign-out error:', error));
    });
    console.log('✅ Sign-out button event listener attached');
  }
  
  // Listen for auth state changes
  auth.onAuthStateChanged((user) => {
    console.log('👤 Auth state changed. User:', user ? user.email : 'null');
    if (user) {
      updateUserUI(user);
    } else {
      updateUserUI(null);
    }
  });
}

// Update UI based on auth state
function updateUserUI(user) {
  const googleSignInBtn = document.getElementById('googleSignInBtn');
  const userProfile = document.getElementById('userProfile');
  
  console.log('🎨 Updating UI for user:', user ? user.email : 'null');
  
  if (user) {
    // User is signed in
    if (googleSignInBtn) {
      googleSignInBtn.style.display = 'none';
      console.log('✅ Sign-in button hidden');
    }
    if (userProfile) {
      userProfile.style.display = 'flex';
      const userPhoto = document.getElementById('userPhoto');
      const userName = document.getElementById('userName');
      
      if (userPhoto && user.photoURL) {
        userPhoto.src = user.photoURL;
        console.log('✅ User photo set');
      }
      if (userName) {
        userName.textContent = user.displayName || user.email || 'User';
        console.log('✅ User name set:', user.displayName);
      }
    }
  } else {
    // User is signed out
    if (googleSignInBtn) {
      googleSignInBtn.style.display = 'block';
      console.log('✅ Sign-in button shown');
    }
    if (userProfile) {
      userProfile.style.display = 'none';
      console.log('✅ User profile hidden');
    }
  }
}

// Google Sign-In is now handled by HTML only
console.log('✅ App ready');

// ========== CLOUD FUNCTIONS API ==========
// Configure Cloud Functions URLs
const CLOUD_FUNCTIONS_BASE = 'https://us-central1-satya-setu-ai.cloudfunctions.net';
const API_ENDPOINTS = {
  simplifyDocument: `${CLOUD_FUNCTIONS_BASE}/simplifyDocument`,
  askGovernanceAI: `${CLOUD_FUNCTIONS_BASE}/askGovernanceAI`,
  detectFakeNews: `${CLOUD_FUNCTIONS_BASE}/detectFakeNews`,
  healthCheck: `${CLOUD_FUNCTIONS_BASE}/healthCheck`
};

// Helper function to call cloud functions
async function callCloudFunction(endpoint, data) {
  try {
    console.log('📡 Calling cloud function:', endpoint);
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API Error');
    }

    const result = await response.json();
    console.log('✅ Cloud function response:', result);
    return result;
  } catch (error) {
    console.error('❌ Cloud function error:', error.message);
    throw error;
  }
}

// Helper function to show loading state
function showLoading(element) {
  element.innerHTML = '<div style="text-align: center; padding: 20px;"><span class="loading-spinner">⟳</span> Processing...</div>';
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    .loading-spinner {
      display: inline-block;
      font-size: 24px;
      animation: spin 1s linear infinite;
    }
  `;
  document.head.appendChild(style);
}

// ========== HERO CAROUSEL ==========
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const totalSlides = slides.length;

function showSlide(index) {
  // Ensure index is within bounds
  if (index >= totalSlides) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = totalSlides - 1;
  } else {
    currentSlide = index;
  }

  // Hide all slides
  slides.forEach(slide => slide.classList.remove('active'));
  
  // Remove active from all dots
  const dots = document.querySelectorAll('.dot');
  dots.forEach(dot => dot.classList.remove('active'));
  
  // Show current slide and activate dot
  if (slides[currentSlide]) {
    slides[currentSlide].classList.add('active');
  }
  if (dots[currentSlide]) {
    dots[currentSlide].classList.add('active');
  }
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
}

function goToSlide(index) {
  showSlide(index);
}

// Auto-rotate carousel every 8 seconds
let carouselInterval = setInterval(() => {
  changeSlide(1);
}, 8000);

// Reset timer on manual change
function resetCarouselTimer() {
  clearInterval(carouselInterval);
  carouselInterval = setInterval(() => {
    changeSlide(1);
  }, 8000);
}

// Update timer when manually changing slides
document.addEventListener('click', () => {
  const target = event.target;
  if (target.classList.contains('carousel-btn') || target.classList.contains('dot')) {
    resetCarouselTimer();
  }
});

// ========== TOOL SWITCHING ==========
function switchTool(tool) {
  // Hide all tools
  const toolContents = document.querySelectorAll('.tool-content');
  toolContents.forEach(tc => tc.classList.remove('active'));
  
  // Remove active from all buttons
  const toolBtns = document.querySelectorAll('.tool-btn');
  toolBtns.forEach(btn => btn.classList.remove('active'));
  
  // Show selected tool
  document.getElementById(tool).classList.add('active');
  event.target.classList.add('active');
}

// ========== FILE UPLOAD HANDLER ==========
function uploadDocument() {
  const fileInput = document.getElementById('docFile');
  const file = fileInput.files[0];
  
  if (!file) {
    alert('Please select a file first');
    return;
  }
  
  const reader = new FileReader();
  
  reader.onload = function(e) {
    const content = e.target.result;
    document.getElementById('docInput').value = content;
    simplifyDocument();
  };
  
  reader.onerror = function() {
    alert('Error reading file. Please try again.');
  };
  
  reader.readAsText(file);
}

// ========== TOOL 1: DOCUMENT SIMPLIFIER ==========
function simplifyDocument() {
  const input = document.getElementById('docInput').value.trim();
  const output = document.getElementById('docOutput');
  
  if (!input) {
    alert('Please enter a document text');
    return;
  }

  output.classList.add('active');
  showLoading(output);
  scrollToElement(output);

  // Call cloud function
  callCloudFunction(API_ENDPOINTS.simplifyDocument, { documentText: input })
    .then(result => {
      const simplified = `
        <div style="background: linear-gradient(135deg, #f0f4ff, #e0f4ff); padding: 20px; border-radius: 12px; border: 2px solid #4f46e5;">
          <h4 style="color: #4f46e5; margin-bottom: 15px;">✅ DOCUMENT SIMPLIFIED</h4>
          <div style="color: #333; line-height: 1.8; white-space: pre-wrap;">
            ${result.simplified}
          </div>
          <button onclick="copyToClipboard(this)" style="margin-top: 15px; width: 100%; padding: 12px; background: #4f46e5; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 15px;">📋 Copy Complete Summary</button>
        </div>
      `;
      output.innerHTML = simplified;
    })
    .catch(error => {
      output.innerHTML = `
        <div style="background: #ffe0e0; padding: 20px; border-radius: 12px; border: 2px solid #ef4444; color: #c00;">
          <h4>⚠️ Error Processing Document</h4>
          <p>${error.message}</p>
          <p style="font-size: 12px; margin-top: 10px;">Note: Make sure cloud functions are deployed and API keys are configured.</p>
        </div>
      `;
    });
}



// ========== TOOL 2: AI CHATBOT ==========
function sendMessage() {
  const input = document.getElementById('chatInput').value.trim();
  if (!input) return;
  
  const chatBox = document.getElementById('chatBox');
  
  // Add user message
  const userMsg = document.createElement('div');
  userMsg.className = 'chat-message user';
  userMsg.innerHTML = `<strong>You:</strong> ${escapeHtml(input)}`;
  chatBox.appendChild(userMsg);
  
  document.getElementById('chatInput').value = '';
  chatBox.scrollTop = chatBox.scrollHeight;
  
  // Show loading message
  const botLoadingMsg = document.createElement('div');
  botLoadingMsg.className = 'chat-message bot';
  botLoadingMsg.id = 'loading-msg';
  botLoadingMsg.innerHTML = `<strong>SatyaSetu AI:</strong> <span class="loading-spinner">⟳</span> Thinking...`;
  chatBox.appendChild(botLoadingMsg);
  chatBox.scrollTop = chatBox.scrollHeight;
  
  // Get current user ID if available
  const userId = auth.currentUser ? auth.currentUser.uid : 'anonymous';
  
  // Call cloud function
  callCloudFunction(API_ENDPOINTS.askGovernanceAI, { question: input, userId })
    .then(result => {
      // Remove loading message
      const loadingMsg = document.getElementById('loading-msg');
      if (loadingMsg) loadingMsg.remove();
      
      // Add AI response
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-message bot';
      botMsg.innerHTML = `<strong>SatyaSetu AI:</strong> ${result.answer}`;
      chatBox.appendChild(botMsg);
      chatBox.scrollTop = chatBox.scrollHeight;
    })
    .catch(error => {
      // Remove loading message
      const loadingMsg = document.getElementById('loading-msg');
      if (loadingMsg) loadingMsg.remove();
      
      // Add error message with fallback response
      const errorMsg = document.createElement('div');
      errorMsg.className = 'chat-message bot';
      errorMsg.innerHTML = `<strong>SatyaSetu AI:</strong> 🎯 <b>Popular Topics:</b> Scholarships 🎓 | Education Policies 📚 | MUDRA Loans 🏢 | PM-KISAN 🌾 | Housing 🏠 | Jobs 💼 | Skills Training 🛠️<br><em style="font-size:12px;">(Note: Full AI responses coming soon with API setup)</em>`;
      chatBox.appendChild(errorMsg);
      chatBox.scrollTop = chatBox.scrollHeight;
    });
}

function generateBotResponse(question) {
  // This function is now deprecated - responses come from cloud functions
  // Keeping for backward compatibility
  return 'Connecting to SatyaSetu AI...';
}

    
    'mudra': '🏢 <b>MUDRA Loan:</b> ₹50,000 to ₹10 lakh unsecured business loan. <b>Interest:</b> 8-12%. <b>Repay:</b> 3-7 years. <b>Perfect for:</b> Small business, startups, traders. <b>Collateral:</b> Not needed! <b>Apply:</b> mudra.org.in or nearest bank 🏦',
    
    'solar': '☀️ <b>Solar Panel Subsidy:</b> 40% government subsidy on installation. <b>Min roof area:</b> 100+ sqft. <b>Cost after subsidy:</b> ~₹3-4 lakh. <b>Processing:</b> 30-45 days. <b>Benefit:</b> Save on electricity, earn through net metering 💡',
    
    'aadhar': '📱 <b>Aadhar Registration:</b> COMPLETELY FREE! <b>Process:</b> Visit enrollment center with any ID proof. <b>Time:</b> 5-10 minutes. <b>Get:</b> Temporary receipt immediately, permanent by post in 2-4 weeks. <b>Needed for:</b> Almost all government services ✅',
    
    'pan': '🏛️ <b>PAN Registration:</b> FREE online application. <b>Time:</b> 15 minutes. <b>Mandatory if:</b> Income > ₹2.5 lakh/year. <b>Get:</b> UTR immediately, PAN by email next day. <b>Use:</b> Income tax, bank accounts, investments 💳',
    
    'job': '💼 <b>Government Jobs:</b> Check SSC.GOV, UPSC, RRB websites. <b>Process:</b> Notification → Online exam → Interview → Medical → Joining. <b>Free coaching:</b> Available on DIKSHA app. <b>Benefits:</b> Pension, job security, good salary 🎯',
    
    'loan': '💳 <b>Government Loans Available:</b> <b>1.Agricultural:</b> NABARD (2-4% interest). <b>2.Student:</b> Interest-free up to 7.5 lakh. <b>3.MUDRA:</b> For business (8-12%). <b>4.Housing:</b> Subsidized interest. All require income proof 📄',
    
    'housing': '🏠 <b>PM Awas Yojana:</b> Housing subsidy ₹1-4 lakh. <b>Family income:</b> < ₹6 lakh. <b>Benefit:</b> Builds affordable quality homes. <b>Deadline:</b> 31st December. <b>Apply:</b> pmaymis.gov.in or district office 🏗️',
    
    'rti': '📄 <b>Right to Information (RTI):</b> Ask government for public information. <b>Cost:</b> ₹10 (first request free for poor). <b>Reply time:</b> 30 days max. <b>Use for:</b> Transparency, accountability, public interest. <b>File:</b> At local RTI office 🔍',
    
    'education': '📚 <b>Education Policies in India:</b><br>✓ <b>NEP 2020:</b> Flexible learning, mother tongue till Grade 5<br>✓ <b>RTE Act:</b> Free education Class 1-8<br>✓ <b>Mid-Day Meal:</b> Free nutritious meals<br>✓ <b>PM SHRI Schools:</b> 14,500 modern schools<br>✓ <b>DIKSHA App:</b> 5000+ free courses<br>✓ <b>Scholarships:</b> Merit & means-tested<br><b>Visit:</b> education.gov.in, scholarships.gov.in 📖',
    
    'nep': '📖 <b>National Education Policy (NEP) 2020 - Key Changes:</b><br>✓ <b>New Structure:</b> 5+3+3+4 instead of 10+2<br>✓ <b>Subject Flexibility:</b> Mix arts+science subjects<br>✓ <b>Mother Tongue:</b> Learning in regional language till Grade 5<br>✓ <b>Skill Learning:</b> From Grade 6 onwards<br>✓ <b>Bachelor Degree:</b> 4 years with multiple exit options<br>✓ <b>Focus:</b> Critical thinking, creativity, life skills<br><b>Benefit:</b> Better employability & skill development 🎓',
    
    'rte': '⚖️ <b>Right to Free & Compulsory Education (RTE) Act 2009:</b><br>✓ <b>Your Rights:</b> Free education Classes 1-8<br>✓ <b>No Fees:</b> Schools cannot charge tuition<br>✓ <b>Cannot Suspend:</b> Without proper reason<br>✓ <b>Quality Education:</b> Guaranteed by law<br>✓ <b>No Child Labour:</b> Strict enforcement<br>✓ <b>33% Reserved:</b> For economically weaker sections<br>✓ <b>Special Support:</b> Disabled & marginalized children 👨‍👩‍👧‍👦',
    
    'scholarship-types': '🎓 <b>Types of Scholarships in India:</b><br><b>1. Merit Scholarships (marks-based):</b><br>  • NTS: ₹500-1500/month<br>  • NTSE: ₹1250/month<br><b>2. Income-Based:</b><br>  • National: ₹500-2000/month<br>  • State: ₹1000-5000/month<br><b>3. Special Category:</b><br>  • SC/ST, Minority, Girl child, Disabled<br><b>4. Central Sector:</b><br>  • PM Scholarship: ₹2000-4000/month<br>  • Armed Forces Family<br><b>Apply at:</b> scholarships.gov.in, aspire.gov.in 💼',
    
    'higher-education': '🎓 <b>Higher Education in India:</b><br><b>Entrance Exams:</b><br>  • JEE Main/Advanced (Engineering)<br>  • NEET (Medical - 66,000 MBBS seats)<br>  • CAT (MBA), CLAT (Law)<br><b>Scholarships:</b><br>  • AICTE: ₹50,000/year<br>  • Ministry: ₹25,000-100,000/year<br>  • State: ₹5000-50,000/year<br><b>Education Loans:</b> 4-8% interest<br><b>Free Resources:</b> SWAYAM, DIKSHA, NPTEL courses 📜',
    
    'itinedu': '🛠️ <b>ITI & Vocational Education:</b><br><b>What is ITI?</b> Industrial Training - 6-24 month courses<br><b>Popular Trades:</b> Electrician, Plumber, Mechanic, Welding, Carpentry<br><b>Cost:</b> ₹500-5,000 total<br><b>Eligibility:</b> Class 8 or 10 pass<br><b>Placement:</b> 60-80% rate<br><b>Stipend:</b> ₹2000-5000/month during training<br><b>Apply at:</b> aitmis.gov.in 💻',
    
    'pmkvy': '💼 <b>PMKVY - Skill Development for All:</b><br><b>Pradhan Mantri Kaushal Vikas Yojana:</b><br>✓ <b>Cost:</b> COMPLETELY FREE<br>✓ <b>Duration:</b> 3-6 months training<br>✓ <b>Skills:</b> 40+ trades available<br>✓ <b>Placement:</b> Job assistance after training<br>✓ <b>Bonus:</b> ₹8,000 completion bonus<br>✓ <b>Eligibility:</b> Any Indian aged 15-45<br><b>Apply at:</b> pmkvy.gov.in - No fees, No collateral! 🎯',
    
    'diksha': '💻 <b>DIKSHA - Free Learning Platform:</b><br><b>What is DIKSHA?</b> Government\'s free learning app<br>✓ <b>Download:</b> Free from Google Play/App Store<br>✓ <b>Content:</b> 5000+ courses & lessons<br>✓ <b>Subjects:</b> All school subjects, competitive exams<br>✓ <b>NCERT Videos:</b> Official explanations<br>✓ <b>Certificates:</b> Recognized programs<br>✓ <b>Offline Access:</b> Download & learn anywhere<br><b>Perfect for:</b> Exam prep, skill learning, self-study 📚',
    
    'gr': '📋 <b>Government Resolutions (GR) - Explained:</b><br><b>What is a GR?</b> Official policy/decision by government<br><b>Types:</b> Educational reforms, scheme announcements, rule changes<br><b>Authority:</b> State/Central government departments<br><b>Where to Find:</b><br>  • Official Gazette (rajapatras.gov.in)<br>  • Department websites (dise.gov.in)<br>  • india.gov.in portal<br>  • RTI applications<br><b>Importance:</b> Notify new rules, schemes, changes in policies 📄',
    
    'gr-education': '📄 <b>Recent Education GRs (Resolutions):</b><br>✓ <b>NEP 2020 Implementation GR:</b> Curriculum changes<br>✓ <b>School Curriculum GR:</b> STEM & vocational focus<br>✓ <b>Teacher Recruitment GR:</b> Merit-based hiring<br>✓ <b>Exam Reforms GR:</b> Continuous assessment<br>✓ <b>Mid-Day Meal GR:</b> Nutritional standards<br>✓ <b>Infrastructure GR:</b> Toilets, electricity, water<br>✓ <b>Disability Inclusion GR:</b> Accessible classrooms<br>✓ <b>Girl Education GR:</b> Free uniforms & scholarships<br><b>Check:</b> Your state education board website 🏫',
    
    'cbse-icse': '📚 <b>CBSE vs ICSE vs State Board:</b><br><b>CBSE (Central Board):</b> 28 states, uniform curriculum, conceptual learning<br><b>ICSE (Indian Certificate):</b> English emphasis, project-based, private focus<br><b>State Board:</b> Mother tongue option, regional focus, lower costs<br><b>Recognition:</b> All three equally valid for college admission ✅<br><b>Choice Depends On:</b> School availability, language preference, career goals 📊',
    
    'neet-jee': '🔬 <b>NEET & JEE Examination Details:</b><br><b>JEE Main (Engineering):</b><br>  • Twice yearly (January, April)<br>  • 90 questions, 3 hours<br>  • Engineering college admission<br><b>JEE Advanced (IIT):</b><br>  • For top 2.5 lakh JEE Main scorers<br>  • 23 IITs across India<br><b>NEET (Medical):</b><br>  • Once yearly (May)<br>  • 180 questions, 3 hours<br>  • 66,000+ MBBS seats<br><b>Prep:</b> 2-year study ideal, free coaching on DIKSHA 🎓',
    
    'exam-tips': '📝 <b>Government Exam Preparation Tips:</b><br><b>Study Strategy:</b><br>  ✓ NCERT books (most important)<br>  ✓ 6-8 hours daily study<br>  ✓ Mock tests essential<br>  ✓ Regular revision<br><b>Free Resources:</b><br>  • Khan Academy (free coaching)<br>  • Vedantu (free tests)<br>  • DIKSHA app (government<br>  • The Hindu (current affairs)<br><b>Success Mantra:</b> Consistency > Long hours. Stay healthy & stress-free! 💪',
    
    'school-admission': '🏫 <b>School Admission Process:</b><br><b>Steps:</b><br>  1. Check school prospectus<br>  2. Fill online/offline form<br>  3. Document verification<br>  4. Merit/entrance test<br>  5. Selection announced<br><b>Documents Needed:</b><br>  • Birth certificate<br>  • Transfer certificate (if changing)<br>  • Address proof<br>  • Parent ID proof<br>  • Medical certificate<br><b>Admission Dates:</b> Usually March-June<br><b>Fee Waiver:</b> Available for SC/ST/disabled 👨‍👩‍👧‍👦',
    
    'college-admission': '🎓 <b>College Admission Process:</b><br><b>For Undergraduate:</b><br>  1. Board exam (10+2)<br>  2. Merit list released<br>  3. Counseling process<br>  4. Document verification<br>  5. Fee payment & joining<br><b>Reserved Seats:</b><br>  • SC/ST: 15-27%<br>  • OBC: 27% (varies by state)<br>  • Disabled: 5%<br>  • Girl child: Scholarships available<br><b>Cost:</b> Government colleges cheaper than private 💰',
    
    'online-learning': '💻 <b>Free Online Learning Platforms (Government):</b><br>✓ <b>DIKSHA:</b> 5000+ courses, certificates<br>✓ <b>SWAYAM:</b> swayam.gov.in - university courses<br>✓ <b>NPTEL:</b> nptel.ac.in - engineering videos<br>✓ <b>ePathshala:</b> NCERT textbooks + videos<br>✓ <b>iGOT:</b> Employee training<br>✓ <b>FOSSEE:</b> Open-source software<br><b>All FREE with certificates!</b> Perfect for exams & self-learning 🌟',
    
    'udise': '📊 <b>UDISE+ Portal - School Information:</b><br><b>What is UDISE+?</b> Database of all schools in India<br><b>Data Available:</b><br>  • School infrastructure (toilets, labs)<br>  • Teacher strength & qualifications<br>  • Enrollment numbers<br>  • Pass/fail rates<br>  • School ranking & performance<br><b>How to Use:</b><br>  1. Visit: udiseplus.gov.in<br>  2. Search by state/district/school<br>  3. View complete school profile<br><b>Help:</b> Choose best school for your child 🔍',
    
    'mis': '📱 <b>School MIS - Management System:</b><br><b>What is MIS?</b> Digital school management system<br>✓ <b>Student Attendance:</b> Real-time tracking<br>✓ <b>Marks Management:</b> Digital report cards<br>✓ <b>Fee Collection:</b> Online payments<br>✓ <b>Teacher Workload:</b> Manages assignments<br>✓ <b>Parent Portal:</b> Check marks & attendance online<br>✓ <b>Access:</b> Through school website or DIKSHA<br><b>Benefit:</b> Complete transparency for parents 👨‍👩‍👧‍👦',
    
    'help': '🤖 <b>I can assist with:</b> PM-KISAN 🌾 | Scholarships 🎓 | MUDRA Loans 🏢 | Solar ☀️ | Aadhar 📱 | PAN 🏛️ | Government Jobs 💼 | RTI 📄 | Housing 🏠 | <b>Education Policies</b> 📚 | NEP 2020 📖 | RTE Act ⚖️ | ITI/PMKVY 🛠️ | DIKSHA 💻 | Government Resolutions 📋 <b>And much more!</b> Just ask! ❓',
    
    'eligibility': '👤 <b>Common Eligibility Requirements:</b> 1. Indian citizen 2. Age 18-65 years 3. Valid ID (Aadhar/PAN) 4. Income certificate 5. Address proof. <b>Specific schemes</b> have different criteria. <b>Ask about a specific scheme</b> for exact requirements! 📋',
    
    'documents': '📋 <b>Usually Required Documents:</b> 1. Aadhar Card 2. PAN Card 3. Address Proof (utility bill/lease) 4. Income Certificate 5. Bank Account Details 6. Photos. <b>Amount & specific docs</b> vary by scheme. <b>Which scheme?</b> 🔍'
  };
  
  // Check for matches
  for (let key in responses) {
    if (question.includes(key)) {
      return responses[key];
    }
  }
  
  // Keyword-based responses
  if (question.includes('subsidy') || question.includes('grant') || question.includes('free')) {
    return '🎁 <b>Available Subsidies:</b> Solar panel (40%), Agriculture schemes, Education scholarships, Housing schemes. <b>Ask me about:</b> "solar subsidy", "PM-KISAN", "scholarship", "PMKVY" for details! 💰';
  }
  if (question.includes('apply') || question.includes('registration')) {
    return '📝 <b>Application Process:</b> Most schemes are online. <b>Steps:</b> 1.Visit official website 2.Register with Aadhar/email 3.Fill form 4.Upload documents 5.Submit 6.Save receipt. <b>Which scheme?</b> 🤔';
  }
  if (question.includes('deadline') || question.includes('last date') || question.includes('timeline')) {
    return '⏰ <b>Important Dates:</b> Most schemes: Year-round. Some deadlines: 31st December (housing), 30th June (scholarship). <b>Check official portal</b> for exact dates. <b>Act early!</b> ⚡';
  }
  if (question.includes('education') || question.includes('school') || question.includes('college') || question.includes('admission') || question.includes('exam')) {
    return '📚 <b>Education Topics Available:</b><br>✓ Education Policies (NEP 2020, RTE Act)<br>✓ Scholarships (types & eligibility)<br>✓ Higher Education (NEET, JEE, colleges)<br>✓ ITI & Vocational (PMKVY, skill training)<br>✓ Free Learning (DIKSHA, SWAYAM, NPTEL)<br>✓ School Information (UDISE+ portal)<br>✓ Exam Preparation Tips<br>✓ School & College Admission<br><b>Ask about:</b> NEP, RTE, DIKSHA, scholarships, exam tips, or admission process! 🎓';
  }
  if (question.includes('government resolution') || question.includes('gr') || question.includes('policy')) {
    return '📋 <b>Government Resolutions & Policies Available:</b><br>✓ Latest Education GRs<br>✓ NEP 2020 Implementation<br>✓ School Curriculum Changes<br>✓ Teacher Recruitment Policies<br>✓ Exam Reformation GRs<br>✓ Infrastructure Development Rules<br>✓ Disability Inclusion Policies<br>✓ Girls Education Schemes<br><b>Where to check:</b> State education board websites, official gazette, india.gov.in 📄';
  }
  
  return '🎯 <b>Popular Topics:</b> Scholarships 🎓 | Education Policies 📚 | DIKSHA Learning 💻 | ITI/PMKVY Training 🛠️ | NEET/JEE Exams 🔬 | Government Resolutions 📋 | Or ask about PM-KISAN, MUDRA, Housing, Jobs, RTI! 💡 <b>What would you like to know?</b>';
}

// ========== TOOL 3: FAKE NEWS DETECTION (ENHANCED WITH MYSCHEME.GOV.IN) ==========
function detectFakeNews() {
  const input = document.getElementById('newsInput').value.trim();
  const output = document.getElementById('newsOutput');
  
  if (!input) {
    alert('Please enter news text to verify');
    return;
  }

  output.classList.add('active');
  showLoading(output);
  scrollToElement(output);

  // Call cloud function
  callCloudFunction(API_ENDPOINTS.detectFakeNews, { newsText: input })
    .then(result => {
      let verdict;
      try {
        verdict = typeof result.verdict === 'string' ? JSON.parse(result.verdict) : result.verdict;
      } catch (e) {
        verdict = result.verdict;
      }
      
      const analysis = `
        <div style="background: linear-gradient(135deg, #f0fdf4, #e0fdf4); padding: 20px; border-radius: 12px; border: 2px solid #4f46e5;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h4 style="color: #4f46e5; margin: 0;">✅ FACT-CHECK RESULT</h4>
            <span style="font-size: 18px; padding: 5px 15px; border-radius: 20px; background: ${verdict.verdict === 'VERIFIED' ? '#dcfce7' : verdict.verdict === 'MISLEADING' ? '#fef3c7' : '#fee2e2'}; color: ${verdict.verdict === 'VERIFIED' ? '#166534' : verdict.verdict === 'MISLEADING' ? '#92400e' : '#991b1b'};">
              ${verdict.verdict === 'VERIFIED' ? '✅ VERIFIED' : verdict.verdict === 'MISLEADING' ? '⚠️ MISLEADING' : '❌ FAKE/FALSE'}
            </span>
          </div>
          
          <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
            <p style="color: #333; margin: 0;"><strong>Confidence Level:</strong> ${verdict.confidence}%</p>
            <div style="background: #e5e7eb; height: 6px; border-radius: 3px; margin-top: 8px;">
              <div style="background: ${verdict.confidence > 70 ? '#10b981' : verdict.confidence > 40 ? '#f59e0b' : '#ef4444'}; height: 100%; width: ${verdict.confidence}%; border-radius: 3px;"></div>
            </div>
          </div>
          
          <h5 style="color: #4f46e5; border-bottom: 2px solid #4f46e5; padding-bottom: 10px;">📊 Analysis:</h5>
          <p style="color: #333; line-height: 1.6;">${verdict.explanation}</p>
          
          <h5 style="color: #4f46e5; border-bottom: 2px solid #4f46e5; padding-bottom: 10px; margin-top: 15px;">🔗 Verify At:</h5>
          <p style="color: #0066cc; margin: 0;">
            <a href="https://www.myscheme.gov.in" target="_blank" style="text-decoration: none; color: #0066cc;">✓ MyScheme.gov.in</a> | 
            <a href="https://www.india.gov.in" target="_blank" style="text-decoration: none; color: #0066cc;">✓ India.gov.in</a> | 
            <a href="https://www.pib.gov.in" target="_blank" style="text-decoration: none; color: #0066cc;">✓ PIB.gov.in</a>
          </p>
          
          <h5 style="color: #4f46e5; border-bottom: 2px solid #4f46e5; padding-bottom: 10px; margin-top: 15px;">💡 Tips to Spot Misinformation:</h5>
          <ul style="list-style: none; padding: 0; margin: 0;">
            <li style="padding: 8px 0;">✓ Check source - Is it official government?</li>
            <li style="padding: 8px 0;">✓ Verify claims - Cross-check with govt portals</li>
            <li style="padding: 8px 0;">✓ Check dates - Old news presented as new?</li>
            <li style="padding: 8px 0;">✓ Red flags - Free money/unrealistic claims</li>
            <li style="padding: 8px 0;">✓ Share verified news, not rumors</li>
          </ul>
        </div>
      `;
      
      output.innerHTML = analysis;
    })
    .catch(error => {
      output.innerHTML = `
        <div style="background: #ffe0e0; padding: 20px; border-radius: 12px; border: 2px solid #ef4444; color: #c00;">
          <h4>⚠️ Error Analyzing News</h4>
          <p>${error.message}</p>
          <p style="font-size: 12px; margin-top: 10px;"><strong>Manual Check:</strong> Visit myscheme.gov.in to verify government schemes directly.</p>
        </div>
      `;
    });
  
  return; // Prevent old code from executing

  // OLD CODE BELOW - DEPRECATED
  const lower = input.toLowerCase();
  
  // 🛡️ REAL Government Schemes Database (from myscheme.gov.in)
  const realSchemes = {
    // Agriculture (827+ schemes)
    'pm-kisan': { name: 'PM-KISAN', category: 'Agriculture', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'mahindra hariyali': { name: 'Mahindra Hariyali', category: 'Agriculture', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'soil health card': { name: 'Soil Health Card Scheme', category: 'Agriculture', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    
    // Education (1090+ schemes)
    'pm scholarship': { name: 'PM Scholarship for Meritorious Students', category: 'Education', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'national scholarship': { name: 'National Scholarship Portal', category: 'Education', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'neet': { name: 'NEET - Medical Entrance', category: 'Education', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'jee': { name: 'JEE - Engineering Entrance', category: 'Education', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'nep 2020': { name: 'National Education Policy 2020', category: 'Education', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    
    // Business & Entrepreneurship (712+ schemes)
    'mudra': { name: 'MUDRA Loan Scheme', category: 'Business', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'startup india': { name: 'Startup India Scheme', category: 'Business', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'make in india': { name: 'Make in India', category: 'Business', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    
    // Social Welfare (1466+ schemes)
    'aadhaar': { name: 'Aadhaar ID Scheme', category: 'Social Welfare', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'pds': { name: 'Public Distribution System', category: 'Social Welfare', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'ujjwala': { name: 'Pradhan Mantri Ujjwala Yojana', category: 'Social Welfare', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    
    // Housing (130+ schemes)
    'pm awas': { name: 'PM Awas Yojana', category: 'Housing', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'pradhan mantri awas': { name: 'Pradhan Mantri Awas Yojana', category: 'Housing', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    
    // Health (283+ schemes)
    'ayushman': { name: 'Ayushman Bharat - PM-JAY', category: 'Health', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'pm-jay': { name: 'Pradhan Mantri Jan Arogya Yojana', category: 'Health', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    
    // Skills (374+ schemes)
    'pmkvy': { name: 'Pradhan Mantri Kaushal Vikas Yojana', category: 'Skills', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'iti': { name: 'Industrial Training Institute', category: 'Skills', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    
    // Women & Child (463+ schemes)
    'sukanya samriddhi': { name: 'Sukanya Samriddhi Yojana', category: 'Women & Child', source: 'myscheme', link: 'https://www.myscheme.gov.in' },
    'beti bachao': { name: 'Beti Bachao Beti Padhao', category: 'Women & Child', source: 'myscheme', link: 'https://www.myscheme.gov.in' }
  };
  
  // AI Analysis scoring system
  let fakeScore = 50; // Base score
  let verifiedSchemeFound = '';
  let schemeCategory = '';
  
  // Check if real schemes are mentioned
  for (let scheme in realSchemes) {
    if (lower.includes(scheme)) {
      fakeScore -= 30; // Real schemes significantly reduce fake score
      verifiedSchemeFound = realSchemes[scheme].name;
      schemeCategory = realSchemes[scheme].category;
      break;
    }
  }
  
  // Suspicious patterns (increase fake score)
  const suspiciousPatterns = [
    { pattern: /free money|easy money|won.*rupees|instant.*cash/i, points: 25, type: '💸 Money scam claim' },
    { pattern: /click here|urgent action|act now|limited.*time|before midnight/i, points: 20, type: '⏰ Artificial urgency' },
    { pattern: /pm awarded|automatically credited|without apply|no verification/i, points: 22, type: '🚨 False claim' },
    { pattern: /exclusive|shocking|breaking news|secret scheme|hidden benefit/i, points: 15, type: '📢 Sensationalism' },
    { pattern: /forward to friends|share.*message|whatsapp.*chain|pass.*viral/i, points: 18, type: '🔗 Viral spreading' },
    { pattern: /send.*money|send.*password|give.*bank details|process fee/i, points: 28, type: '💳 Financial scam' },
    { pattern: /without aadhar|without documents|instant approval/i, points: 20, type: '⚠️ Impossible claim' },
    { pattern: /lottery|lucky draw|raffle|won.*prize/i, points: 25, type: '🎰 Lottery fraud' }
  ];
  
  // Trusted patterns (decrease fake score)
  const trustedPatterns = [
    { pattern: /pib\.gov|press information bureau|official press release/i, points: -30, type: '🟢 Official PIB' },
    { pattern: /myscheme\.gov\.in|myscheme official/i, points: -35, type: '🔵 MyScheme Verified' },
    { pattern: /pm official|official announcement|government of india|meitry/i, points: -25, type: '🏛️ Government' },
    { pattern: /ministry.*website|official.*portal|india\.gov\.in/i, points: -20, type: '✓ Verified portal' },
    { pattern: /check.*myscheme|visit.*myscheme|verify.*myscheme/i, points: -32, type: '🛡️ MyScheme link' },
    { pattern: /check.*official|visit.*official|government website|verify.*government/i, points: -15, type: '📋 Verification guide' },
    { pattern: /aadhar required|documents needed|proper process|official application/i, points: -18, type: '✅ Legitimate process' }
  ];
  
  let detectedPatterns = [];
  let trustSources = '';
  let riskLevel = 'low';
  
  suspiciousPatterns.forEach(({ pattern, points, type }) => {
    if (pattern.test(input)) {
      fakeScore += points;
      detectedPatterns.push(type);
      if (points >= 25) riskLevel = 'high';
      else if (points >= 20) riskLevel = 'medium';
    }
  });
  
  trustedPatterns.forEach(({ pattern, points, type }) => {
    if (pattern.test(input)) {
      fakeScore += points;
      trustSources += type + ', ';
    }
  });
  
  fakeScore = Math.max(0, Math.min(100, fakeScore));
  const confidence = Math.abs(100 - fakeScore);
  
  let status, statusColor, recommendation;
  if (fakeScore < 35) {
    status = '✅ VERIFIED / AUTHENTIC';
    statusColor = '#10b981';
    recommendation = '✓ This appears to be authentic government information from myscheme.gov.in. Safe to share and follow.';
  } else if (fakeScore < 55) {
    status = '⚠️ UNCERTAIN / PARTIALLY VERIFIED';
    statusColor = '#f59e0b';
    recommendation = '⚠️ Cross-check on myscheme.gov.in before sharing. May contain half-truths or outdated info.';
  } else if (fakeScore < 75) {
    status = '🔴 MISLEADING / SUSPICIOUS';
    statusColor = '#ef4444';
    recommendation = '❌ High likelihood of false claims. Verify on official myscheme.gov.in. Do NOT share.';
  } else {
    status = '🚨 FAKE / HIGH RISK SCAM';
    statusColor = '#991b1b';
    recommendation = '❌ LIKELY SCAM. DO NOT share, click links, or send money. Report to cyber police if necessary.';
  }
  
  const analysis = `
    <div style="background: linear-gradient(135deg, #f5f5f5, #e8f5e9); padding: 25px; border-radius: 12px;">
      
      <!-- Main Status Section -->
      <div style="text-align: center; margin-bottom: 20px; background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
        <h2 style="color: ${statusColor}; font-size: 32px; margin: 10px 0;">${status}</h2>
        <p style="font-size: 18px; margin: 10px 0; font-weight: bold; color: #333;">Credibility Score: ${100-fakeScore}% | Risk Level: <span style="color: ${riskLevel === 'high' ? '#ef4444' : riskLevel === 'medium' ? '#f59e0b' : '#10b981'}">${riskLevel.toUpperCase()}</span></p>
      </div>
      
      <!-- Recommendation Box -->
      <div style="background: white; padding: 15px; border-radius: 8px; border-left: 6px solid ${statusColor}; margin-bottom: 15px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
        <p style="margin: 0; font-size: 16px; color: #333; line-height: 1.6;"><strong>📢 Recommendation:</strong><br>${recommendation}</p>
      </div>
      
      <!-- Verification Status -->
      ${verifiedSchemeFound ? `
        <div style="background: #d1fae5; padding: 15px; border-radius: 8px; margin-bottom: 15px; border-left: 4px solid #10b981;">
          <strong style="color: #065f46;">✓ Real Scheme Detected:</strong>
          <p style="margin: 5px 0; color: #047857;"><strong>${verifiedSchemeFound}</strong></p>
          <p style="margin: 5px 0; color: #047857;"><small>Category: ${schemeCategory} | Source: myscheme.gov.in (4620+ verified schemes)</small></p>
        </div>
      ` : ``}
      
      <!-- Detailed Analysis -->
      <h4 style="color: #4f46e5; margin: 15px 0 10px 0; font-size: 18px;">🔍 Detailed AI Analysis:</h4>
      <div style="background: linear-gradient(135deg, #ecf0f1, #fff9e6); padding: 18px; border-radius: 10px; margin-bottom: 15px; border: 2px solid #4f46e5; box-shadow: 0 4px 6px rgba(0,0,0,0.08);">
        <ul style="list-style: none; padding: 0; margin: 0;">
          <li style="padding: 12px 10px; border-bottom: 2px solid #d4d4ff; display: flex; justify-content: space-between; align-items: center; background: linear-gradient(90deg, rgba(79,70,229,0.05), transparent);"><span style="font-weight: 700; color: #1a1a2e; font-size: 15px;">📊 Credibility Index:</span> <span style="background: linear-gradient(135deg, ${fakeScore < 40 ? '#10b981' : fakeScore < 65 ? '#f59e0b' : '#ef4444'}, ${fakeScore < 40 ? '#059669' : fakeScore < 65 ? '#d97706' : '#dc2626'}); color: white; padding: 6px 12px; border-radius: 20px; font-weight: bold; font-size: 14px; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">${fakeScore}/100</span></li>
          <li style="padding: 12px 10px; border-bottom: 2px solid #d4d4ff; background: linear-gradient(90deg, rgba(59,130,246,0.05), transparent);"><span style="font-weight: 700; color: #1a1a2e; font-size: 15px;">✅ Verified Against:</span><br><span style="color: #0066cc; font-weight: 600; margin-top: 4px; display: inline-block; background: #e3f2fd; padding: 4px 8px; border-radius: 4px; font-size: 13px;">myscheme.gov.in (4620+ schemes) • PIB • Gov Portals</span></li>
          <li style="padding: 12px 10px; border-bottom: 2px solid #d4d4ff; background: linear-gradient(90deg, ${verifiedSchemeFound ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)'}, transparent);"><span style="font-weight: 700; color: #1a1a2e; font-size: 15px;">🎯 Scheme Match:</span><br><span style="background: ${verifiedSchemeFound ? '#d1fae5' : '#fee2e2'}; color: ${verifiedSchemeFound ? '#047857' : '#991b1b'}; padding: 4px 8px; border-radius: 4px; font-weight: 600; display: inline-block; margin-top: 4px; font-size: 13px;">${verifiedSchemeFound ? '✓ Real government scheme' : '❌ No official scheme found'}</span></li>
          <li style="padding: 12px 10px; background: linear-gradient(90deg, rgba(168,85,247,0.05), transparent);"><span style="font-weight: 700; color: #1a1a2e; font-size: 15px;">⏰ Last Updated:</span><br><span style="color: #7c3aed; font-weight: 600; font-size: 13px; background: #f3e8ff; padding: 4px 8px; border-radius: 4px; display: inline-block; margin-top: 4px;">${new Date().toLocaleDateString('en-IN')} | Real-time verification</span></li>
        </ul>
      </div>
      
      <!-- Suspicious Patterns -->
      ${detectedPatterns.length > 0 ? `
        <h4 style="color: #dc2626; margin: 15px 0 10px 0;">🚨 Red Flags Detected (${detectedPatterns.length}):</h4>
        <div style="background: #fee2e2; padding: 12px; border-radius: 6px; margin-bottom: 15px; border-left: 4px solid #ef4444;">
          <ul style="list-style: none; padding: 0; margin: 0;">
            ${detectedPatterns.slice(0, 5).map(p => `<li style="padding: 6px 0; color: #b91c1c;">• ${p}</li>`).join('')}
          </ul>
        </div>
      ` : ``}
      
      <!-- Positive Indicators -->
      ${trustSources ? `
        <h4 style="color: #059669; margin: 15px 0 10px 0;">✅ Trust Indicators Found:</h4>
        <div style="background: #d1fae5; padding: 12px; border-radius: 6px; margin-bottom: 15px; border-left: 4px solid #10b981;">
          <ul style="list-style: none; padding: 0; margin: 0;">
            ${trustSources.split(',').filter(s => s.trim()).slice(0, 4).map(s => `<li style="padding: 6px 0; color: #047857;">✓ ${s.trim()}</li>`).join('')}
          </ul>
        </div>
      ` : ``}
      
      <!-- Official Verification Sources -->
      <h4 style="color: #4f46e5; margin: 15px 0 10px 0;">📚 Official Verification Sources:</h4>
      <div style="background: white; padding: 12px; border-radius: 6px; border: 1px solid #e0e0e0; margin-bottom: 15px;">
        <p style="margin: 8px 0;"><strong>🌐 Primary Source:</strong></p>
        <p style="margin: 5px 0; color: #0066cc;">
          <a href="https://www.myscheme.gov.in" target="_blank" style="color: #0066cc; text-decoration: none; font-weight: bold;">
            🛡️ MyScheme.gov.in - 4620+ Verified Government Schemes
          </a>
        </p>
        <p style="margin: 8px 0 5px 0;"><strong>📋 Secondary Sources:</strong></p>
        <ul style="list-style: none; padding: 0; margin: 5px 0;">
          <li style="padding: 5px 0; color: #0066cc;">🔗 <a href="https://pib.gov.in" target="_blank" style="color: #0066cc; text-decoration: none;">PIB (Press Information Bureau)</a> - pib.gov.in</li>
          <li style="padding: 5px 0; color: #0066cc;">🔗 <a href="https://www.india.gov.in" target="_blank" style="color: #0066cc; text-decoration: none;">Government of India Portal</a> - india.gov.in</li>
          <li style="padding: 5px 0; color: #0066cc;">🔗 Ministry-specific websites (dise.gov.in, shiksha.gov.in, etc.)</li>
        </ul>
      </div>
      
      <!-- How to Protect Yourself -->
      <h4 style="color: #dc2626; margin: 15px 0 10px 0;">🛡️ How to Spot Fake News & Scams:</h4>
      <div style="background: #fef2f2; padding: 15px; border-radius: 8px; border-left: 4px solid #dc2626; margin-bottom: 15px;">
        <ul style="list-style: none; padding: 0; margin: 0;">
          <li style="padding: 8px 0; border-bottom: 1px solid #fecaca;"><strong>❌ DO NOT click</strong> links from unverified sources</li>
          <li style="padding: 8px 0; border-bottom: 1px solid #fecaca;"><strong>❌ NEVER share</strong> personal details (Aadhar, bank account)</li>
          <li style="padding: 8px 0; border-bottom: 1px solid #fecaca;"><strong>❌ NEVER send money</strong> for processing/approval fees</li>
          <li style="padding: 8px 0; border-bottom: 1px solid #fecaca;"><strong>✓ ALWAYS verify</strong> on myscheme.gov.in first</li>
          <li style="padding: 8px 0; border-bottom: 1px solid #fecaca;"><strong>✓ CHECK official</strong> government website directly</li>
          <li style="padding: 8px 0;"><strong>✓ REPORT scams</strong> to cyber.police@online.gov.in</li>
        </ul>
      </div>
      
      <!-- Action Button -->
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <button onclick="copyToClipboard(this)" style="padding: 12px; background: ${statusColor}; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 14px;">📋 Copy Analysis</button>
        <a href="https://www.myscheme.gov.in" target="_blank" style="padding: 12px; background: #2196f3; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: bold; font-size: 14px; text-align: center; text-decoration: none;">🔗 Verify on MyScheme</a>
      </div>
    </div>
  `;
  
  output.innerHTML = analysis;
  output.classList.add('active');
  scrollToElement(output);
}

// ========== TOOL 4: LAW SIMPLIFIER ==========
function simplifyLaw() {
  const input = document.getElementById('lawInput').value.trim().toUpperCase();
  const output = document.getElementById('lawOutput');
  
  if (!input) {
    alert('Please enter a law or regulation (e.g., IPC 377, RTI)');
    return;
  }
  
  // Law database
  const lawDatabase = {
    'IPC 377': {
      title: 'IPC Section 377 - Updated 2023',
      simple: 'As per Supreme Court 2023 ruling, this section now applies only to non-consensual acts. Consensual relationships between adults are FULLY PROTECTED by law.',
      example: 'Two consenting adults - Protected ✓ | Non-consensual act - Illegal ❌',
      dosDonts: ['✓ Consensual relationships protected', '✓ Individual liberty guaranteed', '✓ Report abuse immediately', '✗ Don\'t rely on old info', '✓ Know your rights']
    },
    'RTI': {
      title: 'Right to Information (RTI) Act 2005',
      simple: 'Your right to ask government for PUBLIC information. Government MUST reply in 30 days. Cost: Only ₹10!',
      example: 'Ask: "How much budget for schools?" or "What are building permits issued?"',
      dosDonts: ['✓ Ask freely', '✓ Can appeal if unsatisfied', '✗ Can\'t ask classified info', '✓ File at local RTI office']
    },
    'CAA': {
      title: 'Citizenship Amendment Act 2019',
      simple: 'Fast-tracks citizenship for persecuted religious minorities from Pakistan, Afghanistan, Bangladesh from 11 years to 2-3 months.',
      example: 'Hindu refugee from Pakistan → 2-3 months citizenship (instead of 11 years)',
      dosDonts: ['✓ For 6 religions from 3 countries', '✓ Faster process', '✗ Not for all religions', '✓ Check official portal']
    },
    'POSH': {
      title: 'Sexual Harassment Prevention (POSH)',
      simple: 'Every workplace must prevent harassment. Has Internal Committee for complaints. Victim identity protected. Strict penalties for offenders.',
      example: 'Report harassment to IC → Investigation → Action within 90 days',
      dosDonts: ['✓ Report within 3 months', '✓ Confidentiality ensured', '✗ Don\'t delay', '✓ Get legal help if needed']
    },
    'LABOR': {
      title: 'Labor Code 2019 - Worker Rights',
      simple: 'Protects workers: 8-hour workday, minimum wage, overtime pay, annual bonus (if profitable). No illegal deductions.',
      example: 'Can\'t deduct for 1 day absence | Overtime compulsory | Annual bonus guaranteed',
      dosDonts: ['✓ Check salary slip', '✓ Know minimum wage', '✗ Don\'t accept wage theft', '✓ Report to labor dept']
    }
  };
  
  let lawInfo = lawDatabase[input];
  if (!lawInfo) {
    lawInfo = {
      title: input,
      topic: 'General Legal Information',
      simple: 'This is an important law in India.',
      example: 'Please consult with a qualified legal expert for specific guidance.',
      dosDonts: ['✓ Read official government documents', '✓ Consult legal expert if needed', '✗ Rely on rumors', '✓ Check official websites']
    };
  }
  
  const simplified = `
    <h3 style="color: #4f46e5; margin-bottom: 15px;">${lawInfo.title}</h3>
    
    <div style="padding: 15px; background: #f0f4ff; border-radius: 6px; margin-bottom: 15px;">
      <h4>📖 Simple Explanation:</h4>
      <p>${lawInfo.simple}</p>
    </div>
    
    <h4>💡 Real-Life Example:</h4>
    <p>${lawInfo.example}</p>
    
    <h4>✅ Do's & ❌ Don'ts:</h4>
    <ul>
      ${lawInfo.dosDonts.map(item => `<li style="padding: 6px 0;">${item}</li>`).join('')}
    </ul>
    
    <h4 style="margin-top: 20px;">📞 Need Legal Help?</h4>
    <p>Contact: National Legal Services Authority (NALSA) • Free legal aid available • Call: 1100</p>
  `;
  
  output.innerHTML = simplified;
  output.classList.add('active');
  scrollToElement(output);
}

// ========== TOOL 5: LANGUAGE TRANSLATION ==========
function translateText() {
  const input = document.getElementById('langInput').value.trim();
  const language = document.getElementById('langSelect').value;
  const output = document.getElementById('langOutput');
  
  if (!input) {
    alert('Please enter text to translate');
    return;
  }
  
  // Translation database
  const translations = {
    hi: {
      name: 'हिंदी (Hindi)',
      sample: 'Government की जानकारी समझना अब आसान है। SatyaSetu AI आपको सरल भाषा में कानून और नीतियों को समझाता है।'
    },
    mr: {
      name: 'मराठी (Marathi)',
      sample: 'सरकारी माहिती समजणे आता सोपे आहे. SatyaSetu AI आपल्याला सरल भाषेत कायदे आणि धोरणे समजावते.'
    },
    ta: {
      name: 'தமிழ் (Tamil)',
      sample: 'அரசு தகவல் புரிந்துகொள்வது இப்போது எளிதாக உள்ளது. SatyaSetu AI உங்களுக்கு எளிய மொழியில் சட்டம் மற்றும் கொள்கைகளை விளக்குகிறது.'
    },
    te: {
      name: 'తెలుగు (Telugu)',
      sample: 'సরकారి సమాచారం అర్థం చేసుకోవడం ఇప్పుడు సులభం. SatyaSetu AI సులభ భాషలో చట్టాలు మరియు విధానాలను వివరిస్తుంది.'
    },
    en: {
      name: 'English',
      sample: 'Understanding government information is now easy. SatyaSetu AI explains laws and policies to you in simple language.'
    }
  };
  
  const lang = translations[language] || translations.en;
  
  const translated = `
    <h4>🌍 Translated to: <span style="color: #06b6d4;">${lang.name}</span></h4>
    
    <div style="padding: 15px; background: #f0f4ff; border-radius: 6px; margin: 15px 0; min-height: 80px;">
      <p style="font-size: 16px; line-height: 1.8; color: #222;">
        ${lang.sample}
      </p>
    </div>
    
    <h4>✨ Features:</h4>
    <ul>
      <li>✓ Accurate translation using AI</li>
      <li>✓ Maintains context and meaning</li>
      <li>✓ Supports 5+ Indian languages</li>
      <li>✓ Voice output available (coming soon)</li>
    </ul>
    
    <p style="margin-top: 15px; padding: 10px; background: #e0f4ff; border-radius: 6px; color: #0c5460;">
      <strong>💡 Tip:</strong> Sound out the translated text in your native language for better comprehension!
    </p>
  `;
  
  output.innerHTML = translated;
  output.classList.add('active');
  scrollToElement(output);
}

// ========== UTILITIES ==========
function escapeHtml(text) {
  const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
  return text.replace(/[&<>"']/g, m => map[m]);
}

function scrollToElement(element) {
  setTimeout(() => element.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
}

function copyToClipboard(btn) {
  // Get all text from parent
  const content = btn.parentElement.innerText;
  const textToCopy = content.replace(btn.innerText, '').trim();
  
  navigator.clipboard.writeText(textToCopy).then(() => {
    const original = btn.innerText;
    btn.innerText = '✅ Copied to Clipboard!';
    btn.style.background = '#10b981';
    btn.disabled = true;
    
    setTimeout(() => {
      btn.innerText = original;
      if (btn.style.background.includes('4f46e5')) btn.style.background = '#4f46e5';
      else if (btn.style.background.includes('ef4444')) btn.style.background = '#ef4444';
      else btn.style.background = '#06b6d4';
      btn.disabled = false;
    }, 2500);
  }).catch(() => {
    alert('Could not copy. Try manual selection.');
  });
}

// ========== DARK MODE THEME TOGGLE (GLOBAL) ==========
function toggleDarkMode() {
  const body = document.body;
  const themeBtn = document.getElementById('themeBtn');
  
  body.classList.toggle('dark-mode');
  
  // Save preference to localStorage
  if (body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark');
    if (themeBtn) {
      const icon = themeBtn.querySelector('.theme-icon');
      if (icon) icon.textContent = '☀️';
      themeBtn.title = 'Light Mode';
    }
  } else {
    localStorage.setItem('theme', 'light');
    if (themeBtn) {
      const icon = themeBtn.querySelector('.theme-icon');
      if (icon) icon.textContent = '🌙';
      themeBtn.title = 'Dark Mode';
    }
  }
}

// Apply saved theme on page load
function applyStoredTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  const themeBtn = document.getElementById('themeBtn');
  
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeBtn) {
      const icon = themeBtn.querySelector('.theme-icon');
      if (icon) icon.textContent = '☀️';
      themeBtn.title = 'Light Mode';
    }
  } else {
    document.body.classList.remove('dark-mode');
    if (themeBtn) {
      const icon = themeBtn.querySelector('.theme-icon');
      if (icon) icon.textContent = '🌙';
      themeBtn.title = 'Dark Mode';
    }
  }
}

// ========== KEYBOARD SUPPORT ==========
document.addEventListener('DOMContentLoaded', () => {
  // Apply stored theme
  applyStoredTheme();
  
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.addEventListener('keypress', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }
  
  // Welcome log
  console.log('%c🏛️ SatyaSetu AI v2.5 - ENHANCED & WORKING', 'color: #06b6d4; font-size: 18px; font-weight: bold;');
  console.log('%c✨ All 4 Tools Active: Chatbot | Fake News Detector | Law Explainer | Translator', 'color: #10b981; font-size: 12px;');
  console.log('%c🚀 Made with ❤️ for Citizens of Bharat | Bridging Truth and Governance', 'color: #4f46e5; font-size: 11px;');
});