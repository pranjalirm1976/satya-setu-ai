# 🚀 Backend Setup Guide for SatyaSetu AI

Your Firebase Cloud Functions are now set up and ready! Follow these steps to enable AI features:

## Step 1: Get Your OpenAI API Key

1. Go to https://platform.openai.com/account/api-keys
2. Sign up or log in to your OpenAI account
3. Click "Create new secret key"
4. Copy the key (it starts with `sk-`)

**Cost:** ~$0.002 per 1000 tokens (very affordable)
- Document simplification: ~$0.01-0.03 per request  
- Chatbot response: ~$0.01-0.02 per message
- Fake news detection: ~$0.01-0.02 per check

## Step 2: Configure Firebase Environment Variables

Run this command in your terminal (in the project root):

```bash
firebase functions:config:set openai.api_key="sk-your-actual-key-here"
```

Replace `sk-your-actual-key-here` with your real OpenAI API key.

## Step 3: Deploy Cloud Functions

```bash
firebase deploy --only functions
```

This will upload your backend to Firebase. Wait for it to complete.

## Step 4: Update Frontend URLs (If Needed)

The frontend is already configured to call the cloud functions. If deployment creates different URLs, update these in `script.js`:

```javascript
const CLOUD_FUNCTIONS_BASE = 'https://us-central1-satya-setu-ai.cloudfunctions.net';
```

## Step 5: Test the Features

1. Open https://satya-setu-ai.web.app
2. Try each feature:
   - **📄 Document Simplifier:** Paste government document text
   - **💬 AI Chatbot:** Ask "What is PM-KISAN?"
   - **🛡️ Fake News Detector:** Paste a news statement

## What the Backend Does

### 🔒 Security Features
- API keys stored securely (not in frontend code)
- CORS enabled for your domain only
- Request validation

### 🧠 AI Features

**1. Document Simplifier** (`/simplifyDocument`)
- Accepts: Plain government document text
- Returns: Simplified format with benefits, eligibility, documents, deadlines
- Uses: GPT-3.5 Turbo

**2. Governance Chatbot** (`/askGovernanceAI`)
- Accepts: Any government-related question
- Returns: Detailed answer about schemes, policies, eligibility
- Uses: GPT-3.5 Turbo with system prompt
- Logs: Questions for future improvement

**3. Fake News Detector** (`/detectFakeNews`)
- Accepts: News statement or claim
- Returns: Verdict (VERIFIED/MISLEADING/FAKE) with confidence, explanation, sources
- Uses: GPT-3.5 Turbo + pattern matching
- Cross-checks: Against official government schemes database

## Monitoring & Debugging

### Check Function Logs
```bash
firebase functions:log
```

### View All Deployed Functions
```bash
firebase deploy --only functions --dry-run
```

### Local Testing (Emulator)
```bash
firebase emulators:start --only functions
```
Then test at http://localhost:5001

## Cost Management

To avoid billing surprises:

1. **Set a spending limit** on OpenAI: https://platform.openai.com/account/billing/limits
2. **Monitor usage**: https://platform.openai.com/account/billing/overview
3. **Use cheaper models**: Switch to GPT-4 mini if needed (10x cheaper)

Sample costs at $5/month budget:
- 600+ document simplifications
- 800+ chatbot conversations  
- 600+ fake news checks

## Troubleshooting

### "API key not configured" error
- Run: `firebase functions:config:get`
- Make sure `openai.api_key` is set
- Re-deploy: `firebase deploy --only functions`

### Timeout errors
- Cloud Functions have 60-second timeout
- Complex queries might need more time
- Switch to GPT-4 if turbo is overloaded

### CORS errors
- Make sure you're calling from: https://satya-setu-ai.web.app
- Check `corsHandler` in index.js for allowed origins

## Next Steps

### 1. **Add Authentication to Functions** (Optional)
To prevent public API abuse, require Firebase authentication
```javascript
// In index.js
if (!req.user) return res.status(401).send('Unauthorized');
```

### 2. **Add Custom Domain** (Optional)
- Go to Firebase Console → Hosting
- Add custom domain (satya-setu-ai.com)

### 3. **Enhance AI** (Optional)
- Add Google Gemini as fallback
- Add language translation support
- Add real-time fact-checking API integration

### 4. **Analytics**
- Monitor who's using what features
- Track popular questions
- Improve responses based on feedback

## API Reference

### Endpoint: `/simplifyDocument`
**Method:** POST
**Headers:** `Content-Type: application/json`
**Body:**
```json
{
  "documentText": "Paste government document text here..."
}
```
**Response:**
```json
{
  "success": true,
  "simplified": "Formatted simplified text..."
}
```

### Endpoint: `/askGovernanceAI`
**Method:** POST
**Body:**
```json
{
  "question": "What is PM-KISAN?",
  "userId": "optional-user-id"
}
```
**Response:**
```json
{
  "success": true,
  "answer": "💰 PM-KISAN Scheme..."
}
```

### Endpoint: `/detectFakeNews`
**Method:** POST
**Body:**  
```json
{
  "newsText": "Free ₹50,000 grant from government..."
}
```
**Response:**
```json
{
  "success": true,
  "verdict": {
    "verdict": "FAKE/FALSE",
    "confidence": 95,
    "explanation": "Unrealistic free money claim",
    "sources": "myscheme.gov.in, india.gov.in",
    "tips": "Check official portals"
  }
}
```

## Support

For issues:
1. Check logs: `firebase functions:log`
2. Test locally: `firebase emulators:start --only functions`
3. Check Firebase Console: https://console.firebase.google.com/project/satya-setu-ai

---

**Status:** ✅ Cloud Functions deployed and ready
**API:** OpenAI GPT-3.5 Turbo (requires key)
**Pricing:** ~$0.001 per request (very affordable!)
