# Exam Prep Portal

A modern, single-page **React** application featuring a Glassmorphism UI that allows BCS students to take subject-wise quizzes, validate credentials securely, and track their performance using local storage.

Built with **React 18 + Vite**.

## Tech Stack

- ⚛️ React 18 (Vite)
- 💅 Vanilla CSS (Glassmorphism design)
- 🗄️ localStorage for quiz history

## Project Structure

```
quiz-app/
├── index.html
├── vite.config.js
├── package.json
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   └── quizData.js        # Quiz questions (DBMS, OS, CN, DSA, AI)
│   └── components/
│       ├── Background.jsx     # Animated blob background
│       ├── AuthScreen.jsx     # Login / Register form
│       ├── Dashboard.jsx      # Subject cards + performance history
│       ├── QuizScreen.jsx     # Quiz questions & answer flow
│       └── ResultScreen.jsx   # Score & answer review
```

## Getting Started

### Install dependencies
```bash
npm install
```

### Start dev server
```bash
npm run dev
```

Then open **http://localhost:5173** in your browser.

## How to Use

1. **Login** — Enter a valid email and a strong password (8+ chars, 1 uppercase, 1 lowercase, 1 number).
2. **Pick a Subject** — Choose from DBMS, OS, Network, DSA, or AI.
3. **Take the Quiz** — Answer 5 questions. Correct answers glow green, wrong ones red. Auto-advances after each answer.
4. **View Results** — See your score, pass/fail status, and a full answer review.
5. **Track History** — Past attempts are saved to localStorage and shown on the Dashboard.
