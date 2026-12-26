---
title: "Adding a New Python Pipeline (Always Free)"
summary: "Step-by-step recipe to pick the right $0 host for each script and add a new card to this Astro site in under two minutes."
order: 1
updated: "2026-12-26"
---

## 1. Choose the Right $0 Runtime

Pick the lightest runtime that can run your script:

| Pipeline Needs | Best Always-Free Host | Sleep Behavior |
|---|---|---|
| Text, XML, CSV, JSON, calculators, no server libraries | **In-Browser (right inside this Astro site)** | Never sleeps |
| Pure Python analysis, tables, plots (`pandas`, `scipy`, `matplotlib`) | **Streamlit Community Cloud** (unlimited public apps) | Sleeps after 12h (manual wake button) |
| Heavier ML/science models (up to 16 GB RAM or occasional GPU) | **Hugging Face Spaces — Gradio SDK** (2 free public Spaces) | Sleeps after 48h (auto-wakes) |
| Training / fine-tuning / heavy batch compute | **Google Colab** ("Open in Colab" link) | Session-based free T4 quota |
| Local private LLMs (Ollama) or large local files | **Local CLI / GitHub release** | 100% offline |

## 2. Add a Card to This Site

Create a new Markdown file in `src/content/pipelines/<your-slug>.md`:

```markdown
---
title: "My Analysis Pipeline"
summary: "One-line summary of what the pipeline takes in and produces."
runtime: streamlit # browser | streamlit | gradio | colab | local
category: "Data Analysis" # Manuscript & Writing | Data Analysis | ML & AI | Automation
tags: ["python", "science", "qc"]
featured: false
isTemplate: false
order: 15
launchUrl: "https://your-app.streamlit.app"
repoUrl: "https://github.com/gdsdhol-stack/my-pipeline"
updated: "2026-12-26"
---

Describe inputs, outputs, citations, and local usage commands here.
```

Push to `main` on GitHub—the GitHub Actions workflow rebuilds and republishes your site automatically.

## 3. Add Visuals from Canva Pro Lite

Export a 1200 × 675 px thumbnail from Canva into `public/images/<slug>-thumb.png`, then add these two lines to your pipeline's frontmatter:

```yaml
image: "images/<slug>-thumb.png"
imageAlt: "Workflow diagram showing input CSV flowing into QC plots"
```
