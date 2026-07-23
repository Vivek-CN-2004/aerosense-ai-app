# AeroSense AI 🌍💨

AeroSense AI is an intelligent **Air Quality Advisor** built to help users monitor environmental health, understand air pollution trends, and receive personalized, AI-driven health recommendations.

## 🚀 Features

- **Real-Time AQI Dashboard**: Monitor current Air Quality Index for various cities.
- **AI Health Recommendations**: Powered by Google's Generative AI (Gemini) via Firebase Genkit, it provides customized health advisories based on current pollution levels.
- **City Comparisons**: Side-by-side air quality comparisons across multiple locations.
- **Historical Trends & Offline AQI Estimator**: Track air pollution history and estimate local AQI even without direct sensor data.
- **Educational Hub**: Learn about pollutants (PM2.5, NO2, O3) and their health impacts.

## 🛠 Tech Stack

- **Frontend**: Next.js 15 (React), Tailwind CSS, shadcn/ui components
- **AI Framework**: Firebase Genkit
- **LLM**: Google Gemini 2.5 Flash (`@genkit-ai/google-genai`)
- **Language**: TypeScript

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/Vivek-CN-2004/aerosense-ai-app.git
cd aerosense-ai-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Environment Variables
Create a `.env.local` file in the root directory by copying the example:
```bash
cp .env.example .env.local
```
Inside `.env.local`, add your Google Gemini API Key:
```env
GEMINI_API_KEY=your_actual_api_key_here
```
*(You can get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/))*

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to see the application!

## 🔐 Security Note
All sensitive API keys are loaded through environment variables and are excluded from version control. Never commit your `.env.local` file.