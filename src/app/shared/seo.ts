import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { profile } from '../content/profile';

/** Sets the page title, description and social preview tags (LinkedIn, Slack, etc.). */
@Injectable({ providedIn: 'root' })
export class Seo {
  private title = inject(Title);
  private meta = inject(Meta);
  private doc = inject(DOCUMENT);

  set(opts: { title: string; description: string; path: string }) {
    const url = profile.siteUrl + opts.path;
    this.title.setTitle(opts.title);
    const tags: [string, string, 'name' | 'property'][] = [
      ['description', opts.description, 'name'],
      ['og:title', opts.title, 'property'],
      ['og:description', opts.description, 'property'],
      ['og:type', 'website', 'property'],
      ['og:url', url, 'property'],
      ['twitter:card', 'summary', 'name'],
    ];
    for (const [key, content, attr] of tags) {
      this.meta.updateTag({ [attr]: key, content });
    }
    let link = this.doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
  }
}
