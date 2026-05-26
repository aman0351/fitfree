# FitFree 🌟 — Premium Health & Fitness Hub

FitFree is a 2026-style, single-page interactive health and fitness website. The interface is styled with an Apple-inspired glassmorphism theme, smooth animations, fluid dark/light transitions, and precise biological calculator engines.

All computations are processed entirely client-side, and user food logs persist dynamically in `localStorage` — meaning no login, signup, ads, or cookies are required. Your data remains 100% private.

---

## 🎨 Design Aesthetics & Tech Stack
* **Themes**: Silver, Black, and Deep Charcoal only.
* **UI styling**: Apple-inspired frosted glass (`backdrop-filter: blur(20px)`), glowing glass borders, and custom interactive selectors.
* **Backgrounds**: Interactive canvas rendering loops displaying floating silver particle fields in the background.
* **Typography**: Space Grotesk (headings) + Outfit (body text) for a modern layout.
* **Core Tech**: Pure, semantic HTML5, Vanilla CSS3, and modern client-side JavaScript. 

---

## 📐 Key Features

### 1. 🧮 Professional Health Calculators
All calculators update dynamically without reloading, revealing results in color-coded glass border cards:
* **BMI Calculator**: Weight-to-height ratio with custom medically aligned category tags (Underweight, Normal, Overweight, Obese).
* **BMR Calculator**: Computes basal resting metabolism using the Miffln-St Jeor equation (sex, age, weight, and height inputs).
* **TDEE Calculator**: Computes your daily calorie maintenance limit based on five metabolic activity factors.
* **Body Fat % Estimator**: Implements the U.S. Navy Circumference method (supporting dynamic neck, waist, height, and hip measurements).
* **Ideal Weight Range**: Outputs standard medical healthy weight targets alongside the Devine Ideal Weight index.
* **Macro Split Matrix**: Calculates targeted protein, carb, and fat goals in grams for Fat Loss, Maintenance, or Muscle Gain.

### 2. 🥗 Calorie & Meal Tracker
* **SVG Progress Ring**: An interactive, dynamic circle that updates its progress ratio according to calories consumed against your daily goal.
* **Daily Goal Editor**: Allows editing daily targets on the fly.
* **Meal Categorization**: Log food, calories, and optional macros under Breakfast, Lunch, Dinner, and Snacks.
* **Quick-Add Presets**: One-tap quick presets (Eggs, Oatmeal, Chicken, Rice, Protein) with automatic meal-category allocation.
* **Local Storage Persistence**: All data remains intact when refreshing pages.

---

## 🚀 How to Run Locally

You can launch and view this project on your local machine instantly using one of three simple methods. For complete detailed steps, check the [LAUNCH_INSTRUCTIONS.md](./LAUNCH_INSTRUCTIONS.md) file.

### Quick Command Line Setup (Node.js)
Since Node.js is installed, navigate to the project directory and run:
```bash
node server.js
```
Open your browser and navigate to:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 📂 Project Structure
```filepath
d:/antigravity/
├── index.html              # Core single-page layout
├── style.css               # Apple glassmorphism styling & keyframe animations
├── app.js                  # Math calculators & localstorage tracker engine
├── server.js               # Zero-dependency local Node server
├── LAUNCH_INSTRUCTIONS.md  # Step-by-step user manual
├── README.md               # GitHub repository profile page
└── .gitignore              # Ignores local temporary junk files
```

---

## 📜 License
FitFree is built as an open-source project. Free to use, adapt, and build upon. 

*"FitFree — Built for everyone. Priced for everyone — free."*
