# CAR ZONE SERVICE STATION — Static Website Concept (`car-zone`)

Unofficial interactive website concept for **CAR ZONE SERVICE STATION** (Plot A-581, Sector 11-B, North Karachi). Built as a 100% static React + Vite + Tailwind CSS application with zero backend dependencies, zero paid APIs, and zero secrets.

## Configuration Summary

- **GitHub Username:** `kavrixdigital-creator`
- **Repository Name:** `car-zone`
- **Production Base Path:** `/car-zone/` (configured in `vite.config.ts`)
- **Target GitHub Pages URL:** `https://kavrixdigital-creator.github.io/car-zone/`
- **Search Indexing:** Disabled (`noindex, nofollow` in `index.html`) for unofficial concept demo presentation.

## Local Development

```bash
npm install
npm run dev
```

## Production Build Verification

```bash
npm run lint
npm run build
```

The production bundle is generated in `dist/` with bundled assets referencing `/car-zone/assets/...`.

## GitHub Pages Deployment

1. Push this project to `https://github.com/kavrixdigital-creator/car-zone` on the `main` branch.
2. In the GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` automatically typechecks, builds `dist/`, and deploys to GitHub Pages.
