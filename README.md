# Fauzan Risqullah — Portfolio Website

A clean, light-minimalist single-page portfolio built from real projects in the
Hacktiv8 Full-Time Data Science program.

## Files

| File | What it is |
|------|------------|
| `index.html` | Page content & structure |
| `style.css`  | Light-minimalist theme & responsive layout |
| `script.js`  | Nav, scroll reveal, project category filter |

Just open `index.html` in any browser. No build step or server required.

## Sections

1. **Hero / Intro** – name, tagline, bio
2. **About + Skills** – CV summary, at-a-glance, Education, technical skills
3. **Professional experience** – real roles (IDX Consulting, ISGS, GDT)
4. **Professional projects** – client engagements, full-width entries (clients anonymized)
5. **Side projects** – 7 bootcamp projects, filterable by category
6. **Publications & recognition** – book, papers, speaking (book has a cover placeholder)
7. **Contact** – email, GitHub, LinkedIn

## Notes on content

All content is now real — drawn from your CV and project documents.

- **Professional projects**: client names are intentionally withheld and shown as
  *KBMI 4 / KBMI 3 state-owned bank*, *two leading local insurers*, *regional development
  bank (BPD)*, etc. End-to-end implementations carry a blue badge; tender / assessment
  work carries a grey badge.
- **Hero bio** is the main spot to tweak wording if you want.
- **Book cover**: replace `assets/book-cover.svg` (see below).

Real, verified links already wired in: Tableau dashboard, two Hugging Face demos,
Looker dashboard, your GitHub and LinkedIn.

### Book cover image

The Publications section shows a placeholder at `assets/book-cover.svg`. To use your real
cover, either **replace that file** (keep the same name) or drop in a `.jpg`/`.png` and update
the `src` in the `<img>` inside the `<!-- Featured book ... -->` block of `index.html`.
A portrait (3:4) image looks best.

> Note on **Code** links: the per-project repos were GitHub Classroom repos, so each
> "source code" icon points to your GitHub profile. Swap in the exact public repo URL
> if/when you make one available.

## Side projects included

| Project | Category | Source |
|---------|----------|--------|
| SmartSelectPro (Recommender + Segmentation) | ML · Data Eng | Final Project (team, you = Data Engineer) |
| London Crime Analysis & Dashboard | Data Analysis | Phase 0 Milestone 1 |
| Telco Customer Churn Prediction | Machine Learning | Phase 1 Milestone 2 |
| Credit Default Profiling Pipeline | Data Engineering | Phase 2 Milestone 3 |
| Financial News Sentiment Analysis | Deep Learning | Phase 2 Graded Challenge 7 |
| Credit Card Customer Segmentation | Machine Learning | Phase 1 Graded Challenge 6 |
| Credit Card Default Prediction | Machine Learning | Phase 1 Graded Challenge 5 |

## Deploying (optional)

Free static hosting works perfectly:
- **GitHub Pages** – push these files to a repo, enable Pages on the `main` branch.
- **Netlify / Vercel** – drag-and-drop the folder.
