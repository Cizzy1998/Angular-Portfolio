import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { caseStudies } from '../../content/case-studies';
import { profile } from '../../content/profile';
import { Seo } from '../../shared/seo';

@Component({
  selector: 'app-case-study',
  imports: [RouterLink],
  templateUrl: './case-study.html',
  styleUrl: './case-study.scss',
})
export class CaseStudyPage {
  /** Bound from the :slug route parameter. */
  readonly slug = input.required<string>();

  private readonly index = computed(() => caseStudies.findIndex((c) => c.slug === this.slug()));
  protected readonly study = computed(() => caseStudies[this.index()]);
  protected readonly next = computed(() => caseStudies[(this.index() + 1) % caseStudies.length]);

  constructor() {
    const seo = inject(Seo);
    effect(() => {
      const s = this.study();
      if (s)
        seo.set({
          title: `${s.title} · ${profile.name}`,
          description: s.summary,
          path: `/work/${s.slug}`,
        });
    });
  }
}
