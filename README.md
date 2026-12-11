# Dev My — Portfolio

Static bilingual portfolio for **Miguel Angel Yucra Paredez** (Full-stack developer).

- **Live site (EN):** https://maypdev.github.io/devmy-portfolio/
- **Live site (ES):** https://maypdev.github.io/devmy-portfolio/es/

## Languages and navigation

- **English (default):** `index.html` and `proyectos/index.html`
- **Spanish:** `es/index.html` and `es/proyectos/index.html`
- Every page includes an accessible `EN | ES` switcher pointing to the matching page in the other language, without automatic browser redirects.

## Static architecture

- Built as plain semantic HTML5, responsive CSS (`styles.css`), and lightweight vanilla JavaScript (`assets/site.js`) for the mobile menu, expandable experience details, email copy helper, and the Kenai navigation guide.
- Zero runtime frameworks, zero remote font or CDN dependencies, and relative asset/page paths compatible with direct local viewing (`file://`) and GitHub Pages.

## Local preview

Open `index.html` (or `es/index.html`) directly in any modern browser, or serve the repository root with any local static server:

```bash
python -m http.server 5500 --bind 127.0.0.1
```

Then open `http://127.0.0.1:5500/` in your browser.

## Icon and artwork notice

Third-party platform icons (GitHub, LinkedIn, Facebook, Linktree, and WhatsApp) represent their respective brands and remain the property of their owners. Editorial motifs and Kenai illustrations are custom assets for Dev My.
