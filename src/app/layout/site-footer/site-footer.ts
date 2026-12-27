import { Component, input } from '@angular/core';
import { FooterContent, ProfileContent } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="site-footer">
      <p>© {{ year }} {{ footer().copyright }}</p>
      <p class="note">{{ footer().note }}</p>
      <div class="links">
        @for (social of profile().socials; track social.href) {
          <a [href]="social.href" target="_blank" rel="noreferrer">{{ social.label }}</a>
        }
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      display: grid;
      gap: 0.6rem;
      padding: 2.5rem 6vw 3rem;
      border-top: 1px solid var(--line);
      color: var(--muted);
    }
    .links {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    a {
      color: var(--ink);
    }
  `,
})
export class SiteFooter {
  readonly profile = input.required<ProfileContent>();
  readonly footer = input.required<FooterContent>();
  readonly year = new Date().getFullYear();
}
