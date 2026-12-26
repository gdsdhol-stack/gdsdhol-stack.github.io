---
title: "phylodeconv (v0.8.0)"
summary: "Estimate circulating immune cell-count fractions directly from bulk RNA-seq across 11 vertebrate species—built for species where flow-cytometry antibodies are scarce and scRNA-seq is costly."
runtime: streamlit
category: "Bioinformatics & Immunology"
tags: ["rna-seq", "immunology", "python", "deconvolution", "cross-species"]
featured: true
isTemplate: false
order: 1
repoUrl: "https://github.com/gdsdhol-stack/phylodeconv"
privacyNote: "Fully offline Python package (MIT). A Streamlit Community Cloud wrapper lives in phylodeconv-webapp/—deploy it to share.streamlit.io and add launchUrl here to turn on the Launch App button."
updated: "2026-12-26"
---

## Key Capabilities

`phylodeconv` infers calibrated **cell-count fractions** (not just mRNA shares) from standard whole-blood or PBMC bulk RNA-seq across 11 vertebrate species:

- **Cell-size calibration (`cell_size_factors`):** Corrects the systematic under-counting of RNA-poor neutrophils in whole blood (default granulocyte factor `0.30`, empirically validated at `0.28` on matched-CBC human whole blood).
- **Automatic whole-blood vs. PBMC gating:** Uses a conserved 15-marker upper-quartile (`q75`) granulocyte gate with selective cross-species `q95` spike capping.
- **Cross-species phylogenetic transfer:** Reference panels span 39 audited healthy/SPF donors (230,986 immune cells across human, mouse, dog, swine, cattle, horse, and chicken), plus strict 1:1 ortholog transfer to Syrian hamster, guinea pig, goat, and sheep.
- **Four solvers & opt-in extensions:** `DWLS`, primal linear `NuSVR`, `MuSiC`, and `NNLS`, plus TME purity (`tme_mode=True`), 17-subset human PBMC resolution (`human_fine17`), microarray detection, and empirical-Bayes expression purification.

## Install & Quickstart

```bash
pip install git+https://github.com/gdsdhol-stack/phylodeconv.git
```

```python
import pandas as pd
from phylodeconv import DWLSDeconvolver, PhyloDeconvolver, load_signature, normalize_cpm

bulk_cpm = normalize_cpm(pd.read_csv("dog_whole_blood_counts.tsv", sep="\t", index_col=0))
mammal_species = ["human", "mouse", "swine", "dog", "horse", "cattle"]
orth_sigs = {sp: load_signature(sp, gene_space="ortholog") for sp in mammal_species}

phylo = PhyloDeconvolver(orth_sigs, deconvolver=DWLSDeconvolver(), batch_mode="auto")
res = phylo.deconvolve(bulk_cpm, target_species="dog", tissue="auto")
print(res.fractions.head())
```

## Operational Guidance

- **Mammalian targets:** Use the 6-mammal panel (`human`, `mouse`, `swine`, `dog`, `horse`, `cattle`) and exclude `chicken` so nucleated thrombocyte signatures do not absorb platelet transcripts in mammalian PBMCs.
- **Inflamed PBMCs:** Pass `tissue="pbmc"` explicitly when mononuclear-only fractions are required, as low-density granulocytes during acute infection can trigger `tissue="auto"`.
- **Validation scope:** Ground-truth and healthy-baseline validation covers human, dog, swine, and horse; cattle, chicken, mouse, hamster, guinea pig, goat, and sheep are *supported, not independently validated* in v0.8.0.

## Web App Deployment

A ready-to-deploy **Streamlit Community Cloud** wrapper is prepared locally (`phylodeconv-webapp/`). Push it to a public GitHub repo (e.g. `gdsdhol-stack/phylodeconv-app`), deploy it free at [share.streamlit.io](https://share.streamlit.io), and add `launchUrl: "https://your-app.streamlit.app"` to this card's frontmatter.
