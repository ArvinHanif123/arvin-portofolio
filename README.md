# Arvin Rifqi Hanif — Portfolio

A React + Tailwind CSS single-page portfolio, built with Vite.

## Run it locally

1. Unzip this folder and open it in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The optimized static files will be in the `dist/` folder — you can deploy
that folder to any static host (Vercel, Netlify, GitHub Pages, etc.).

## Project structure

```
arvin-portfolio/
├── index.html          # HTML entry point
├── package.json        # dependencies & scripts
├── vite.config.js       # Vite config
├── tailwind.config.js   # Tailwind content paths
├── postcss.config.js    # PostCSS + Tailwind + Autoprefixer
└── src/
    ├── main.jsx          # React root
    ├── App.jsx           # the portfolio (all sections)
    └── index.css         # Tailwind directives
```
