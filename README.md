# 💖 Parthi & Yoga — Romantic Website

A beautiful, fully interactive romantic website built with **React** — a 6-year love story
between Parthi & Yoga, with rose-pink palette, animations, quiz, love letter, and countdown timers.

---

## 🎨 Color Palette

| Token       | Hex       | Usage                         |
|-------------|-----------|-------------------------------|
| Primary     | `#FF6B81` | Buttons, hearts, accents      |
| Secondary   | `#FFD6E0` | Borders, dividers, bands      |
| Background  | `#FFF5F7` | Main page background          |
| Accent      | `#C44569` | Headings, deep highlights     |
| Text        | `#2C2C2C` | All body & card text          |

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
cd parthi-yoga-love
npm install
```

### 2. Start development server

```bash
npm start
```

Opens at **http://localhost:3000**

### 3. Build for production

```bash
npm run build
```

Output goes to the `/build` folder — ready to deploy anywhere.

---

## 🌐 Deploy (Free Options)

### Netlify (Easiest)
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com) → "Add new site" → "Deploy manually"
3. Drag & drop the `/build` folder
4. Done — live URL in seconds! ✨

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
```
Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/parthi-yoga-love",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```
Then run:
```bash
npm run deploy
```

---

## 📁 Project Structure

```
parthi-yoga-love/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── index.js                # React entry point
│   ├── index.css               # Global styles, CSS variables, animations
│   ├── App.jsx                 # Main app — wires all sections together
│   ├── hooks/
│   │   └── useInView.js        # Scroll-triggered visibility + useMobile hook
│   ├── data/
│   │   └── content.js          # ALL text content (easy to personalise)
│   └── components/
│       ├── ScrollBar.jsx       # Top reading-progress bar
│       ├── Navbar.jsx          # Nav + mobile hamburger menu
│       ├── Hero.jsx            # Landing hero section
│       ├── Section.jsx         # Reusable fade-in section + Heading
│       ├── Typewriter.jsx      # Typewriter cycling text effect
│       ├── Timeline.jsx        # 6-year story timeline
│       ├── LoveStats.jsx       # Live 6-year stats (days, months, etc.)
│       ├── LoveCard.jsx        # Flip cards — reasons I love you
│       ├── Gallery.jsx         # Mood board / photo gallery with hover reveal
│       ├── Quiz.jsx            # Interactive love quiz with scoring
│       ├── Messages.jsx        # Heartfelt quote cards
│       ├── LoveLetter.jsx      # Sealed letter with confetti reveal
│       ├── Countdown.jsx       # Live countdown timers
│       ├── FinalNote.jsx       # Closing promise section
│       ├── Burst.jsx           # Click/tap particle burst effect
│       └── Confetti.jsx        # Confetti shower animation
├── package.json
└── README.md
```

---

## ✏️ Personalise

All content lives in **`src/data/content.js`** — edit it to update:

- 📅 **Timeline** events and dates
- 💖 **Love card** reasons and messages
- 📸 **Gallery** captions and notes (swap emojis for real `<img>` tags)
- ❓ **Quiz** questions and answers
- 💌 **Love letter** text (in `LoveLetter.jsx`)
- 📆 **Countdown dates** (anniversaries, birthdays, etc.)
- 💬 **Heart messages** quotes

### Adding Real Photos
In `src/data/content.js`, replace the emoji in PHOTOS with an `<img>` tag,
or update `Gallery.jsx` to use `<img src={...} />` instead of the emoji div.

---

## 🎵 Background Music

The site streams from SoundHelix (a royalty-free sample).
To use your own music, place an MP3 in `/public/` and update `App.jsx`:

```jsx
<source src="/your-song.mp3" type="audio/mpeg" />
```

---

## ✨ Features

- 💖 Fully responsive (mobile + desktop)
- 🌸 Floating petal particles in rose colors
- ✦ Desktop cursor heart trail
- 💥 Click/tap burst effects anywhere
- 📊 Scroll progress bar
- ⌨️ Typewriter cycling phrases
- 🗺️ Animated 6-year timeline
- 📈 Live stats (days, months calculated automatically)
- 🃏 Flip cards with hidden messages
- 🖼️ Gallery with hover-reveal captions
- ❓ Interactive love quiz with confetti
- 💌 Sealed love letter with confetti reveal
- ⏱️ Live countdown timers to special dates
- 🎵 Background music toggle
- 🍃 Smooth scroll navigation

---

*Made with every ounce of love · Parthi ♥ Yoga · 6 Years & Counting* 💖
