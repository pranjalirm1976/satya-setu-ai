@echo off
REM SatyaSetu AI - Backend Deployment Script (Windows)
REM This script sets up OpenAI API and deploys Cloud Functions

cls
echo ==========================================
echo  SatyaSetu AI - Backend Deployment Helper
echo ==========================================
echo.

REM Check if firebase CLI is installed
firebase --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Firebase CLI not found. Install it first:
    echo    npm install -g firebase-tools
    pause
    exit /b 1
)

echo ✅ Firebase CLI found
echo.

REM Check if API key is set
echo 📝 Setting up OpenAI API...
echo Get your key from: https://platform.openai.com/account/api-keys
echo.
set /p API_KEY=Enter your OpenAI API key (sk-...): 

if "%API_KEY%"=="" (
    echo ❌ API key is required
    pause
    exit /b 1
)

echo.
echo ⏳ Configuring Firebase environment variables...
call firebase functions:config:set openai.api_key="%API_KEY%"

if %errorlevel% equ 0 (
    echo ✅ API key configured successfully
) else (
    echo ❌ Failed to configure API key
    pause
    exit /b 1
)

echo.
echo 📂 Verifying Cloud Functions directory...
if not exist "functions" (
    echo ❌ Functions directory not found
    pause
    exit /b 1
)
echo ✅ Functions directory found

echo.
echo 📦 Installing dependencies...
cd functions
call npm install

if %errorlevel% equ 0 (
    echo ✅ Dependencies installed
) else (
    echo ❌ Failed to install dependencies
    cd ..
    pause
    exit /b 1
)

cd ..

echo.
echo 🚀 Deploying Cloud Functions to Firebase...
call firebase deploy --only functions

if %errorlevel% equ 0 (
    echo.
    echo ==========================================
    echo  ✅ Deployment successful!
    echo ==========================================
    echo.
    echo 🎉 Your SatyaSetu AI backend is now live!
    echo.
    echo 📱 Test your features at:
    echo    https://satya-setu-ai.web.app
    echo.
    echo 💰 Monitor costs:
    echo    https://platform.openai.com/account/billing/overview
    echo.
    echo 📊 View logs:
    echo    firebase functions:log
    echo.
) else (
    echo ❌ Deployment failed
    echo Check logs with: firebase functions:log
)

pause
