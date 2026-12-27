import { Component, HostListener, OnInit, inject, signal } from '@angular/core';
import { AnalyticsService } from './core/services/analytics.service';
import { PortfolioService } from './core/services/portfolio.service';
import { ThemeService } from './core/services/theme.service';
import { SiteFooter } from './layout/site-footer/site-footer';
import { SiteHeader } from './layout/site-header/site-header';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Education } from './sections/education/education';
import { Experience } from './sections/experience/experience';
import { Hero } from './sections/hero/hero';
import { Recommendations } from './sections/recommendations/recommendations';
import { Skills } from './sections/skills/skills';
import { Work } from './sections/work/work';

@Component({
  selector: 'app-root',
  imports: [
    SiteHeader,
    SiteFooter,
    Hero,
    About,
    Experience,
    Skills,
    Work,
    Education,
    Recommendations,
    Contact,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  readonly portfolio = inject(PortfolioService);
  readonly theme = inject(ThemeService);
  readonly analytics = inject(AnalyticsService);
  readonly progress = signal(0);

  async ngOnInit(): Promise<void> {
    await this.portfolio.load();
    const content = this.portfolio.content();
    if (content) {
      this.theme.init(content.site.theme.default, content.site.theme.allowToggle);
      this.analytics.init(content.site.analytics);
    }
    this.updateProgress();
  }

  @HostListener('window:scroll')
  updateProgress(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? (window.scrollY / max) * 100 : 0);
    document.documentElement.style.setProperty('--scroll-progress', `${this.progress()}%`);
  }
}
