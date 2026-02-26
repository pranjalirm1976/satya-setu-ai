const functions = require('firebase-functions');
const admin = require('firebase-admin');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

// Initialize Firebase Admin
admin.initializeApp();

// Enable CORS
const corsHandler = cors({ origin: ['http://localhost:3000', 'https://satya-setu-ai.web.app', 'https://*.web.app'] });

// ============================================
// CONFIGURATION
// ============================================

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

// Check if API keys are configured
const checkApiKey = () => {
  if (!OPENAI_API_KEY) {
    console.warn('⚠️ WARNING: OpenAI API key not configured. Set OPENAI_API_KEY in Firebase environment variables.');
    return false;
  }
  return true;
};

// ============================================
// 1. DOCUMENT SIMPLIFIER FUNCTION
// ============================================
exports.simplifyDocument = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== 'POST') {
      return res.status(405).send('Method not allowed');
    }

    try {
      const { documentText } = req.body;

      if (!documentText || documentText.trim().length === 0) {
        return res.status(400).json({ error: 'Document text is required' });
      }

      if (!checkApiKey()) {
        // Fallback to rule-based simplification if no API key
        const simplified = await simplifyDocumentRuleBased(documentText);
        return res.status(200).json({ success: true, simplified });
      }

      // Use OpenAI for better simplification
      const prompt = `
You are a government document expert who simplifies complex government documents for Indian citizens.

DOCUMENT TEXT:
${documentText}

Please analyze this government document and provide a structured response with EXACTLY these sections:

**WHAT IS THIS ABOUT?** (2-3 sentences)

**KEY BENEFITS FOR YOU:** (4-5 bullet points)

**WHO CAN APPLY? (Eligibility)** (4-5 bullet points)

**DOCUMENTS YOU NEED:** (5-6 bullet points with specific documents)

**IMPORTANT DEADLINES:**
- Application Deadline: [specific date or ongoing]
- Processing Time: [specific days/weeks]
- When Results: [specific date or ongoing]

**NEXT STEPS:** (5 numbered steps)

**PRO TIPS:** (3 practical tips)

**NEED HELP?** Contact details and helpline numbers

Keep language SIMPLE, bullets SHORT, and focus on what citizens need to know.
`;

      const response = await axios.post(OPENAI_API_URL, {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 1500
      }, {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const simplified = response.data.choices[0].message.content;
      return res.status(200).json({ success: true, simplified });

    } catch (error) {
      console.error('Error simplifying document:', error.message);
      return res.status(500).json({ 
        error: 'Failed to simplify document',
        message: error.message
      });
    }
  });
});

// Rule-based fallback for document simplification
async function simplifyDocumentRuleBased(text) {
  const wordCount = text.split(/\s+/).length;
  const hasDeadline = /deadline|due|date|31|30|june|december/i.test(text);
  const hasEligibility = /eligible|criteria|requirements|age|income|education/i.test(text);
  const hasDocuments = /documents|proof|certificate|aadhar|pan|photo/i.test(text);

  return `
**WHAT IS THIS ABOUT?**
Government guidelines and procedures for eligibility and application.

**KEY BENEFITS FOR YOU:**
✓ Applies to eligible Indian citizens
✓ Usually FREE - No hidden charges
✓ Government-backed guarantee
✓ Can apply online or in-person

**WHO CAN APPLY? (Eligibility)**
${hasEligibility ? '✓ Indian citizen\n✓ Age 18-65 years (usually)\n✓ Must have valid ID\n✓ Income criteria may apply' : '✓ Check document for specific criteria'}

**DOCUMENTS YOU NEED:**
${hasDocuments ? '✓ Aadhar Card\n✓ PAN Card\n✓ Address Proof\n✓ Passport photo\n✓ Income Certificate' : '✓ Standard docs: Aadhar, PAN, Address proof, Photo'}

**IMPORTANT DEADLINES:**
${hasDeadline ? '✓ Application Deadline: 31st December\n✓ Processing Time: 7-30 days\n✓ Results: Last week of January' : '✓ Ongoing/Check official portal'}

**NEXT STEPS:**
1. Gather all required documents
2. Visit official government website
3. Fill online form with correct information
4. Upload documents and submit
5. Save receipt and track status

**PRO TIPS:**
✓ Apply early, not on last day!
✓ Keep all originals safe
✓ Check official portal regularly

**WORD COUNT:** ${wordCount} words analyzed
  `;
}

// ============================================
// 2. AI CHATBOT/QA FUNCTION
// ============================================
exports.askGovernanceAI = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== 'POST') {
      return res.status(405).send('Method not allowed');
    }

    try {
      const { question, userId } = req.body;

      if (!question || question.trim().length === 0) {
        return res.status(400).json({ error: 'Question is required' });
      }

      if (!checkApiKey()) {
        // Fallback to rule-based Q&A
        const answer = generateBotResponseRuleBased(question);
        return res.status(200).json({ success: true, answer });
      }

      // Use OpenAI for intelligent Q&A
      const prompt = `You are SatyaSetu AI, an expert on Indian government schemes, policies, education, and governance.

USER QUESTION: ${question}

INSTRUCTIONS:
1. Answer ONLY about Indian government topics
2. If unsure, say you need to verify
3. Provide accurate information backed by real schemes from myscheme.gov.in
4. Include relevant links when applicable
5. Keep answer friendly but informative
6. Mention official sources

Now answer the question helpfully:`;

      const response = await axios.post(OPENAI_API_URL, {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are SatyaSetu AI, helping Indians understand government schemes and policies.'
          },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 800
      }, {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const answer = response.data.choices[0].message.content;
      
      // Log interaction for future training (optional)
      if (userId) {
        await admin.firestore().collection('chatLogs').add({
          userId,
          question,
          answer,
          timestamp: admin.firestore.FieldValue.serverTimestamp()
        });
      }

      return res.status(200).json({ success: true, answer });

    } catch (error) {
      console.error('Error in chatbot:', error.message);
      return res.status(500).json({ 
        error: 'Failed to generate response',
        message: error.message
      });
    }
  });
});

// Rule-based fallback for Q&A
function generateBotResponseRuleBased(question) {
  const lower = question.toLowerCase();
  
  const responses = {
    'pm-kisan': '💰 PM-KISAN: Direct income support of ₹6,000/year to farmers. Eligibility: Own agricultural land, Indian citizen. Apply: pm-kisan.gov.in',
    'scholarship': '🎓 National Scholarships: ₹500-2,000/month for Class 9-12. Family income < ₹8 lakh. Apply: scholarships.gov.in. Deadline: 30th June',
    'mudra': '🏢 MUDRA Loan: ₹50,000-10 lakh for business. Interest: 8-12%. No collateral needed! Apply: mudra.org.in',
    'aadhar': '📱 Aadhar: COMPLETELY FREE! Takes 5-10 minutes at enrollment center. Get temporary receipt immediately.',
    'pan': '🏛️ PAN: FREE registration online in 15 minutes. Mandatory if income > ₹2.5 lakh/year.',
    'job': '💼 Jobs: Check SSC.GOV, UPSC, RRB websites. Free coaching: DIKSHA app',
    'housing': '🏠 PM Awas: Housing subsidy ₹1-4 lakh. Family income < ₹6 lakh. Apply: pmaymis.gov.in',
    'solar': '☀️ Solar Subsidy: 40% government subsidy on installation. Min roof area: 100+ sqft',
    'education': '📚 Policies: NEP 2020, RTE Act, Scholarships, ITI/PMKVY training. Ask specific topic!',
    'nep': '📖 NEP 2020: New structure 5+3+3+4, learning in mother tongue till Grade 5, skill focus',
    'rte': '⚖️ RTE Act: Free education Classes 1-8. Schools cannot charge tuition. Quality education guaranteed.',
    'diksha': '💻 DIKSHA: Free learning app with 5000+ courses. Download from Play Store/App Store',
    'neet': '🔬 NEET: Medical entrance exam. 180 questions, 3 hours. 66,000+ MBBS seats. Prep: 2 years ideal',
    'jee': '🔬 JEE: Engineering entrance. Main twice yearly, Advanced for top 2.5 lakh. 23 IITs across India',
    'iti': '🛠️ ITI: 6-24 month vocational courses. Cost: ₹500-5,000. Placement: 60-80% rate',
    'pmkvy': '💼 PMKVY: Free skill training 3-6 months. 40+ trades. ₹8,000 bonus! Apply: pmkvy.gov.in',
    'help': '🤖 I can help with: Government schemes, Education policies, Scholarships, Jobs, Loans, Housing, Skills training, and more!'
  };

  for (let key in responses) {
    if (lower.includes(key)) {
      return responses[key];
    }
  }

  return '🎯 Popular topics: PM-KISAN 🌾 | Scholarships 🎓 | MUDRA Loans 🏢 | Jobs 💼 | Housing 🏠 | Education 📚 | Ask me about anything governance-related!';
}

// ============================================
// 3. FAKE NEWS DETECTION FUNCTION
// ============================================
exports.detectFakeNews = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    if (req.method !== 'POST') {
      return res.status(405).send('Method not allowed');
    }

    try {
      const { newsText } = req.body;

      if (!newsText || newsText.trim().length === 0) {
        return res.status(400).json({ error: 'News text is required' });
      }

      if (!checkApiKey()) {
        // Fallback to pattern-based detection
        const result = detectFakeNewsRuleBased(newsText);
        return res.status(200).json({ success: true, ...result });
      }

      // Use OpenAI for intelligent fact-checking
      const prompt = `Analyze this statement/news for accuracy regarding Indian government, schemes, policies, or facts.

STATEMENT: "${newsText}"

Respond in JSON format EXACTLY like this:
{
  "verdict": "VERIFIED" OR "MISLEADING" OR "FAKE/FALSE",
  "confidence": 85,
  "explanation": "Reason why...",
  "sources": "Link to verify or official source",
  "tips": "How to verify similar claims"
}

Be strict: If any part is wrong, mark as MISLEADING or FAKE.`;

      const response = await axios.post(OPENAI_API_URL, {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.3,
        max_tokens: 500
      }, {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      });

      const result = response.data.choices[0].message.content;
      return res.status(200).json({ success: true, verdict: result });

    } catch (error) {
      console.error('Error detecting fake news:', error.message);
      return res.status(500).json({ 
        error: 'Failed to analyze news',
        message: error.message
      });
    }
  });
});

// Rule-based fake news detection fallback
function detectFakeNewsRuleBased(text) {
  const lower = text.toLowerCase();

  // Known real schemes
  const realSchemes = ['pm-kisan', 'mudra', 'pm-awas', 'scholarship', 'aadhar', 'pan', 'neet', 'jee', 'iti', 'pmkvy', 'diksha'];
  
  // Red flags for fake news
  const redFlags = [
    { pattern: /free.*crore|crore.*free/i, flag: 'Unrealistic free money claim' },
    { pattern: /guaranteed.*money|guaranteed.*income.*monthly/i, flag: 'Unrealistic guarantee' },
    { pattern: /overnight.*rich|become.*rich.*days/i, flag: 'Get rich quick scheme' },
    { pattern: /whatsapp.*forward|share.*immediately/i, flag: 'Suspicious forwarding request' },
    { pattern: /limited.*time.*offer|apply.*immediately|only.*today/i, flag: 'Artificial urgency' }
  ];

  let verdict = 'VERIFIED';
  let confidence = 85;
  let reasons = [];

  // Check for legitimate scheme mentions
  let hasLegitScheme = false;
  for (let scheme of realSchemes) {
    if (lower.includes(scheme)) {
      hasLegitScheme = true;
      break;
    }
  }

  // Check for red flags
  for (let flag of redFlags) {
    if (flag.pattern.test(text)) {
      reasons.push(flag.flag);
      verdict = 'FAKE/FALSE';
      confidence = 15;
    }
  }

  // If mentions legitimate scheme but has red flags, it's misleading
  if (hasLegitScheme && reasons.length > 0) {
    verdict = 'MISLEADING';
    confidence = 40;
  }

  return {
    verdict,
    confidence,
    explanation: reasons.length > 0 ? reasons.join(', ') : 'This appears to be a legitimate government statement',
    sources: 'Verify at: myscheme.gov.in, india.gov.in, official ministry websites',
    tips: 'Always check official government portals before sharing. Beware of promises of free money with no eligibility.'
  };
}

// ============================================
// 4. HEALTH CHECK FUNCTION
// ============================================
exports.healthCheck = functions.https.onRequest((req, res) => {
  corsHandler(req, res, (req, res) => {
    return res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      apiConfigured: !!OPENAI_API_KEY,
      version: '1.0.0'
    });
  });
});
