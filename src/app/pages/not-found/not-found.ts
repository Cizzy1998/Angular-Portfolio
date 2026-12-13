import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="wrap" style="padding: 8rem 0">
      <p class="label"><span class="num">404</span> Not found</p>
      <h1 style="font-size: clamp(2.4rem, 6vw, 4rem); margin: 2rem 0">
        This page isn't on the plans.
      </h1>
      <a class="btn primary" routerLink="/">Back home</a>
    </div>
  `,
})
export class NotFound {}
