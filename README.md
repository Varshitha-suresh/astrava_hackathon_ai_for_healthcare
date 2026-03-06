MindWell – AI Mental Health Support Chatbot

MindWell is an AI-powered mental health support application that detects signs of stress, anxiety, and depression from text conversations and provides empathetic responses along with helpful resources.

Features

AI conversational chatbot for emotional support

Sentiment analysis to detect mood from text

Crisis detection for high-risk mental health indicators

Mood progression tracking for users

Role-based dashboards (User & Admin)

Secure login using Firebase Authentication

Tech Stack

Frontend: React + TypeScript + Vite

AI/NLP: Google Gemini API for conversational responses

Backend & Database: Firebase (Firestore)

Authentication: Firebase Google Sign-In

How It Works

User logs in using Google authentication

User chats with the AI assistant

NLP analyzes sentiment and emotional state

AI generates supportive responses

Mood data is stored and visualized in a dashboard

Setup

Clone the repository:

git clone https://github.com/yourusername/mindwell.git

Install dependencies:

npm install

Run the project:

npm run dev
Note

This application is designed to support mental well-being and is not a substitute for professional mental health care.

<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1Q83jlIIiYMP9DcMZTSv8-7U3VdGp4ayI

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
