---
title: "ML / Science Demo (Gradio Space Template)"
summary: "Example card for heavier Python/ML pipelines (up to 16 GB RAM and optional ZeroGPU daily quota) deployed free on Hugging Face Spaces using the Gradio SDK."
runtime: gradio
category: "ML & AI"
tags: ["python", "gradio", "huggingface", "template"]
featured: false
isTemplate: true
order: 20
privacyNote: "Free Hugging Face accounts can host up to 2 public Gradio Spaces (2 vCPU, 16 GB RAM, sleeps after 48h)."
updated: "2026-12-26"
---

## How to Replace This Template

When a pipeline needs more memory than Streamlit Community Cloud (~690 MB–2.7 GB RAM) or occasional GPU inference, wrap it in **Gradio** and deploy it as a **public Hugging Face Space**.

- **Why Gradio (not Docker/Streamlit) on HF:** On Hugging Face's free tier, personal accounts get up to **2 free Gradio Spaces** (2 vCPU, 16 GB RAM, optional ZeroGPU quota), while custom Docker/Streamlit Spaces are restricted to paid PRO ($9/mo).
- Create a Space, select **Gradio**, push your `app.py` + `requirements.txt`, and update this file's `launchUrl`, `repoUrl`, and `isTemplate: false`.
