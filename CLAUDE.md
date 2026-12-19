# CLAUDE.md

Guidance for working on Francis Biasbas's portfolio site. This file is about *how* to work and write. Facts that appear on the site live in `src/app/content/profile.ts` and `src/app/content/case-studies.ts`; read those for current copy instead of copying it here.

## About me

- Francis Biasbas, based in Manila, Philippines.
- Tribe Lead and self-defined Product Owner for the Compensation & Compliance tribe at Cognitif Inc., which makes Empleyado, an HR and payroll SaaS. Owns six apps: Payroll, Payslip, Annualization, Travel & Expense, Accounting, Claims.
- Started as a UI/UX designer (Apr 2024). Before that: architecture degree, property management, and a self-directed upskilling gap (Sep 2023 – Apr 2024) in UI/UX, Figma and front-end.
- Now builds features end to end with Claude Code across Angular, .NET (C#) and SQL Server. Honest label: **product engineer who directs implementation**. Strong on product judgment, domain, data design and root-cause investigation; still building fluency writing code without AI, automated tests and advanced SQL.
- Works daily in Angular 7 at the company; this site uses modern Angular, so explain newer features (signals, control flow, standalone components) briefly when they come up.

## Target audience and roles

- **Primary:** hiring managers and recruiters for **Forward Deployed (AI) Engineer** roles. They want proof of turning customer requests into working software through AI coding agents, verifying the work, and explaining decisions to non-technical people.
- **Secondary:** **Senior Product / UI/UX Designer** roles. They want design process, craft, and evidence that designs shipped.
- Readers skim. The first screen and each case study's first paragraph must make the case on their own.
- Also read by ATS and AI screeners: use plain role and skill names (Angular, .NET, SQL Server, Claude Code, Figma), real headings, and text rather than text-in-images.

## Voice and tone

- First person, plain English, short sentences. Confident without hype.
- Lead with the outcome or the decision, then the reasoning.
- Show judgment through specifics: what was cut, what was deferred, what was ruled out and why.
- Avoid buzzwords ("passionate", "rockstar", "synergy"), filler intros, and em dashes in body copy.
- Don't overclaim. Say "built with Claude Code" or "directed the implementation", not "hand-wrote". If a detail isn't confirmed by Francis, flag it rather than inventing it.
- No invented metrics. Add numbers only when Francis confirms them.

## Design direction

- Concept: **architectural drawing sheet**, a nod to the architecture degree. Title-block cards (bordered boxes with small uppercase labels), numbered section labels (`01 Selected work`) with a rule line, thin grid-like borders.
- Palette (CSS variables in `src/styles.scss`): warm paper background, near-black ink, one blue accent. Dark mode follows the visitor's system setting. Don't add new colours without a reason; extend the variables instead of hard-coding values.
- Type: Fraunces (serif) for headings, Inter for body and UI, both self-hosted via `@fontsource-variable`. No external font CDNs.
- Restraint over decoration: generous whitespace, one accent, subtle hover motion only, and respect `prefers-reduced-motion`.
- Accessibility is required: keyboard focus styles, skip link, semantic headings in order, WCAG AA contrast in both themes, meaningful link text.
- Francis is the designer. Propose visual changes with a screenshot before building anything large, and expect feedback in Figma terms.

## Content rules (what's confidential)

The repo and site are **public**.

- **Never publish:** phone number, personal email (unless Francis supplies a public one), client or customer names, employee data, salaries or payroll figures, internal URLs, screenshots of Empleyado or internal tools, code from Cognitif's repositories, or names of colleagues.
- **OK to publish:** Cognitif Inc. and Empleyado by name, the six app names, role titles, team size and shape (9-person tribe: 1 lead developer, 4 junior developers, 3 QA, 1 project manager), and generalized descriptions of problems, decisions and outcomes.
- Case studies describe the *thinking*, not the implementation details of the employer's system. Use generic terms ("the balance was stored as a floating-point number") rather than real table, class or endpoint names.
- Statutory and domain terms (BIR 2316, SSS, Pag-IBIG, annualization, final pay) are public knowledge and fine to use.
- When in doubt, ask Francis before publishing and note the open question in the PR.

## Tech conventions

- **Stack:** Angular 22, standalone components, signals, built-in control flow (`@if`, `@for`), lazy-loaded routes. TypeScript strict. SCSS.
- **Rendering:** static output (`"outputMode": "static"`). Every route is prerendered; case study slugs come from `getPrerenderParams` in `src/app/app.routes.server.ts`. A new route needs a matching server route.
- **Content:** page copy lives only in `src/app/content/*.ts` as typed data. Components read from there; don't hard-code copy in templates.
- **Structure:** `src/app/pages/<page>/` for routed pages, `src/app/shared/` for shared services (for example `Seo`, which sets title, description, Open Graph and canonical tags; call it on every page).
- **Styling:** global tokens and utilities (`.wrap`, `.label`, `.chip`, `.btn`) in `src/styles.scss`; component styles in the component's `.scss`. Use the CSS variables.
- **No backend.** No database, no Supabase, no third-party tracking scripts (Cloudflare Web Analytics is fine if Francis turns it on). A contact form, if added, uses a hosted form service.
- **Hosting:** Cloudflare Workers static assets. `wrangler.jsonc` points at `dist/portfolio/browser`; `.node-version` pins Node; `scripts/postbuild.mjs` writes `404.html`. Production deploys from `main`; branches get preview builds.
- **Commands:** `npm start` (dev server), `npm test` (Vitest), `npm run build` (prerendered build), `npx prettier --write .` before committing.
- **Workflow:** work on a branch and open a pull request; never push to `main` directly. Keep PRs small and focused. Before claiming something works, run the build and tests and say what you ran. Take a screenshot of visual changes in light, dark and mobile.

## Open items

- `siteUrl` in `profile.ts` still points at a placeholder; update it once the live Cloudflare address or custom domain is confirmed.
- Case study copy was drafted from Francis's skills profile and needs Francis's review for accuracy and confidentiality.
- Resume PDF is not on the site yet (`links.resume` is empty).
