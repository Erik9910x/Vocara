You are a senior full-stack engineer and product designer. Build a modern web application for learning English vocabulary using flashcards, inspired by Quizizz, but with a strong focus on smart flashcard generation and review.

Product Goals:

* Users can manually input English words, phrases, or paste full paragraphs.
* The system uses an AI API key to analyze the input and extract important vocabulary based on CEFR levels: A1, A2, B1, B2, C1, C2.
* Automatically generate flashcards with:

  * English word
  * Vietnamese meaning OR English definition
  * IPA pronunciation
  * Example sentence
  * CEFR level
  * Tags/topics

Flashcard Modes:

1. English → Vietnamese
2. English → English definition
3. English → Vietnamese definition
4. Mixed mode (word + meaning/definition + pronunciation on one card)

Core Features:

* AI-powered vocabulary extraction from text
* Manual word input with AI auto-completion (definition, IPA, example)
* Editable flashcards before saving
* Multiple study modes:

  * Multiple choice quiz
  * Fill-in-the-blank
  * Meaning recall
  * Pronunciation recall
  * Match word with definition
* Spaced repetition system for smart review
* Progress tracking:

  * Accuracy rate
  * Review history
  * Weak words
* Dashboard with learning statistics
* Search, filter, sort flashcards by level, tag, date

Data & Storage:

* Save all user data (flashcards, progress, stats)
* Export/Import JSON
* Backup & restore functionality

Technical Requirements:

* Use a modern stack:

  * Frontend: Next.js + TypeScript + Tailwind CSS
* Clean, scalable architecture with separated modules:

  * AI analysis
  * Flashcard generation
  * Quiz engine
  * User progress
  * Storage & backup
* Use environment variables for API keys (NO hardcoding)
* Provide mock data / fallback if no API key is available

User Flow:

1. User opens the app
2. Inputs or pastes English content
3. AI analyzes and suggests vocabulary by CEFR level
4. User selects flashcard mode
5. System generates flashcards
6. User studies flashcards
7. User practices with quizzes
8. Progress is automatically saved
9. User can export or backup data

Extra Features:

* Clipboard import
* Auto keyword extraction
* CEFR filtering
* Flashcard customization (front/back layout)
* Auto quiz generation from learned cards
* Review difficult words more frequently
* Dark mode
* Fully responsive UI
* Loading indicators for AI processing

Output Requirements:

* Generate a complete working project
* Show folder structure
* Provide full code for main pages and components
* Build reusable components
* If too long, prioritize a working MVP with scalable architecture
* Include setup instructions and required environment variables
* Add notes for production optimization

Development Steps:

1. Analyze requirements and propose architecture
2. Create project skeleton
3. Build core UI
4. Implement AI flashcard generation
5. Add storage and quiz system
6. Implement export/import and backup

Focus:

* Clean, modern UI
* Fast performance
* Minimal friction UX
* Flashcards are the core feature, everything else supports it



BUT 
MAKE THE LANDING PAGE FIRST 
BASE ON THIS PROMPT

Create a full-screen dark hero section with a cinematic, premium aesthetic.Background Video:
https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4
Implement as: <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover z-0"><source src="https://res.cloudinary.com/dfonotyfb/video/upload/v1775585556/dds3_1_rqhg7x.mp4" type="video/mp4" /> </video>

Re customize again delete or remove any component u dont need
Change word to and title to related our Web

Title : Vocara


MAIN PAge and others use this design.md

npx getdesign@latest add expo

Use dark theme