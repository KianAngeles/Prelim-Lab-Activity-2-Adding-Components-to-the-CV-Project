import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header';
import { Profile } from './profile/profile';
import { Skills } from './skills/skills';
import { Hireme } from './hireme/hireme';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    Header,
    Profile,
    Skills,
    Hireme,
    Footer
  ],
  templateUrl: './app.html'
})
export class AppComponent {}
