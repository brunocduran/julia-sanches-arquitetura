import { RenderMode, ServerRoute } from '@angular/ssr';
import { PROJECTS } from './projects';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'projeto/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PROJECTS.map((p) => ({ slug: p.slug })),
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
