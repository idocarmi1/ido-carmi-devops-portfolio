# Redesign validation

The React and Vite redesign preserves the six existing routes and the original English resume and profile image.

## Local browser checks

- Production build completed successfully.
- Home and Projects inspected at 1440 x 1000 and 390 x 844, with additional narrow-width checks.
- All six routes render, including direct navigation to internal pages.
- Mobile menu opens by keyboard and closes after navigation.
- Enter activates navigation; main content receives focus after route changes.
- Skip link reaches main content.
- Both resume files download successfully.
- Checked pages have no horizontal overflow.
- Fresh browser session has no warnings or errors.
- Both languages and persisted preference after refresh verified.

Desktop/mobile checks use viewport simulation rather than physical devices. Vercel SPA rewrites are included to support direct internal-route requests in production. Screenshots from the review are kept outside the source repository.
