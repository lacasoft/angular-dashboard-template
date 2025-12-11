import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './core/services/theme.service';
import { TranslationService } from './core/services/translation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet />`,
  styles: `
    :host {
      display: block;
      min-height: 100vh;
    }
  `,
})
export class App implements OnInit {
  // Inject services to initialize them
  private themeService = inject(ThemeService);
  private translationService = inject(TranslationService);

  ngOnInit(): void {
    // Services are initialized automatically via constructor
    console.log('App initialized with theme:', this.themeService.theme());
    console.log('App initialized with language:', this.translationService.currentLang());
  }
}
