# Visual Assets (Canva Pro Lite Guide)

Drop exported graphics from **Canva Pro Lite** into this folder (`public/images/`), then reference them in your pages or pipeline `.md` frontmatter (for example, `image: "images/writing-tool-thumb.png"`).

## Recommended Canva Sizes

| File | Dimensions | Purpose |
|---|---|---|
| `favicon.png` or `favicon.svg` | 512 × 512 px | Site icon (replace `public/favicon.svg`) |
| `og-card.png` | 1200 × 630 px | Social preview card when sharing links |
| `hero-banner.png` | 1600 × 900 px | Optional banner graphic for the home page |
| `<pipeline-slug>-thumb.png` | 1200 × 675 px (16:9) | Thumbnail on pipeline cards and detail pages |

## Tips
- Export diagrams as **SVG** or **PNG (transparent background)** so they work well in both light and dark modes.
- Keep filenames lowercase with hyphens (no spaces or underscores).
- Use one consistent palette matching the site CSS tokens (`#0b6e6f` teal, `#f0b35e` amber, `#15202b` slate, `#f8f7f3` paper).
