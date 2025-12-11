import { Component, inject } from '@angular/core';
import { ThemeService, Theme } from '../../../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  standalone: true,
  template: `
    <button
      type="button"
      class="btn-icon btn-theme"
      (click)="toggleTheme()"
      [attr.aria-label]="'Toggle theme'"
      [title]="getThemeLabel()"
    >
      @switch (themeService.theme()) {
        @case ('light') {
          <i class="bi bi-sun"></i>
        }
        @case ('dark') {
          <i class="bi bi-moon-stars"></i>
        }
        @case ('system') {
          <i class="bi bi-circle-half"></i>
        }
      }
    </button>
  `,
  styles: `
    .btn-theme {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2.375rem;
      height: 2.375rem;
      border: none;
      background: transparent;
      color: var(--heading-color, #566a7f);
      border-radius: 0.375rem;
      cursor: pointer;
      transition: all 0.2s ease-in-out;

      &:hover {
        background-color: rgba(0, 0, 0, 0.05);
      }

      i {
        font-size: 1.25rem;
      }

      [data-theme='dark'] & {
        color: #cac8dc;

        &:hover {
          background-color: rgba(255, 255, 255, 0.05);
        }
      }
    }
  `,
})
export class ThemeToggleComponent {
  themeService = inject(ThemeService);

  toggleTheme(): void {
    this.themeService.cycleTheme();
  }

  getThemeLabel(): string {
    const theme = this.themeService.theme();
    const labels: Record<Theme, string> = {
      light: 'Light mode',
      dark: 'Dark mode',
      system: 'System theme',
    };
    return labels[theme];
  }
}
