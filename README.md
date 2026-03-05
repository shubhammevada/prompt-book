# 📚 PromptBook – Your AI Prompt Library

> The ultimate AI prompt library for everyday people. Browse 44+ expert-crafted prompts for **ChatGPT, Gemini, Grok & Claude** — organized by category, built on the PARTS framework. Just **copy and paste**.

## 🌐 Live Site
Deployed on Vercel → *(add your Vercel URL here after deployment)*

## ✨ Features
- 📂 **12 Categories** — Work, Writing, Business, Education, Health, Finance, Travel, Creative, Social Media, Personal Growth, Tech & Food
- 🤖 **4 AI Models** — Filter prompts by ChatGPT, Gemini, Grok, Claude
- 📐 **PARTS Framework** — Every prompt is built using Purpose, Action, Result, Target, Style
- 🔍 **Live Search** — Instantly find prompts by keyword
- 📋 **One-Click Copy** — Click copy, paste into any AI. Done.
- 🌑 **Beautiful Dark UI** — Glassmorphism, animations, fully responsive

## 📁 Project Structure
```
prompt_book/
├── index.html    # Main page
├── style.css     # Dark glassmorphism design
├── prompts.js    # All prompt data (44+ prompts)
└── app.js        # Filter, search, copy & modal logic
```

## 🚀 Deploy on Vercel
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Select this repo → Deploy (no build settings needed — it's pure HTML/CSS/JS)

## 📐 Adding More Prompts
Open `prompts.js` and add a new object following this structure:
```js
{
  id: 45,
  cat: "work",           // category key
  title: "Your Title",
  model: ["chatgpt", "gemini"], // which AIs work best
  difficulty: "beginner", // beginner / intermediate / advanced
  parts: {
    P: "Purpose of this prompt",
    A: "Action the AI should take",
    R: "Result format expected",
    T: "Target audience",
    S: "Style/tone"
  },
  text: `Your full prompt text here...`
}
```

## 🛠️ Tech Stack
- Pure HTML, CSS, JavaScript — no dependencies, no build step
- Google Fonts (Inter + Space Grotesk)
- Fully static — deploys anywhere

---
Made with ❤️ · Free forever
