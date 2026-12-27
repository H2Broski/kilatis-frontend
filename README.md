# Kilatis

Next.js App Router, React and TypeScript. Use Node 22 or 24 LTS and npm.

    npm ci
    npm run dev

Open http://localhost:3000. For production run npm run build and then npm start.
To run browser checks with the production server running, use npx playwright install chromium and node smoke.cjs in another terminal.

## Editing

- app/page.tsx contains the landing page, navigation and sample reports.
- app/data.ts holds the report examples and test plan choices.
- app/Planner.tsx builds the brief. It opens a mailto draft or copies text locally. There is no server submission, database or email delivery service.
- app/blink.js handles the original SVG animation and reduced motion preferences.
- app/globals.css and public contain responsive styles, artwork, fonts and licenses.

Verify the Facebook share link and contact address in page.tsx and Planner.tsx before publishing.
