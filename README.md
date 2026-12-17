# Santhosh E - Portfolio

A static portfolio site (HTML, CSS, JS). No build step, no dependencies.

## Deploy on Vercel

**Option A: Vercel CLI (fastest, no GitHub needed)**
1. Unzip this folder.
2. Run `npm i -g vercel`, then `cd portfolio` and `vercel --prod`.

**Option B: GitHub + Vercel (recommended)**
1. Create a new GitHub repository and upload these files to its root.
2. On https://vercel.com/new, import the repository.
3. Framework Preset: **Other**. Build Command: leave empty. Output Directory: leave empty (root).
4. Click **Deploy**.

## Run locally
Open `index.html` in a browser, or run `npx serve .`

## Edit your content
- Text, links and sections: `index.html`
- Colours: CSS variables at the top of `style.css` (`--a` and `--b` are the accent colours)
- "Qualify yourself as a lead" answers: the `answers` object in `script.js`
