import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent, MenuSection } from '../sidebar/sidebar.component';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent, FooterComponent],
  template: `
    <div class="app-layout" [class.sidebar-collapsed]="sidebarCollapsed()">
      <!-- Sidebar -->
      <app-sidebar
        [isOpen]="sidebarOpen()"
        [menuSections]="menuSections"
        (closed)="closeSidebar()"
      />

      <!-- Sidebar Overlay (Mobile) -->
      @if (sidebarOpen()) {
        <div class="sidebar-overlay show" (click)="closeSidebar()"></div>
      }

      <!-- Main Content -->
      <div class="app-content">
        <app-navbar
          [isCollapsed]="sidebarCollapsed()"
          [userName]="userName"
          (sidebarToggle)="toggleSidebar()"
          (collapseToggle)="toggleCollapse()"
        />

        <main class="app-main">
          <router-outlet />
        </main>

        <app-footer />
      </div>
    </div>
  `,
})
export class MainLayoutComponent {
  sidebarOpen = signal(false);
  sidebarCollapsed = signal(false);
  userName = 'John Doe';

  menuSections: MenuSection[] = [
    {
      items: [
        { label: 'NAV.DASHBOARD', icon: 'bi-grid', route: '/dashboard' },
        { label: 'NAV.PROFILE', icon: 'bi-person', route: '/dashboard/profile' },
      ],
    },
    {
      title: 'NAV.SETTINGS',
      items: [{ label: 'NAV.SETTINGS', icon: 'bi-gear', route: '/dashboard/settings' }],
    },
  ];

  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  toggleCollapse(): void {
    this.sidebarCollapsed.update(v => !v);
  }
}
