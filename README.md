# ContextAAC

An adaptive visual Augmentative and Alternative Communication (AAC) web application that uses multimodal visual AI to suggest situation-specific communication cards based on a user's immediate physical environment.

- **Live Demo:** [https://context-aac.vercel.app](https://context-aac.vercel.app/)
- **Demonstration Video:** [https://youtu.be/owN0pHwwp3o](https://youtu.be/owN0pHwwp3o)
- **Repository:** [https://github.com/kaurrasleen10/ContextAAC](https://github.com/kaurrasleen10/ContextAAC)

---

## Overview

### The Problem

Augmentative and Alternative Communication (AAC) systems empower non-verbal and speech-impaired individuals to express themselves. However, traditional AAC devices and apps often cost hundreds of dollars and rely on deep, static category trees. Navigating nested menus to locate context-specific vocabulary can be slow and fatiguing when moving between environments such as a classroom desk, school cafeteria, doctor's clinic, or playground.

### The Solution

ContextAAC observes the user's current surroundings (via camera or uploaded photo) and dynamically suggests relevant communication tiles while preserving full user agency.

> **"ContextAAC uses AI to suggest communication — never to decide what a person wants to say."**

Persistent core vocabulary stays pinned on screen independently of AI suggestions so essential words such as **Yes**, **No**, **Help**, and **Stop** remain immediately accessible at all times.

---

## How It Works

1. **Observe Context:** Capture surroundings using the live camera, native mobile camera shutter, photo upload, or select one of six built-in Quick Scenarios.
2. **Multimodal Analysis:** The image is sent to the `/api/analyze` serverless endpoint, which queries Google Gemini (`gemini-3.8-flash`) with a structured AAC prompt and a 20-second timeout.
3. **Structured Tile Generation:** The model returns 8 high-intent, first-person communication cards classified by the **Fitzgerald Key** AAC color system.
4. **User Agency & Speech Output:** Users tap any tile for instant speech or compose multi-card messages in the Sentence Builder, articulated aloud with the browser's native Web Speech API.

---

## Key Features

- **AI-Generated Contextual Cards:** Generates 8 scene-specific communication tiles with labels, full spoken phrases, emojis, and Fitzgerald Key color coding.
- **Persistent Core Vocabulary Bar:** Always-available core words (*Yes, No, Help, Stop, I Want, More, Please, Thank You, Restroom, Break*).
- **Native Text-to-Speech Engine:** Zero-latency speech synthesis via `window.speechSynthesis` with configurable voice selection, speech rate, pitch, haptic feedback, and optional Web Audio tap chimes.
- **Live Camera, Mobile Shutter & Photo Upload:** Supports rear/front camera live preview (`getUserMedia`), 1-tap mobile camera capture (`capture="environment"`), drag-and-drop image upload, and client-side image resizing before analysis.
- **Six Built-In Quick Scenarios:** Instant offline-ready environments (*School Cafeteria, Classroom Desk, Doctor & Clinic, Outdoor Playground, Fast Food & Dining, Home & Bedtime*) requiring no camera or API key.
- **Fitzgerald Key Category Filtering & Favorites:** Filter tiles by *Needs & Urgent*, *Actions / Requests*, *Feelings / Sensory*, *Social*, *Questions*, and *Favorites*.
- **Instant Speak & Sentence Builder Modes:** Toggle between 1-tap immediate articulation and multi-tile sentence composition with undo, clear, and copy-to-clipboard actions.
- **Custom Communication Tiles:** Create personalized cards with custom labels, phrases, emojis, and categories during a session.
- **Spoken Utterance History:** Timestamped drawer storing recent spoken phrases (persisted in `localStorage`) with 1-tap replay.
- **Switch Scanning & Keyboard Access:** Automated single-switch scanning (1.0s–5.0s interval) with Spacebar/Enter trigger, numeric hotkeys (`1`–`8`), and `Escape` modal dismissal.
- **Four Accessible Visual Themes:**
  - **Modern Dark (Default)**
  - **Standard Light**
  - **WCAG AAA High Contrast** (yellow on pure black)
  - **Autism Sensory Calming** (soft low-stimulation green palette)
- **Adjustable Touch Target Sizes:** Standard, Large, and Extra Large tile sizing for motor accessibility.
- **Emergency Communication (SOS):** Dedicated emergency dialog with urgent spoken phrases and synthesized attention siren.
- **Printable Offline AAC Board:** Formats the active board and core vocabulary into a print-ready communication sheet for therapy binders.
- **Cross-Device Phone Access:** Generates a scannable QR code and copyable URL to open the app on a phone or tablet.

---

## Technologies Used

- **Frontend:** React 19, JavaScript (ES Modules)
- **Build Tool & Dev Server:** Vite 8 (with custom local API middleware mirroring Vercel serverless routes)
- **Styling:** Tailwind CSS v4 + custom CSS theme tokens
- **AI Vision Backend:** Vercel Serverless Functions (`/api/analyze`, `/api/models`) calling the Google Gemini REST API (`gemini-3.8-flash`)
- **Speech & Audio:** Browser Web Speech API (`SpeechSynthesisUtterance`) & Web Audio API
- **UI Utilities:** `lucide-react`, `qrcode.react`, `canvas-confetti`, `clsx`, `tailwind-merge`
- **Linting:** Oxlint (`oxlint`)
- **Hosting & Deployment:** Vercel

---

## Architecture & Security

- **Server-Side API Key Only:** `GEMINI_API_KEY` is read strictly on the server inside [`api/analyze.js`](api/analyze.js) via `process.env.GEMINI_API_KEY`. Client-supplied API key overrides are disabled; API credentials are never bundled into frontend assets, exposed via `VITE_` variables, or stored in browser storage.
- **Origin-Restricted CORS:** Serverless routes (`/api/analyze` and `/api/models`) restrict browser cross-origin access to `https://context-aac.vercel.app` and `localhost` / `127.0.0.1` development origins (with `Vary: Origin`). CORS is used as a browser origin policy and is not treated as authentication.
- **Zero-Storage Image Processing:** Captured or uploaded photos are encoded in memory for scene analysis and are not stored in databases or persistent cloud storage.
- **Offline / Zero-Key Support:** Quick Scenarios, core words, custom tiles, speech synthesis, switch scanning, printable boards, and SOS alerts all work without an API key.

---

## Installation & Local Setup

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** 9+

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kaurrasleen10/ContextAAC.git
   cd ContextAAC
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional for live camera AI analysis):**
   Copy `.env.example` to `.env.local` and add your Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey):
   ```bash
   cp .env.example .env.local
   ```
   Then set `GEMINI_API_KEY` inside `.env.local`:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   > **Note:** Never commit `.env` or `.env.local` to version control. Both are excluded by `.gitignore`.

4. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Vite serves the frontend (typically at `http://localhost:5173`) and automatically mounts `/api/analyze` and `/api/models` through its local dev middleware plugin.

5. **Run linter and production build:**
   ```bash
   npm run lint
   npm run build
   ```

---

## Environment Variables

| Variable | Required | Scope | Description |
| --- | --- | --- | --- |
| `GEMINI_API_KEY` | Optional\* | Server-side only (`api/analyze.js`) | Google Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey). |

*\*Without `GEMINI_API_KEY`, all core AAC features, speech synthesis, switch scanning, and the six Quick Scenarios still function normally. Live camera/photo scene analysis requires `GEMINI_API_KEY` configured on the server.*

---

## Deployment (Vercel)

ContextAAC is configured for zero-config deployment on **Vercel** via [`vercel.json`](vercel.json):

1. Push the repository to GitHub.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the detected **Vite** framework settings (`npm run build`, output directory `dist`).
4. In **Project Settings -> Environment Variables**, add:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** Your Google Gemini API key
5. Deploy. Vercel will serve the Vite SPA and deploy `api/analyze.js` and `api/models.js` as serverless functions (30-second max duration configured in `vercel.json`).

---

## AI-Assisted Development Disclosure

In accordance with the 2026 Congressional App Challenge rules regarding the disclosure of generative AI tools:

- **Google Gemini & Antigravity IDE:** Used as an interactive AI coding assistant for structuring Vite/Vercel serverless routes, refining WCAG accessibility and contrast styles, implementing switch-scanning lifecycle logic, and iterative code development.
- **ChatGPT (OpenAI):** Used during initial project ideation for brainstorming Augmentative and Alternative Communication (AAC) workflow patterns and reviewing the demonstration script.
- **Creator Ownership:** All product requirements, user experience decisions, architecture curation, accessibility verification, testing, and deployment were directed and validated by the project creator.

---

## License

This project is licensed under the [MIT License](LICENSE).

---

## Submission Details

- **Creator:** Rasleen Kaur
- **Project:** ContextAAC (2026 Congressional App Challenge)
- **Live Demo:** [https://context-aac.vercel.app](https://context-aac.vercel.app/)
- **Demo Video:** [https://youtu.be/owN0pHwwp3o](https://youtu.be/owN0pHwwp3o)
