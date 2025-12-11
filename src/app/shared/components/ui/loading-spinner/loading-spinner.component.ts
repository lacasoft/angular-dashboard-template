import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="spinner-container" [class.overlay]="overlay">
      <div
        class="spinner"
        [class.spinner-sm]="size === 'sm'"
        [class.spinner-lg]="size === 'lg'"
      ></div>
      @if (message) {
        <p class="spinner-message">{{ message }}</p>
      }
    </div>
  `,
  styles: `
    .spinner-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;

      &.overlay {
        position: fixed;
        inset: 0;
        background-color: rgba(255, 255, 255, 0.8);
        z-index: 1060;

        [data-theme='dark'] & {
          background-color: rgba(35, 35, 51, 0.8);
        }
      }
    }

    .spinner {
      display: inline-block;
      width: 2rem;
      height: 2rem;
      border: 3px solid #2563eb;
      border-right-color: transparent;
      border-radius: 50%;
      animation: spinner-rotate 0.75s linear infinite;

      &.spinner-sm {
        width: 1rem;
        height: 1rem;
        border-width: 2px;
      }

      &.spinner-lg {
        width: 3rem;
        height: 3rem;
        border-width: 4px;
      }
    }

    .spinner-message {
      margin: 0;
      color: #697a8d;
      font-size: 0.875rem;

      [data-theme='dark'] & {
        color: #b2afc7;
      }
    }

    @keyframes spinner-rotate {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class LoadingSpinnerComponent {
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() message?: string;
  @Input() overlay = false;
}
