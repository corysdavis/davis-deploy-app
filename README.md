# Cory Davis – React App on GitHub Pages

**Live:** https://corysdavis.github.io/davis-deploy-app
**Repo:** https://github.com/corysdavis/davis-deploy-app

## Deployment
Created with Create React App → pushed to GitHub → `npm run deploy` (gh-pages) → Pages source set to `gh-pages` branch, HTTPS enforced.

## Configuration (package.json)
- `homepage`: correct asset paths
- `predeploy`: optimized production build
- `postbuild`: 404.html fallback
- No environment variables needed

## Testing
Chrome, Edge, Firefox, mobile. Lighthouse: Perf [__] / A11y [__] / BP [__] / SEO [__]. Unit test passes.

## Troubleshooting
Fixed "Missing script: deploy" by adding the deploy scripts to package.json, and updated the default test to check for the new heading.