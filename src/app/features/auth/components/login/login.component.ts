import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ThemeToggleComponent } from '../../../../shared/components/ui/theme-toggle/theme-toggle.component';
import { LanguageSelectorComponent } from '../../../../shared/components/ui/language-selector/language-selector.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslateModule,
    ThemeToggleComponent,
    LanguageSelectorComponent,
  ],
  template: `
    <div class="auth-layout">
      <!-- Theme & Language controls -->
      <div class="auth-theme-toggle">
        <div class="d-flex gap-2">
          <app-language-selector />
          <app-theme-toggle />
        </div>
      </div>

      <div class="auth-container">
        <div class="auth-card">
          <div class="auth-card-body">
            <!-- Header -->
            <div class="auth-header">
              <a class="auth-logo" routerLink="/">
                <i class="bi bi-hexagon-fill text-primary" style="font-size: 2rem;"></i>
                <span>{{ 'APP.NAME' | translate }}</span>
              </a>
              <h1 class="auth-title">{{ 'AUTH.LOGIN.TITLE' | translate }}</h1>
              <p class="auth-subtitle">{{ 'AUTH.LOGIN.SUBTITLE' | translate }}</p>
            </div>

            <!-- Error alert -->
            @if (error()) {
              <div class="auth-alert alert-error">
                {{ error() }}
              </div>
            }

            <!-- Form -->
            <form class="auth-form" [formGroup]="loginForm" (ngSubmit)="onSubmit()">
              <div class="form-group">
                <label class="form-label" for="email">
                  {{ 'AUTH.LOGIN.EMAIL' | translate }}
                </label>
                <input
                  type="email"
                  id="email"
                  class="form-control"
                  [class.is-invalid]="isFieldInvalid('email')"
                  formControlName="email"
                  [placeholder]="'AUTH.LOGIN.EMAIL_PLACEHOLDER' | translate"
                  autocomplete="email"
                />
                @if (isFieldInvalid('email')) {
                  <div class="invalid-feedback">
                    @if (loginForm.get('email')?.errors?.['required']) {
                      {{ 'AUTH.ERRORS.EMAIL_REQUIRED' | translate }}
                    } @else if (loginForm.get('email')?.errors?.['email']) {
                      {{ 'AUTH.ERRORS.EMAIL_INVALID' | translate }}
                    }
                  </div>
                }
              </div>

              <div class="form-group">
                <label class="form-label" for="password">
                  {{ 'AUTH.LOGIN.PASSWORD' | translate }}
                </label>
                <div class="password-toggle">
                  <input
                    [type]="showPassword() ? 'text' : 'password'"
                    id="password"
                    class="form-control"
                    [class.is-invalid]="isFieldInvalid('password')"
                    formControlName="password"
                    [placeholder]="'AUTH.LOGIN.PASSWORD_PLACEHOLDER' | translate"
                    autocomplete="current-password"
                  />
                  <button type="button" class="toggle-btn" (click)="togglePassword()" tabindex="-1">
                    <i
                      class="bi"
                      [class.bi-eye]="!showPassword()"
                      [class.bi-eye-slash]="showPassword()"
                    ></i>
                  </button>
                </div>
                @if (isFieldInvalid('password')) {
                  <div class="invalid-feedback">
                    @if (loginForm.get('password')?.errors?.['required']) {
                      {{ 'AUTH.ERRORS.PASSWORD_REQUIRED' | translate }}
                    } @else if (loginForm.get('password')?.errors?.['minlength']) {
                      {{ 'AUTH.ERRORS.PASSWORD_MIN_LENGTH' | translate }}
                    }
                  </div>
                }
              </div>

              <div class="auth-options">
                <div class="form-check">
                  <input
                    type="checkbox"
                    id="remember"
                    class="form-check-input"
                    formControlName="remember"
                  />
                  <label class="form-check-label" for="remember">
                    {{ 'AUTH.LOGIN.REMEMBER_ME' | translate }}
                  </label>
                </div>
                <a class="forgot-password" routerLink="/auth/forgot-password">
                  {{ 'AUTH.LOGIN.FORGOT_PASSWORD' | translate }}
                </a>
              </div>

              <button type="submit" class="btn btn-primary" [disabled]="loading()">
                @if (loading()) {
                  <span class="spinner spinner-sm"></span>
                }
                {{ 'AUTH.LOGIN.SUBMIT' | translate }}
              </button>
            </form>

            <!-- Footer -->
            <div class="auth-footer">
              <p>
                {{ 'AUTH.LOGIN.NO_ACCOUNT' | translate }}
                <a routerLink="/auth/register">{{ 'AUTH.LOGIN.REGISTER' | translate }}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    remember: [false],
  });

  loading = signal(false);
  error = signal<string | null>(null);
  showPassword = signal(false);

  togglePassword(): void {
    this.showPassword.update(v => !v);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Demo: accept any credentials
      const { email } = this.loginForm.getRawValue();
      console.log('Login successful for:', email);

      // Navigate to dashboard
      this.router.navigate(['/dashboard']);
    } catch {
      this.error.set('AUTH.ERRORS.INVALID_CREDENTIALS');
    } finally {
      this.loading.set(false);
    }
  }
}
