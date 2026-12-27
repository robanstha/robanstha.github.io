import { Injectable, signal } from '@angular/core';

export type ThemeName = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<ThemeName>('dark');

  init(defaultTheme: ThemeName, allowToggle: boolean): void {
    const stored = allowToggle ? (localStorage.getItem('portfolio-theme') as ThemeName | null) : null;
    const next = stored === 'light' || stored === 'dark' ? stored : defaultTheme;
    this.apply(next);
  }

  toggle(): void {
    this.apply(this.theme() === 'dark' ? 'light' : 'dark');
    localStorage.setItem('portfolio-theme', this.theme());
  }

  private apply(theme: ThemeName): void {
    this.theme.set(theme);
    document.documentElement.dataset['theme'] = theme;
  }
}
