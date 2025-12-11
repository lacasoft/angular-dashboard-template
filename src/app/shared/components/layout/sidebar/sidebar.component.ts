import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

export interface MenuItem {
  label: string;
  icon: string;
  route: string;
  children?: MenuItem[];
}

export interface MenuSection {
  title?: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslateModule],
  template: `
    <aside class="sidebar" [class.open]="isOpen">
      <!-- Header -->
      <div class="sidebar-header">
        <a class="sidebar-brand" routerLink="/dashboard">
          <i class="bi bi-hexagon-fill text-primary"></i>
          <span class="brand-text">{{ 'APP.NAME' | translate }}</span>
        </a>
        <button type="button" class="btn-close-sidebar hide-desktop" (click)="closeSidebar()">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <!-- Navigation -->
      <nav class="sidebar-nav">
        @for (section of menuSections; track section.title) {
          @if (section.title) {
            <div class="sidebar-section-title">{{ section.title | translate }}</div>
          }
          <ul class="sidebar-menu">
            @for (item of section.items; track item.route) {
              <li class="sidebar-menu-item">
                <a
                  class="sidebar-menu-link"
                  [routerLink]="item.route"
                  routerLinkActive="active"
                  [routerLinkActiveOptions]="{ exact: item.route === '/dashboard' }"
                  (click)="onMenuItemClick()"
                >
                  <i class="bi {{ item.icon }}"></i>
                  <span class="menu-text">{{ item.label | translate }}</span>
                </a>
              </li>
            }
          </ul>
        }
      </nav>

      <!-- Footer -->
      <div class="sidebar-footer">
        <div class="sidebar-user hide-desktop">
          <span class="text-muted" style="font-size: 0.75rem;">
            {{ 'APP.NAME' | translate }} v1.0
          </span>
        </div>
      </div>
    </aside>
  `,
  styles: `
    .btn-close-sidebar {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      border: none;
      background: transparent;
      color: var(--heading-color, #566a7f);
      border-radius: 0.375rem;
      cursor: pointer;

      &:hover {
        background-color: rgba(0, 0, 0, 0.05);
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
export class SidebarComponent {
  @Input() isOpen = false;
  @Input() menuSections: MenuSection[] = [];
  @Output() closed = new EventEmitter<void>();

  closeSidebar(): void {
    this.closed.emit();
  }

  onMenuItemClick(): void {
    // Close sidebar on mobile when item is clicked
    if (window.innerWidth < 992) {
      this.closed.emit();
    }
  }
}
