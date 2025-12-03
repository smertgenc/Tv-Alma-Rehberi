# Portfolio Website Deployment

This project contains two versions of the portfolio website:
1. **React + Tailwind** (Located in `portfolio/react`)
2. **HTML + CSS** (Located in `portfolio/html`)

## 1. Deploying React + Tailwind Version

### Prerequisites
- Node.js installed

### Local Development
1. Navigate to the directory:
   ```bash
   cd portfolio/react
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

### Deploying to Vercel (Recommended)
1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com) and sign up/login.
3. Click "Add New Project" and select your repository.
4. Vercel should automatically detect Vite/React.
5. Click "Deploy".

### Deploying to GitHub Pages
1. Update `vite.config.js` to set the base URL if deploying to a subdirectory (e.g., `base: '/repo-name/'`).
2. Build the project:
   ```bash
   npm run build
   ```
3. Upload the contents of the `dist` folder to your GitHub Pages branch (usually `gh-pages` or `main` depending on settings).

## 2. Deploying HTML + CSS Version

### Local Development
Simply open the `index.html` file in your browser.

### Deploying to GitHub Pages
1. Upload the contents of the `portfolio/html` folder to your GitHub repository.
2. Go to Repository Settings > Pages.
3. Select the branch and folder (root) to deploy.

### Deploying to Netlify/Vercel
1. Drag and drop the `portfolio/html` folder into the Netlify/Vercel dashboard for instant deployment.

---

## File Structure

```
portfolio/
├── react/                # React + Tailwind Version
│   ├── src/
│   │   ├── components/   # (If separated)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── html/                 # HTML + CSS Version
    ├── index.html
    ├── style.css
    └── script.js
```
