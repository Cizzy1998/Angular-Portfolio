import { RenderMode, ServerRoute } from '@angular/ssr';
import { caseStudies } from './content/case-studies';

// Every page is prerendered to plain HTML at build time (static site, no server needed).
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: 'work/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => caseStudies.map((c) => ({ slug: c.slug })),
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
