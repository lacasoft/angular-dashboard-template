import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark' | 'system';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);
  private readonly STORAGE_KEY = 'app-theme';

  private _theme = signal<Theme>('system');
  private _effectiveTheme = signal<'light' | 'dark'>('light');

  readonly theme = this._theme.asReadonly();
  readonly effectiveTheme = this._effectiveTheme.asReadonly();
  readonly isDark = () => this._effectiveTheme() === 'dark';

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeTheme();
      this.watchSystemTheme();
    }

    // Apply theme when it changes
    effect(() => {
      const theme = this._theme();
      this.applyTheme(theme);
    });
  }

  private initializeTheme(): void {
    const savedTheme = localStorage.getItem(this.STORAGE_KEY) as Theme | null;
    if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
      this._theme.set(savedTheme);
    } else {
      this._theme.set('system');
    }
  }

  private watchSystemTheme(): void {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    // Initial check
    this.updateEffectiveTheme();

    // Watch for changes
    mediaQuery.addEventListener('change', () => {
      if (this._theme() === 'system') {
        this.updateEffectiveTheme();
      }
    });
  }

  private updateEffectiveTheme(): void {
    const theme = this._theme();

    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this._effectiveTheme.set(prefersDark ? 'dark' : 'light');
    } else {
      this._effectiveTheme.set(theme);
    }
  }

  private applyTheme(theme: Theme): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.updateEffectiveTheme();
    const effectiveTheme = this._effectiveTheme();

    // Apply to document
    document.documentElement.setAttribute('data-theme', effectiveTheme);

    // Save to localStorage
    localStorage.setItem(this.STORAGE_KEY, theme);
  }

  setTheme(theme: Theme): void {
    this._theme.set(theme);
  }

  toggleTheme(): void {
    const current = this._effectiveTheme();
    this._theme.set(current === 'dark' ? 'light' : 'dark');
  }

  cycleTheme(): void {
    const current = this._theme();
    const themes: Theme[] = ['light', 'dark', 'system'];
    const currentIndex = themes.indexOf(current);
    const nextIndex = (currentIndex + 1) % themes.length;
    this._theme.set(themes[nextIndex]);
  }
}
