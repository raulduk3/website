# Richard Álvarez

Personal portfolio at [richardalvarez.info](https://richardalvarez.info).

## Run the site

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Update the projects

Edit the project list in `src/app/page.tsx`. Keep the name, destination, description, and publication status together.

A project can have a `lead`: a link at the start of its description. The AirLogic line uses it for the link to the offer. The page has no spare line, so do not make that line longer than 88 characters.

The portfolio includes Jonah White and Joaquín Morales. A project with the status `coming-soon` shows a "Coming soon" label.

Place preview images in `public/projects/`. Native disclosures keep previews optional and work without JavaScript.

The email address and PDF paths remain in `src/app/page.tsx`. Replace the files in `public/` to update either PDF.

## Update the offer for HVAC companies

The page `/for-hvac-companies` is the offer for the owners of HVAC companies. Its words are in `src/app/for-hvac-companies/words.ts`.

The AirLogic demo says the same offer on [airlogicchi.com/for-hvac-companies](https://airlogicchi.com/for-hvac-companies). Change the two together. The email address and the subject of the offer are those of the demo.

The page shows no price while `price` in `words.ts` is `null`. Give the package name and the price there after Richard decides them.

The page can scroll. `src/app/for-hvac-companies/offer.css` stops the one-screen rules of the home page on this page.

## Check the site

Install Chromium once.

```sh
npx playwright install chromium
```

Run the full check.

```sh
npm run check
```

The check runs ESLint, TypeScript, a production build, and browser tests against the production server on port 3101.

## Keep the page on one screen

The page has no vertical scroll while the previews stay closed. The media queries at the end of `src/app/globals.css` make the spacing smaller on a short screen, then put the content in rows, then make the text smaller. A phone on its side gets two columns.

The smallest text size is 13px. A screen narrower than 540px and shorter than 460px can scroll. A screen shorter than 335px can also scroll. After you add content, run the check. The tests named "fits on one screen" must pass.

Vercel uses `npm ci` from `vercel.json` to install the versions in `package-lock.json`.

Browser tests cover project links, native previews, keyboard access, clipboard feedback, reduced motion, document downloads, and the offer page. They check accessibility and overflow at 320, 390, 768, and 1440 pixels.

Set `PORTFOLIO_BROWSER_PATH` to use an existing Chromium executable. Set `PORTFOLIO_TEST_URL` to test an existing server.

Open the screenshots and traces in `test-results/` if a browser check fails.
