# KICK SCENE — Website

Homepage for KICK SCENE, built with React + Vite + React Router.

## Run it locally
1. Install Node.js (LTS) from https://nodejs.org
2. Open this folder in a terminal (VS Code → Terminal → New Terminal)
3. `npm install`      ← first time only
4. `npm run dev`      ← open the link it prints (usually http://localhost:5173)

Build for hosting: `npm run build` → upload the `dist/` folder (Netlify, Vercel, etc.)

## Where to edit things
| What | File |
|---|---|
| WhatsApp number, Instagram, email, nav links | `src/config/site.js` |
| Shoes on the homepage (name, size, price, photo) | `src/data/products.js` |
| Hero / About / CTA photos | `siteImages` in `src/data/products.js` |
| Colours & fonts | top of `src/styles/global.css` |
| Section order on homepage | `src/pages/Home.jsx` |
| Add a new page | `src/App.jsx` (instructions inside) |

Your own photos: put them in `public/images/` and use `'/images/your-file.jpg'` as the image.
