import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

export interface Language {
  code: string;
  name: string;
  flag: string;
}

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private platformId = inject(PLATFORM_ID);
  private translate = inject(TranslateService);

  private readonly STORAGE_KEY = 'app-language';
  private readonly DEFAULT_LANG = 'es';

  readonly availableLanguages: Language[] = [
    { code: 'es', name: 'Español', flag: '🇲🇽' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
  ];

  private _currentLang = signal<string>(this.DEFAULT_LANG);
  readonly currentLang = this._currentLang.asReadonly();

  constructor() {
    this.initializeLanguage();
  }

  private initializeLanguage(): void {
    // Set available languages
    const langCodes = this.availableLanguages.map(l => l.code);
    this.translate.addLangs(langCodes);
    this.translate.setDefaultLang(this.DEFAULT_LANG);

    // Get saved language or detect from browser
    let lang = this.DEFAULT_LANG;

    if (isPlatformBrowser(this.platformId)) {
      const savedLang = localStorage.getItem(this.STORAGE_KEY);
      if (savedLang && langCodes.includes(savedLang)) {
        lang = savedLang;
      } else {
        // Try to detect browser language
        const browserLang = this.translate.getBrowserLang();
        if (browserLang && langCodes.includes(browserLang)) {
          lang = browserLang;
        }
      }
    }

    this.setLanguage(lang);
  }

  setLanguage(lang: string): void {
    if (!this.availableLanguages.some(l => l.code === lang)) {
      console.warn(`Language '${lang}' not available, using default`);
      lang = this.DEFAULT_LANG;
    }

    this.translate.use(lang);
    this._currentLang.set(lang);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, lang);
      document.documentElement.lang = lang;
    }
  }

  getCurrentLanguage(): Language {
    const code = this._currentLang();
    return this.availableLanguages.find(l => l.code === code) || this.availableLanguages[0];
  }

  /**
   * Translate a key instantly (synchronous)
   * Use this in component code, not templates
   */
  instant(key: string, params?: Record<string, unknown>): string {
    return this.translate.instant(key, params);
  }

  /**
   * Get a translation as an observable
   * Useful for async scenarios
   */
  get(key: string, params?: Record<string, unknown>) {
    return this.translate.get(key, params);
  }
}
