import { Component, inject, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { TranslationService, Language } from '../../../../core/services/translation.service';

@Component({
  selector: 'app-language-selector',
  standalone: true,
  imports: [UpperCasePipe],
  template: `
    <div class="language-selector">
      <button
        type="button"
        class="btn-icon btn-language"
        (click)="toggleDropdown()"
        [attr.aria-expanded]="isOpen()"
        aria-haspopup="true"
        [title]="getCurrentLanguage().name"
      >
        <i class="bi bi-translate"></i>
        <span class="lang-badge">{{ currentLang() | uppercase }}</span>
      </button>

      @if (isOpen()) {
        <div class="language-dropdown">
          @for (lang of languages; track lang.code) {
            <button
              type="button"
              class="language-option"
              [class.active]="lang.code === currentLang()"
              (click)="selectLanguage(lang)"
            >
              <span class="lang-code">{{ lang.code | uppercase }}</span>
              <span class="lang-name">{{ lang.name }}</span>
              @if (lang.code === currentLang()) {
                <i class="bi bi-check2 ms-auto"></i>
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: `
    .language-selector {
      position: relative;
    }

    .btn-language {
      position: relative;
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

      .lang-badge {
        position: absolute;
        bottom: 0;
        right: 0;
        font-size: 0.5rem;
        font-weight: 700;
        line-height: 1;
        padding: 0.125rem 0.1875rem;
        background-color: #2563eb;
        color: #fff;
        border-radius: 0.1875rem;
        transform: translate(25%, 25%);
      }

      [data-theme='dark'] & {
        color: #cac8dc;

        &:hover {
          background-color: rgba(255, 255, 255, 0.05);
        }

        .lang-badge {
          background-color: #3b82f6;
        }
      }
    }

    .language-dropdown {
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 0.5rem;
      min-width: 11rem;
      background-color: #fff;
      border-radius: 0.375rem;
      box-shadow: 0 0.25rem 1rem rgba(161, 172, 184, 0.45);
      overflow: hidden;
      z-index: 1000;

      [data-theme='dark'] & {
        background-color: #2f3349;
        box-shadow: 0 0.25rem 1rem rgba(0, 0, 0, 0.4);
      }
    }

    .language-option {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      padding: 0.625rem 1rem;
      border: none;
      background: transparent;
      color: #697a8d;
      text-align: left;
      cursor: pointer;
      transition: all 0.15s ease-in-out;

      &:hover {
        background-color: rgba(37, 99, 235, 0.08);
        color: #2563eb;
      }

      &.active {
        background-color: rgba(37, 99, 235, 0.12);
        color: #2563eb;
        font-weight: 500;
      }

      .lang-code {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.75rem;
        height: 1.75rem;
        font-size: 0.6875rem;
        font-weight: 600;
        background-color: rgba(37, 99, 235, 0.1);
        color: #2563eb;
        border-radius: 0.25rem;
      }

      .lang-name {
        font-size: 0.875rem;
      }

      [data-theme='dark'] & {
        color: #b2afc7;

        &:hover,
        &.active {
          color: #3b82f6;
        }

        .lang-code {
          background-color: rgba(59, 130, 246, 0.16);
          color: #3b82f6;
        }
      }
    }
  `,
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class LanguageSelectorComponent {
  private translationService = inject(TranslationService);

  isOpen = signal(false);
  languages = this.translationService.availableLanguages;
  currentLang = this.translationService.currentLang;

  getCurrentLanguage(): Language {
    return this.translationService.getCurrentLanguage();
  }

  toggleDropdown(): void {
    this.isOpen.update(v => !v);
  }

  selectLanguage(lang: Language): void {
    this.translationService.setLanguage(lang.code);
    this.isOpen.set(false);
  }

  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.language-selector')) {
      this.isOpen.set(false);
    }
  }
}
