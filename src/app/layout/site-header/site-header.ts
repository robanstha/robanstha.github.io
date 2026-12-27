import { afterNextRender, Component, HostListener, input, output, signal } from '@angular/core';
import { NavItem, ProfileContent } from '../../core/models/portfolio.model';
import { ThemeName } from '../../core/services/theme.service';

@Component({
  selector: 'app-site-header',
  templateUrl: './site-header.html',
  styleUrl: './site-header.scss',
})
export class SiteHeader {
  readonly profile = input.required<ProfileContent>();
  readonly nav = input.required<NavItem[]>();
  readonly theme = input.required<ThemeName>();
  readonly allowToggle = input(true);
  readonly themeToggle = output<void>();
  readonly menuOpen = signal(false);
  readonly scrolled = signal(false);
  readonly activeId = signal('');

  constructor() {
    afterNextRender(() => this.onScroll());
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 12);
    this.updateActive();
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  private updateActive(): void {
    const ids = this.nav().map((item) => item.id);
    let current = '';
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 240) {
        current = id;
      }
    }
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
    if (atBottom && ids.length) {
      current = ids[ids.length - 1];
    }
    this.activeId.set(current);
  }
}
