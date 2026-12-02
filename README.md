# Kaining Chuang — Portfolio

Live: https://kainingc-zip.github.io/portfolio/

React + Vite + Tailwind CSS v4 + Framer Motion.

## Editing content

All text (profile, experience, projects, skills, education) lives in **`src/content.js`**.
Edit it, commit, push to `main` — GitHub Actions builds and deploys automatically.

- LinkedIn button: set `profile.linkedin` to your profile URL.
- Photo: put it in `public/` and set `profile.photo`.
- CV button: put the PDF in `public/` and set `profile.cv` to its filename.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # outputs to dist/
```
