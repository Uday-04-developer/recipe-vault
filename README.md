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
