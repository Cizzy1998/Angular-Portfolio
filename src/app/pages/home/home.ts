import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { approach, experience, profile, skills } from '../../content/profile';
import { caseStudies } from '../../content/case-studies';
import { Seo } from '../../shared/seo';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly profile = profile;
  protected readonly approach = approach;
  protected readonly experience = experience;
  protected readonly skills = skills;
  protected readonly work = caseStudies;

  constructor() {
    inject(Seo).set({
      title: `${profile.name} · ${profile.role}`,
      description: profile.intro,
      path: '/',
    });
  }

  protected pad(n: number) {
    return String(n).padStart(2, '0');
  }
}
