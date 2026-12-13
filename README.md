# Francis Biasbas · Portfolio

Personal portfolio built with Angular 22 (standalone components, signals) and prerendered to static HTML, hosted on Cloudflare Pages.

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

## Deploy to Cloudflare Pages (one-time setup)

1. Sign up or log in at https://dash.cloudflare.com.
2. Go to **Workers & Pages** → **Create** → **Pages** tab → **Connect to Git**.
3. Authorise GitHub and pick the `Angular-Portfolio` repository.
4. Use these build settings:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: `npm run build`
   - Build output directory: `dist/portfolio/browser`
   - Environment variable: `NODE_VERSION` = `22`
5. Click **Save and Deploy**. Your site goes live at `https://<project-name>.pages.dev`.

After that, every push to `main` redeploys automatically, and every pull request gets its own preview link. It works like the GitLab CI/CD you already use, without a pipeline file.

If your pages.dev address is different from `francisbiasbas.pages.dev`, update `siteUrl` in `profile.ts` so link previews point to the right place.

### Custom domain (optional)

In the Pages project, open **Custom domains** → **Set up a domain**. You can buy one through Cloudflare Registrar (about USD 10 a year for a .com) and it connects with no DNS work.
