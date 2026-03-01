# Coffee Personality Quiz - Requirements

## Overview
A "What's Your Coffee Personality?" quiz for Basecamp Coffee's loyalty program. Users answer 5 lifestyle questions and receive a personality type + drink recommendation.

---

## Personality → Coffee Pairings (4 results)

| Personality | Coffee | Tagline |
|------------|--------|---------|
| Bold Adventurer | Double Espresso | "You live for intensity" |
| Sweet Enthusiast | Caramel Latte | "Life's too short for bitter" |
| Health Nut | Oat Milk Americano | "Wellness in every sip" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |

---

## Result Display
**Single recommendation** - show the top personality only.
e.g. "You're a Bold Adventurer! Your coffee: Double Espresso."

---

## Visual Style
**Warm & Cozy** (Style 4)
- Background: warm cream/beige (#f5efe6)
- Card: off-white (#fffdf9) with soft shadow
- Accent color: warm brown (#b07d4a)
- Typography: Lora (serif) for headings, Source Sans 3 for body
- Border radius: 20px cards, 12px options
- Warm, inviting, earthy feel

---

## Features
- **Icons:** Yes - emoji icons next to each answer option
- **Images:** Skip for now (can add later)
- **Progress bar:** Yes - show question progress

---

## Quiz Questions

**Q1: What does your ideal weekend morning look like?**
- 🏔️ Out the door early for a hike or adventure → Bold Adventurer
- 🍰 Brunch with friends, something indulgent → Sweet Enthusiast
- 🧘 Yoga, farmers market, feeling fresh → Health Nut
- ☁️ Quiet, minimal, just me and my thoughts → Zen Minimalist

**Q2: How do you take your holidays?**
- 🌋 Last-minute trip somewhere intense → Bold Adventurer
- 🏖️ All-inclusive, cocktails, zero stress → Sweet Enthusiast
- 🚴 Active trip - cycling, hiking, wellness retreat → Health Nut
- 🏯 Slow travel, one place, going deep → Zen Minimalist

**Q3: What's your relationship with your phone?**
- 📸 Always out capturing the moment → Bold Adventurer
- 💬 Constantly texting, love staying connected → Sweet Enthusiast
- 📵 App limits set, trying to be intentional → Health Nut
- 🔕 On silent, check it when I want to → Zen Minimalist

**Q4: Pick your ideal Friday night:**
- 🎤 Spontaneous plans, wherever the night takes us → Bold Adventurer
- 🍷 Dinner party, good food, good people → Sweet Enthusiast
- 🏃 Early night so I can crush tomorrow's workout → Health Nut
- 📖 Home, candle lit, deeply unbothered → Zen Minimalist

**Q5: What's your approach to trying new things?**
- 🚀 First in line, always → Bold Adventurer
- 🎁 Yes if it sounds fun and rewarding → Sweet Enthusiast
- 🔍 Research it thoroughly first → Health Nut
- 🌿 Only if it genuinely resonates with me → Zen Minimalist

---

## Logic
- Each answer maps to one of the 4 personalities
- Tally all answers at the end
- Show the personality with the highest count
- In a tie, show the first personality alphabetically

---

## Tech Stack
- Next.js (React framework)
- JavaScript
- No external dependencies beyond Next.js defaults
