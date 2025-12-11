import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <footer class="app-footer">
      <div class="footer-container">
        <span
          >&copy; {{ currentYear }} {{ 'APP.NAME' | translate }}.
          {{ 'APP.RIGHTS' | translate }}</span
        >
        @if (showVersion) {
          <span class="hide-mobile">{{ 'APP.VERSION' | translate: { version: version } }}</span>
        }
      </div>
    </footer>
  `,
  styles: `
    .footer-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  `,
})
export class FooterComponent {
  @Input() version = '1.0.0';
  @Input() showVersion = true;

  currentYear = new Date().getFullYear();
}
