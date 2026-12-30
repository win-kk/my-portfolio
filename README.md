# Win Khant Ko Ko | Portfolio

Personal portfolio site for Win Khant Ko Ko, a Software Engineering student at CAMT, Chiang Mai University.

**Live site:** https://win-kk.github.io/my-portfolio/  
**Thai version:** https://win-kk.github.io/my-portfolio/th/  
**Nexfolio case study:** https://win-kk.github.io/my-portfolio/nexfolio/

## Tech stack

- HTML5
- CSS3 (no framework, no build step)
- Fonts: [Manrope](https://fonts.google.com/specimen/Manrope), [DM Mono](https://fonts.google.com/specimen/DM+Mono), and [Noto Sans Thai](https://fonts.google.com/specimen/Noto+Sans+Thai) via Google Fonts

## Structure

```
├── index.html      # English page
├── style.css       # English styling
├── favicon.svg     # WK monogram
├── og-image.png    # social preview image
├── nexfolio/       # English Nexfolio case study
├── assets/
│   ├── Win_Khant_Ko_Ko_CV.pdf
│   └── nexfolio/   # screenshots and gallery script
├── th/
│   ├── index.html  # Thai page
│   ├── style.css   # Thai styling, including Noto Sans Thai
│   └── nexfolio/   # Thai Nexfolio case study
└── README.md
```

The English and Thai pages share the same layout. Language switcher links sit in the header (`EN` / `TH`).

## Hidden certificates section

The Certificates section and its nav link are commented out in `index.html` and `th/index.html`. The previous cards were labeled SAMPLE / PLACEHOLDER and were not real credentials. Restore the commented markup and the Certificates nav item when real certificates are ready. Certificate styles remain in both stylesheets.

## Running locally

No build tools needed — just open `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` for English or `http://localhost:8000/th/` for Thai.

## Updating

1. Edit `index.html` / `style.css` for English, or `th/index.html` / `th/style.css` for Thai.
2. Keep both language versions in sync.
3. Commit and push:
   ```bash
   git add .
   git commit -m "Update: describe the change"
   git push
   ```
4. GitHub Pages redeploys automatically within a minute.

## Contact

- Email: kk.winkhant@gmail.com
- LinkedIn: https://www.linkedin.com/in/winkhantkoko/
- CV: [assets/Win_Khant_Ko_Ko_CV.pdf](assets/Win_Khant_Ko_Ko_CV.pdf)
