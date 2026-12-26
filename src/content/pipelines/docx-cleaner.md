---
title: ".docx Unicode & Metadata Cleaner"
summary: "Strip invisible zero-width/bidi characters, normalize odd Unicode spaces, and wipe author/timestamp metadata directly in your browser—while preserving Zotero/EndNote fields, italics, bold, equations, and tables."
runtime: browser
category: "Manuscript & Writing"
tags: ["docx", "privacy", "metadata", "zotero", "in-browser"]
featured: true
isTemplate: false
order: 2
launchPath: "/tools/docx-cleaner/"
privacyNote: "100% client-side. Your manuscript never leaves your computer or hits any server."
updated: "2026-12-26"
---

## What It Does

This browser tool ports the deterministic XML sanitization and metadata-scrubbing engine from `docx_processor.py` to JavaScript (`JSZip` + native `DOMParser`).

- **Removes invisible characters:** Soft hyphens (`U+00AD`), zero-width spaces/joiners (`U+200B`–`U+200D`), BOM (`U+FEFF`), bidi controls, invisible math operators, and Unicode tag characters (`U+E0000`–`U+E007F`).
- **Normalizes non-standard spaces:** Replaces NBSP (`U+00A0`), en/em/thin/hair spaces, narrow NBSP, and ideographic spaces with regular ASCII spaces.
- **Protects academic XML:** Leaves complex Word field codes (`w:fldChar`) and simple fields (`w:fldSimple`)—including Zotero, EndNote, Mendeley, Citavi, and RefWorks citations—untouched by default.
- **Wipes hidden metadata:** Clears author, title, subject, keywords, comments, timestamps (`created`, `modified`, `lastPrinted`), company, manager, and hyperlink base inside `docProps/core.xml` and `docProps/app.xml`.
- **Optional header/footer/footnote cleaning:** Clean `word/header*.xml`, `word/footer*.xml`, `word/footnotes.xml`, and `word/endnotes.xml` with one toggle.

## Why Run It in the Browser?

Because a `.docx` file is a ZIP archive of XML files, everything runs directly inside your browser tab in milliseconds:

- Always free on GitHub Pages
- Zero cold starts and never sleeps
- Unlimited concurrent users
- Complete manuscript privacy (zero uploads)
