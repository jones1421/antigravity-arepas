# Antigravity App - Master Implementation Plan: Arepas

## Project Overview
Build a mobile-first, bilingual (English/Spanish) React web application that functions as an interactive recipe guide for Arepas, culminating in a frictionless donation prompt for a Hispanic charity. The app must feel tactile, idiot-proof, and rewarding.

## 1. Tech Stack Requirements
* **Framework:** React (Vite or Next.js App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **UI Components:** shadcn/ui (or standard Tailwind primitives)
* **Icons:** Lucide React
* **Animations:** Framer Motion (crucial for the "feel good" transitions and success states)
* **Audio:** Native Web Speech API (for voice prompts)

## 2. Core State Management
Create a global state or top-level component state to track:
* `language`: 'en' | 'es' (Default: 'en')
* `currentStep`: integer (tracks progress through the recipe checklist)
* `masaRatio`: object `{ water: number, masa: number }` (for the Live Masa Monitor)
* `isCompleted`: boolean (triggers the final donation screen)

## 3. Recipe Content Dictionary (EN/ES)
Embed this data structure to populate the checklist and voice synthesis:

[
  {
    "step": 1,
    "en": "Pour 2 ½ cups of warm water into a bowl. Add 1 teaspoon of salt and stir.",
    "es": "Vierte 2 ½ tazas de agua tibia en un bol. Añade 1 cucharadita de sal y mezcla."
  },
  {
    "step": 2,
    "en": "The Sweet Spot: Gradually add 2 cups of precooked cornmeal (masa) while stirring to prevent lumps.",
    "es": "El Punto Exacto: Agrega gradualmente 2 tazas de harina de maíz precocida (masa) mientras revuelves para evitar grumos."
  },
  {
    "step": 3,
    "en": "Knead the dough for 2 to 3 minutes until smooth. Let it rest for 5 minutes.",
    "es": "Amasa la masa por 2 a 3 minutos hasta que esté suave. Déjala reposar por 5 minutos."
  },
  {
    "step": 4,
    "en": "Divide the dough into equal portions and shape them into smooth, thick discs.",
    "es": "Divide la masa en porciones iguales y dales forma de discos lisos y gruesos."
  },
  {
    "step": 5,
    "en": "Cook on a hot, greased pan for 5 to 7 minutes on each side until golden and crispy.",
    "es": "Cocina en un sartén caliente y engrasado por 5 a 7 minutos de cada lado hasta que estén doradas y crujientes."
  }
]

## 4. Step-by-Step Build Instructions

### Step 1: Base Layout & Header
* Create a mobile-first container (max-width `max-w-md`, centered on desktop).
* **Header:** Include a minimalist logo/title ("Antigravity Arepas") and a prominent Language Toggle switch (EN/ES).
* Global language state must instantly swap all UI text strings. 
### Step 2: The Hero & Charity Spotlight (Screen 1)
* **Hero Section:** A warm, appetizing full-width image or subtle looping video of an arepa.
* **Charity Spotlight Card:** A brief, emotionally resonant card below the hero. 
  * *EN:* "Cooking for a cause. 100% of donations go to the Del Carmen Foundation."
  * *ES:* "Cocinando por una causa. El 100% de las donaciones van a la Fundación Del Carmen."
* **CTA Button:** A large, pulsating "Start Cooking / Empezar a Cocinar" button that transitions to the interactive checklist.


### Step 3: The Interactive Checklist & Live Masa Monitor
* **Checklist Component:** An ordered list of steps (using the Content Dictionary) that prevents progression until the previous step is checked off. 
* **Live Masa Monitor (Crucial Feature on Step 2):** * Build an interactive visual gauge (using a progress bar or circular dial).
  * Provide "+" and "-" buttons for "Cups of Masa" and "Cups of Water".
  * The gauge should visually indicate the "Sweet Spot" (2.5 cups water to 2 cups masa).
  * When the sweet spot is hit, trigger a success animation (confetti or a green glow) and unlock the next checklist step.

### Step 4: Bilingual Voice Prompts
* Create a custom hook `useVoicePrompt(textEn, textEs)`.
* Integrate the native browser `window.speechSynthesis` API.
* Add a "speaker" icon next to each checklist item. 
* When tapped, it reads the current step out loud in the currently selected language using the appropriate language voice model (`en-US` or `es-ES`/`es-MX`).
### Step 5: The "Boom" Donation Trigger (Success Screen)
* Once Step 5 ("Cook until golden brown") is checked off, trigger a celebratory, full-screen overlay using Framer Motion.
* **Content:** Congratulate the user on their perfect arepas!
* **The Ask:** Present the donation button immediately while user satisfaction is high. 
  * Design the button to look secure and frictionless.
  * *EN string:* "Donate $5 to the Del Carmen Foundation"
  * *ES string:* "Donar $5 a la Fundación Del Carmen"
  * For this MVP, link the button to an external Stripe Payment Link or a direct charity donation page for the foundation.


## 5. Specific Developer Directives
* **Strictly Mobile-First:** The UI must look like a native app on mobile devices. Use large touch targets for messy hands.
* **Color Palette:** Warm, food-friendly tones (e.g., maize yellow, terracotta, warm whites) paired with trust-building colors for the donation button (e.g., secure green or Stripe blurple).
* **Frictionless UX:** Ensure animations are smooth and state transitions do not cause layout shift. The user should never feel lost or confused about what to do next.