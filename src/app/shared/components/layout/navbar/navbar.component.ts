import { Component, Input, Output, EventEmitter, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeToggleComponent } from '../../ui/theme-toggle/theme-toggle.component';
import { LanguageSelectorComponent } from '../../ui/language-selector/language-selector.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [TranslateModule, ThemeToggleComponent, LanguageSelectorComponent],
  template: `
    <header class="navbar">
      <div class="navbar-container">
        <!-- Left side -->
        <div class="navbar-left">
          <!-- Mobile menu toggle -->
          <button type="button" class="navbar-toggle" (click)="toggleSidebar()">
            <i class="bi bi-list"></i>
          </button>

          <!-- Desktop sidebar collapse toggle -->
          <button type="button" class="navbar-collapse-toggle" (click)="toggleCollapse()">
            <i
              class="bi"
              [class.bi-text-indent-left]="!isCollapsed"
              [class.bi-text-indent-right]="isCollapsed"
            ></i>
          </button>

          <!-- Search (optional) -->
          @if (showSearch) {
            <div class="navbar-search hide-mobile">
              <i class="bi bi-search"></i>
              <input type="text" class="search-input" [placeholder]="'COMMON.SEARCH' | translate" />
            </div>
          }
        </div>

        <!-- Right side -->
        <div class="navbar-right">
          <app-language-selector />
          <app-theme-toggle />

          <!-- User dropdown -->
          <div class="user-dropdown">
            <button
              type="button"
              class="user-btn"
              (click)="toggleUserMenu()"
              [attr.aria-expanded]="userMenuOpen()"
            >
              <div class="avatar avatar-sm">
                <span>{{ userInitials }}</span>
              </div>
              <span class="user-name hide-mobile">{{ userName }}</span>
              <i class="bi bi-chevron-down hide-mobile"></i>
            </button>

            @if (userMenuOpen()) {
              <div class="dropdown-menu show">
                <a class="dropdown-item" href="javascript:void(0)">
                  <i class="bi bi-person"></i>
                  {{ 'NAV.PROFILE' | translate }}
                </a>
                <a class="dropdown-item" href="javascript:void(0)">
                  <i class="bi bi-gear"></i>
                  {{ 'NAV.SETTINGS' | translate }}
                </a>
                <div class="dropdown-divider"></div>
                <a class="dropdown-item text-danger" href="javascript:void(0)" (click)="logout()">
                  <i class="bi bi-box-arrow-right"></i>
                  {{ 'NAV.LOGOUT' | translate }}
                </a>
              </div>
            }
          </div>
        </div>
      </div>
    </header>
  `,
  styles: `
    .navbar-search {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background-color: rgba(0, 0, 0, 0.03);
      border-radius: 0.375rem;

      i {
        color: #a1acb8;
      }

      .search-input {
        border: none;
        background: transparent;
        outline: none;
        font-size: 0.875rem;
        width: 12rem;
        color: inherit;

        &::placeholder {
          color: #a1acb8;
        }
      }

      [data-theme='dark'] & {
        background-color: rgba(255, 255, 255, 0.05);
      }
    }

    .user-dropdown {
      position: relative;
    }

    .user-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.25rem;
      border: none;
      background: transparent;
      border-radius: 2rem;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background-color: rgba(0, 0, 0, 0.05);
      }

      .user-name {
        font-size: 0.875rem;
        font-weight: 500;
        color: #566a7f;
      }

      i {
        font-size: 0.75rem;
        color: #a1acb8;
      }

      [data-theme='dark'] & {
        &:hover {
          background-color: rgba(255, 255, 255, 0.05);
        }

        .user-name {
          color: #cac8dc;
        }
      }
    }

    .dropdown-menu.show {
      display: block;
      position: absolute;
      top: 100%;
      right: 0;
      margin-top: 0.5rem;
    }
  `,
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
})
export class NavbarComponent {
  private router = inject(Router);

  @Input() isCollapsed = false;
  @Input() showSearch = true;
  @Input() userName = 'Usuario';
  @Output() sidebarToggle = new EventEmitter<void>();
  @Output() collapseToggle = new EventEmitter<void>();

  userMenuOpen = signal(false);

  get userInitials(): string {
    return this.userName
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }

  toggleSidebar(): void {
    this.sidebarToggle.emit();
  }

  toggleCollapse(): void {
    this.collapseToggle.emit();
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update(v => !v);
  }

  logout(): void {
    this.userMenuOpen.set(false);
    // Implement logout logic
    this.router.navigate(['/auth/login']);
  }

  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-dropdown')) {
      this.userMenuOpen.set(false);
    }
  }
}
