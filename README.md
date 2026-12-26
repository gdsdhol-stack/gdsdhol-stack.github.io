# Gagan's Science Stack — Astro + GitHub Pages Hub

Live target: **https://gdsdhol-stack.github.io/**

A clean, **always-free ($0)** Astro website for Gagandeep Singh's immunovirology, bulk RNA-seq, and scientific writing pipelines.

It includes:
- Featured pipeline cards for [`phylodeconv`](src/content/pipelines/phylodeconv.md), [`.docx` Unicode & Metadata Cleaner](src/pages/tools/docx-cleaner.astro) (live in-browser!), and [Local Manuscript Writing-Style Tool](src/content/pipelines/writing-style-tool.md), plus reusable templates for Streamlit Cloud and Hugging Face Gradio Spaces.
- Pre-configured **GitHub Actions workflow** (`.github/workflows/deploy.yml`) using Node 24 for Astro 7.
- Auto light/dark theme, accessible semantic HTML, responsive layout, and live search/filtering.

---

## 1. Run Locally

```bash
export PATH="/opt/homebrew/bin:$PATH"
npm install
npm run dev
```

Open the printed `http://localhost:4321` link in your browser.

---

## 2. Publish Free to GitHub Pages

Your public repo [`gdsdhol-stack/gdsdhol-stack.github.io`](https://github.com/gdsdhol-stack/gdsdhol-stack.github.io) is already created.

1. Push the committed `main` branch (GitHub will prompt for sign-in via macOS Keychain / browser or `gh auth login`):
   ```bash
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Wait ~1 minute—your site will be live at **https://gdsdhol-stack.github.io/** with free HTTPS and auto-redeploy on every push.

---

## 3. Add a Pipeline or Canva Assets

- Drop a new `.md` file in `src/content/pipelines/` (see `src/content/guides/adding-a-pipeline.md`).
- Export Canva Pro Lite graphics into `public/images/` (sizes listed in [`public/images/README.md`](public/images/README.md)).
