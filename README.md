# Francis Biasbas · Portfolio

Personal portfolio built with Angular 22 (standalone components, signals) and prerendered to static HTML, hosted on Vercel.

## Run it locally

You need Node.js 22.22 or newer (the build on Vercel uses Node 24).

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

## Deploy to Vercel (one-time setup)

`vercel.json` holds the build settings, so the defaults Vercel shows are already right. The free Hobby plan covers a personal portfolio.

1. Sign up at https://vercel.com with **Continue with GitHub**.
2. Click **Add New… → Project**, then **Import** next to `Angular-Portfolio`. If it isn't listed, click **Adjust GitHub App Permissions** and give Vercel access to the repo.
3. Leave the settings as they are and click **Deploy**.

Your site goes live at `https://<project-name>.vercel.app`. Every push to `main` redeploys it, and every pull request gets its own preview link in a comment on the PR. It works like the GitLab CI/CD you already use, without a pipeline file.

Update `siteUrl` in `src/app/content/profile.ts` to your real address so link previews point to the right place.

### Custom domain (optional)

In the Vercel project, open **Settings → Domains** and add your domain. You can buy one through Vercel or any registrar (about USD 10 a year for a .com).
