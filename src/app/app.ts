import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { profile } from './content/profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly profile = profile;
  protected readonly year = new Date().getFullYear();
}
