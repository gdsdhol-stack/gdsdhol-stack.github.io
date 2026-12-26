---
title: "Local Manuscript Writing-Style Tool"
summary: "End-to-end workflow to extract clean prose from published PDFs and .docx files into QLoRA training pairs, fine-tune Qwen3 4B/8B on free Google Colab (Unsloth) or local MLX, and rewrite .docx drafts with local Ollama."
runtime: local
category: "Manuscript & Writing"
tags: ["python", "streamlit", "ollama", "qlora", "colab", "docx"]
featured: true
isTemplate: false
order: 3
privacyNote: "Full live rewriting runs locally via Ollama (localhost:11434). Use the in-browser .docx cleaner above if you only need Unicode and metadata stripping."
updated: "2026-12-26"
---

## Pipeline Overview

1. **Dataset Preparation (`extract_dataset.py`):** Extracts clean prose from published `.pdf` and `.docx` manuscripts into `train.jsonl` and `valid.jsonl` chat pairs (deterministic mode or optional local Ollama neutralization).
2. **Free GPU Fine-Tuning (`train_colab.ipynb` / `train_mlx.sh`):** Fine-tune Qwen3 4B/8B using Unsloth on Google Colab's free T4 tier (exporting `q4_k_m` GGUF + `Modelfile`), or locally on 16GB+ Apple Silicon via MLX.
3. **XML-Safe Rewriting (`app.py` / `docx_processor.py`):** Rewrite paragraphs via local Ollama while preserving italics/bold, Zotero/EndNote XML fields, equations, and table structure, with side-by-side word diffs.

## Run Locally

```bash
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# Launch the Streamlit rewriting UI (requires local Ollama)
streamlit run app.py

# Or run directly from the CLI
python docx_processor.py input.docx output_cleaned.docx --model my-style
```

## Why This One Isn't Cloud-Hosted

No free cloud server can reach a visitor's `http://localhost:11434` Ollama instance or run 4B–8B local LLMs on CPU-only free tiers. Splitting the deterministic cleaning step into an **in-browser web app** gives visitors an instant zero-install tool, while keeping full LLM rewriting private on their own machine.

> **Tip:** Once you publish this Python repo on GitHub, add its `repoUrl` and a direct Google Colab `launchUrl` for `train_colab.ipynb` to this card's frontmatter.
