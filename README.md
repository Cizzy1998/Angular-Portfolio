# Francis Biasbas · Portfolio

Personal portfolio built with Angular 22 (standalone components, signals) and prerendered to static HTML, hosted on Cloudflare.

## Run it locally

You need Node.js 22 LTS or newer.

```bash
npm install
npm start          # dev server at http://localhost:4200
npm test           # unit tests (Vitest)
npm run build      # production build -> dist/portfolio/browser
```

## Where to edit content

You don't need to touch component code to change the text.

| What | File |
|---|---|
| Name, headline, intro, links, "open to" roles | `src/app/content/profile.ts` |
| How I work steps, experience, skills | `src/app/content/profile.ts` |
| Case studies (each becomes `/work/<slug>`) | `src/app/content/case-studies.ts` |
| Colours and fonts | `src/styles.scss` (CSS variables at the top) |

To add a resume download, export the resume to PDF, save it as `public/resume.pdf`, and set `links.resume` to `'/resume.pdf'` in `profile.ts`.

## How it's built

- `src/app/pages/home` is the one-page overview: hero, work, approach, experience, skills, contact.
- `src/app/pages/case-study` renders a case study from `case-studies.ts`.
- `src/app/app.routes.server.ts` tells Angular to prerender every route, including one page per case study. The build output is plain HTML, CSS and JS, so it loads fast and shows properly in Google and LinkedIn link previews.
- `angular.json` uses `"outputMode": "static"`, so there is no server to run or pay for.

## Deploy to Cloudflare (Workers, one-time setup)

The site deploys as a Cloudflare Worker that serves static files. `wrangler.jsonc` tells Cloudflare where the built files are, and `.node-version` pins the exact Node version for the build, so no dashboard variables are needed.

1. In https://dash.cloudflare.com go to **Workers & Pages** → **Create** → **Import a repository**, and pick `Angular-Portfolio`.
2. Build settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy` (the default)
   - Non-production branch deploy command: `npx wrangler versions upload` (the default)
3. The Worker name must match `name` in `wrangler.jsonc` (`angular-portfolio`).
4. Under **Settings → Build → Branch control**, keep `main` as the production branch and turn on builds for non-production branches, so pull requests get a preview link.

The site goes live at `https://angular-portfolio.<your-subdomain>.workers.dev`. Every push to `main` redeploys it, like the GitLab CI/CD you already use, without a pipeline file.

Update `siteUrl` in `src/app/content/profile.ts` to your real address so link previews point to the right place.

To deploy from your own machine instead: `npx wrangler login`, then `npm run deploy`.

### Custom domain (optional)

In the Worker, open **Settings → Domains & Routes** → **Add** → **Custom domain**. You can buy one through Cloudflare Registrar (about USD 10 a year for a .com) and it connects with no DNS work.
