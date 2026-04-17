<div align="center">
  <img src="public/globe.svg" width="80" alt="Vocara Logo">
  
  # Vocara
  
  **A premium, minimalistic vocabulary learning platform driven by AI.**
  
  ![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)
  ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
  ![Supabase](https://img.shields.io/badge/Supabase-Cloud-3ECF8E?style=for-the-badge&logo=supabase)

  <p align="center">
    Built with the elegant, whisper-soft Expo dark design system.
  </p>
</div>

---

## ✨ Features

Vocara reimagines how you build your vocabulary by combining modern design with proven cognitive science.

- 🧠 **AI-Powered Extraction**: Paste any text, and Vocara's integrated Groq AI automatically extracts the most valuable English vocabulary, providing accurate IPA, Vietnamese translations, and strict CEFR (A1-C2) level classifications.
- 🔄 **Spaced Repetition (SM-2)**: Vocara utilizes a modified SuperMemo-2 algorithm to ensure you review cards exactly when you're about to forget them, optimizing long-term retention.
- 🎨 **Expo Dark Aesthetic**: A stunning, distraction-free environment. Monochromatic surfaces, pill-shaped geometry, and gallery-like spacing create a truly premium studying experience.
- ☁️ **Cloud Sync**: Seamlessly back up and restore your flashcards and progress across devices using secure, short-code cloud synchronization powered by Supabase.
- 📊 **Progress Tracking**: Visualize your learning journey with daily streaks, review statistics, and CEFR-level mastery metrics.

<br />

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/Erik9910x/Vocara.git
cd Vocara
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
Create a `.env.local` file based on `.env.example`:
```bash
# Add your Groq API keys here (comma-separated for round-robin rotation)
GROQ_API_KEYS=gsk_your_key_1,gsk_your_key_2

# Add your Supabase project URL and anon key for cloud backups
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SECRET_KEY=...
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

<br />

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4.0 (Vanilla CSS architecture)
- **Database/Cloud**: Supabase & LocalStorage
- **AI Engine**: Groq (Llama-3.3-70b-versatile) & Free Dictionary API

<br />

## 📜 License

© 2026 SkidX Limited Corp. All rights reserved.
