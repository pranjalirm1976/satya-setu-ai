#!/bin/bash
# SatyaSetu AI - Backend Deployment Script
# This script sets up OpenAI API and deploys Cloud Functions

echo "🚀 SatyaSetu AI - Backend Deployment Helper"
echo "==========================================="
echo ""

# Check if firebase CLI is installed
if ! command -v firebase &> /dev/null; then
    echo "❌ Firebase CLI not found. Install it first:"
    echo "   npm install -g firebase-tools"
    exit 1
fi

echo "✅ Firebase CLI found"
echo ""

# Check if API key is set
echo "📝 Setting up OpenAI API..."
echo "Get your key from: https://platform.openai.com/account/api-keys"
echo ""
read -p "Enter your OpenAI API key (sk-...): " API_KEY

if [ -z "$API_KEY" ]; then
    echo "❌ API key is required"
    exit 1
fi

echo ""
echo "⏳ Configuring Firebase environment variables..."
firebase functions:config:set openai.api_key="$API_KEY"

if [ $? -eq 0 ]; then
    echo "✅ API key configured successfully"
else
    echo "❌ Failed to configure API key"
    exit 1
fi

echo ""
echo "📂 Verifying Cloud Functions directory..."
if [ ! -d "functions" ]; then
    echo "❌ Functions directory not found"
    exit 1
fi
echo "✅ Functions directory found"

echo ""
echo "📦 Installing dependencies..."
cd functions && npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

cd ..

echo ""
echo "🚀 Deploying Cloud Functions to Firebase..."
firebase deploy --only functions

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Deployment successful!"
    echo ""
    echo "🎉 Your SatyaSetu AI backend is now live!"
    echo ""
    echo "📱 Test your features at: https://satya-setu-ai.web.app"
    echo ""
    echo "💰 Monitor costs: https://platform.openai.com/account/billing/overview"
    echo "📊 View logs: firebase functions:log"
else
    echo "❌ Deployment failed"
    echo "Check logs: firebase functions:log"
    exit 1
fi
