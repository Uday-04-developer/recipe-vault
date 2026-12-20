# Recipe Vault

Recipe Vault is a personal cookbook built with React. You can save recipes with photos, ingredients, and instructions, browse them by category, edit or delete them, and mark favorites. Recipes and favorites are stored in the browser's local storage.

## Screenshots

<!-- Add screenshots here -->

| Home | Recipes | Recipe detail |
| --- | --- | --- |
| _Screenshot placeholder_ | _Screenshot placeholder_ | _Screenshot placeholder_ |

## Features

- Browse saved recipes and filter them by category with `/recipes?category=breakfast`
- Create recipes with a gallery image, upload, camera photo, or image URL
- Form validation for the title, description, category, photo, and ingredients
- View, update, and delete a recipe
- Save favorite recipes and remove them later
- Responsive layout, keyboard focus styles, and page titles and descriptions
- Recipe structured data (JSON-LD) on the recipe detail page
- Pointer animations are skipped on touch devices and when reduced motion is preferred

## Tech stack

- React 19
- Vite
- Tailwind CSS v4
- React Router
- React Hook Form
- Motion
- Lucide React
- React Toastify

## How to run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Other commands:

```bash
npm run lint
npm run build
npm run preview
```

Before deploying, replace `https://recipe-vault.vercel.app` in `public/robots.txt` and `public/sitemap.xml` with the site's real address. Recipes live in local storage, so individual recipe pages are not listed in the sitemap.



# 🍽️ Recipe Vault

A premium, aesthetic Single Page Application (SPA) designed as a digital culinary archive. Built with a focus on fluid animations, modern glassmorphism, and a seamless, distraction-free user experience. 

**[Live Demo](https://recipe-vault-nh7j.vercel.app/)** *(Replace this with your actual Vercel link once deployed)*

---

## ✨ Features

* **Premium UI/UX:** A deep, dark-mode aesthetic utilizing glassmorphism (`backdrop-blur`) and custom CSS variable theming.
* **Advanced Animations:** * 3D magnetic hover effects on recipe cards (`Framer Motion`).
  * Fluid WebGL splash cursor interactions.
  * Custom staggered text splitting for dynamic typography (`GSAP`).
  * Shimmering gradient text and animated card borders.
* **Smart Persistence:** Completely serverless frontend architecture utilizing the React Context API synchronized with `LocalStorage`. Features auto-saving so you never lose a recipe.
* **Full CRUD Functionality:** Browse, create, edit, and delete your culinary creations with instant UI feedback.
* **Favorites System:** Curate your personal cookbook by saving your most-loved recipes to a dedicated, animated vault.
* **Zero Empty States:** Intelligently injects beautiful sample data for first-time visitors to instantly showcase the application's capabilities.

---

## 🛠️ Tech Stack

**Core Frameworks**
* React.js (Bootstrapped with Vite)
* React Router DOM v6 (Client-side routing)

**Styling & UI**
* Tailwind CSS **v4** (Utility-first, config-free modern implementation)
* Lucide React / Remix Icons

**State & Logic**
* React Context API
* LocalStorage API
* React Hook Form
* React Toastify (Notifications)

**Animation Libraries**
* Framer Motion (Layout animations, magnetic pulls, tilt effects)
* GSAP (GreenSock) (Text splitting, scroll-triggered reveals)

---

## 🚀 Getting Started

To run this project locally on your machine:

**1. Clone the repository**
```bash
git clone [https://github.com/Uday-04-developer/recipe-vault.git](https://github.com/Uday-04-developer/recipe-vault.git)
