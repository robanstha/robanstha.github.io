import { Component, input } from '@angular/core';
import { AboutContent } from '../../core/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-about',
  imports: [SectionHeading, RevealDirective],
  template: `
    <section class="section" id="about" appReveal>
      <app-section-heading [kicker]="about().kicker" [title]="about().title" />
      <div class="about-grid">
        <div class="copy">
          @for (paragraph of about().paragraphs; track paragraph) {
            <p>{{ paragraph }}</p>
          }
        </div>
        <div class="principles">
          @for (principle of about().principles; track principle.title) {
            <article appReveal>
              <h3>{{ principle.title }}</h3>
              <p>{{ principle.body }}</p>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class About {
  readonly about = input.required<AboutContent>();
}
