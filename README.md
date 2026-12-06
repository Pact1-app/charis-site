# Charis Property Solutions website

Static, SEO-first marketing site. Source in `src/`, assets in `public/`.

Build: `node src/build.mjs` (env: `SITE_URL`, `BASE_PATH`, `CNAME`). Output goes to `dist/`, which is published to the `gh-pages` branch.

## Editing the site (admin)

Go to https://charisrentals.com/admin/ and choose "Sign In Using Access Token". Edits are saved to `content/` (text, blog, gallery, videos, business info) and `public/uploads/` (photos and videos). Every save triggers the GitHub Action in `.github/workflows/deploy.yml`, which rebuilds and publishes the site in about 1 to 2 minutes.
