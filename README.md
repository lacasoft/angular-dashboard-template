# Angular Starter Template

Professional Angular 20+ starter template with modern features for rapid development.

## Features

- **Angular 20+** with standalone components and signals
- **Dark/Light Theme** with system preference detection
- **Multi-language (i18n)** - Spanish (es) and English (en)
- **Mobile-First** responsive design
- **Bootstrap 5.3** + Bootstrap Icons
- **Lazy Loading** routes for optimal performance
- **Clean Architecture** following best practices

## Project Structure

```
src/
├── app/
│   ├── core/                    # Core services
│   │   └── services/
│   │       ├── theme.service.ts      # Theme management
│   │       ├── translation.service.ts # i18n management
│   │       └── storage.service.ts     # LocalStorage wrapper
│   ├── shared/                  # Shared components
│   │   └── components/
│   │       ├── layout/          # Layout components
│   │       │   ├── main-layout/
│   │       │   ├── sidebar/
│   │       │   ├── navbar/
│   │       │   └── footer/
│   │       └── ui/              # UI components
│   │           ├── theme-toggle/
│   │           ├── language-selector/
│   │           └── loading-spinner/
│   ├── features/                # Feature modules
│   │   ├── auth/                # Authentication
│   │   │   └── components/
│   │   │       └── login/
│   │   └── dashboard/           # Dashboard
│   │       └── components/
│   │           └── home/
│   ├── app.config.ts            # App configuration
│   ├── app.routes.ts            # Main routes
│   └── app.ts                   # Root component
├── assets/
│   └── i18n/                    # Translation files
│       ├── es.json
│       └── en.json
├── styles.scss                  # Global styles
└── index.html
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm 8+
- Angular CLI 20+

### Installation

```bash
# Clone or copy the template
cd angular-starter-template

# Install dependencies
npm install

# Start development server
ng serve
```

Open http://localhost:4200

### Build for Production

```bash
ng build
```

## Customization

### Change Primary Color

Edit the CSS custom properties in `src/styles.scss`:

```scss
:root {
  --primary: #2563eb;           // Your primary color
  --primary-hover: #1d4ed8;     // Hover state
  --primary-light: #dbeafe;     // Light variant
  --primary-rgb: 37, 99, 235;   // RGB values for opacity
}
```

### Add a New Language

1. Create translation file: `src/assets/i18n/[lang].json`
2. Add language to `TranslationService`:

```typescript
readonly availableLanguages: Language[] = [
  { code: 'es', name: 'Español', flag: '🇲🇽' },
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' }, // New
];
```

### Add Menu Items

Edit `MainLayoutComponent`:

```typescript
menuSections: MenuSection[] = [
  {
    items: [
      { label: 'NAV.DASHBOARD', icon: 'bi-grid', route: '/dashboard' },
      { label: 'NAV.USERS', icon: 'bi-people', route: '/dashboard/users' }, // New
    ],
  },
];
```

## Theme Service

```typescript
// Inject service
private themeService = inject(ThemeService);

// Get current theme
themeService.theme()        // 'light' | 'dark' | 'system'
themeService.effectiveTheme() // 'light' | 'dark'
themeService.isDark()       // boolean

// Set theme
themeService.setTheme('dark');
themeService.toggleTheme();   // Toggle between light/dark
themeService.cycleTheme();    // Cycle: light -> dark -> system
```

## Translation Service

```typescript
// Inject service
private translation = inject(TranslationService);

// Get current language
translation.currentLang()   // 'es' | 'en'
translation.getCurrentLanguage() // { code, name, flag }

// Change language
translation.setLanguage('en');

// Translate in code
translation.instant('AUTH.LOGIN.TITLE')
translation.instant('VALIDATION.MIN_LENGTH', { min: 8 })
```

## Routes

```typescript
// Main routes (app.routes.ts)
{
  path: 'auth',
  loadChildren: () => import('./features/auth/auth.routes')
}
{
  path: 'dashboard',
  loadChildren: () => import('./features/dashboard/dashboard.routes')
}
```

## License

MIT License - Free for personal and commercial use.

## Credits

- [Angular](https://angular.dev)
- [Bootstrap](https://getbootstrap.com)
- [Bootstrap Icons](https://icons.getbootstrap.com)
- [ngx-translate](https://github.com/ngx-translate/core)
