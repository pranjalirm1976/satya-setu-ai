# 🏛️ SatyaSetu AI - Bridging Truth and Governance with AI

A multilingual AI-powered governance platform that simplifies government information, detects misinformation, and delivers verified insights for every citizen of Bharat 🇮🇳

## ✨ Features

- **🤖 AI Chatbot** - Ask questions about governance, policies, and laws in your language
- **📄 Document Simplifier** - Convert complex government documents into easy-to-understand language
- **🚨 Fake News Detector** - Identify misinformation about government announcements
- **🌍 Multilingual Support** - Available in Hindi, English, and other Indian languages

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Firebase Cloud Functions (Node.js)
- **Authentication**: Google OAuth 2.0
- **Database**: Firebase Firestore
- **Hosting**: Firebase Hosting
- **AI**: OpenAI GPT-3.5 Turbo

## 📁 Project Structure

```
AI_Bureaucracy_Website/
├── index.html          # Main app entry point
├── style.css           # All styling and animations
├── script.js           # App logic and functionality
├── firebase.json       # Firebase configuration
├── functions/
│   ├── index.js        # Cloud Functions (backend AI)
│   └── package.json    # Node dependencies
└── .gitignore          # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- Firebase CLI: `npm install -g firebase-tools`
- Google Cloud Project with OAuth credentials

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/pranjalirm1976/satya-setu-ai.git
   cd satya-setu-ai
   ```

2. **Install dependencies**
   ```bash
   cd functions
   npm install
   cd ..
   ```

3. **Configure Firebase**
   ```bash
   firebase login
   firebase use satya-setu-ai
   ```

4. **Set Environment Variables** (for Cloud Functions)
   ```bash
   firebase functions:config:set openai.api_key="sk-YOUR_OPENAI_API_KEY"
   ```

5. **Deploy**
   ```bash
   firebase deploy
   ```

6. **Access the app**
   - Live: https://satya-setu-ai.web.app
   - Local: Open `index.html` in your browser

## 🌟 Features Explained

### AI Chatbot
Ask questions about Indian governance, policies, and laws. The AI provides detailed answers with sources.

### Document Simplifier
Paste complex government documents and get simplified explanations in plain language.

### Fake News Detector
Check news articles or claims about government announcements and get a verdict on accuracy.

### Multilingual Support
Communicate in your preferred language - Hindi, English, or other Indian languages.

## 🔐 Authentication

Sign in with your Google account to:
- Save preferences
- Track your activity
- Access personalized features

## 📊 How It Works

1. **Frontend** (HTML/CSS/JS) - User interface hosted on Firebase Hosting
2. **Backend** (Cloud Functions) - Processes requests and calls OpenAI API
3. **Database** (Firestore) - Stores user interactions and logs
4. **Authentication** - Google OAuth 2.0 for secure login

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for the citizens of Bharat 🇮🇳

## 🙏 Acknowledgments

- OpenAI for GPT-3.5 Turbo API
- Google Cloud for Firebase services
- Community feedback and contributions

## 📞 Support

Have questions? Create an issue or reach out to the maintainers.

---

**Making government information understandable, verified, and accessible for every citizen** ✨
