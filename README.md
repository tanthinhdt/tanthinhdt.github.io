# My personal website

This repository contains the source for [tanthinhdt.github.io](https://tanthinhdt.github.io), where I keep my research profile, publications, experience, awards, and credentials.

The site is built with React and Vite. It supports English, Vietnamese, and Korean, along with light and dark themes.

## Running it locally

You will need Node.js 20 or later.

```bash
npm install
npm run dev
```

Before pushing a change, I usually run:

```bash
npm run lint
npm run build
```

## Updating the site

Most of the site's content is in [`src/data/portfolioData.js`](src/data/portfolioData.js). This includes my profile, publications, experience, education, awards, and credentials.

Translations live in [`src/i18n.jsx`](src/i18n.jsx), and the individual pages are under [`src/pages`](src/pages). Images, certificates, and other downloadable files belong in [`public`](public).

When adding a publication, use the same ID in the publication data and its translations. Include the DOI, paper link, abstract, keywords, and BibTeX when they are available.

## Automated data

A few small scripts keep frequently changing data up to date:

```bash
npm run update-citations
npm run update-journal-ranks
npm run update-visitors
```

The visitor script needs the Umami environment variables used by the corresponding GitHub Actions workflow. Citation counts and journal rankings can be refreshed independently.

## Deployment

Changes pushed to `main` are built and published to GitHub Pages by [the deployment workflow](.github/workflows/deploy.yml). The build also prerenders the public routes so that each page has useful metadata before the React app loads.
