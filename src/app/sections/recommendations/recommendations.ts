import { Component, input } from '@angular/core';
import { RecommendationsContent } from '../../core/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-recommendations',
  imports: [SectionHeading, RevealDirective],
  template: `
    <section class="section" id="recommendations" appReveal>
      <app-section-heading
        [kicker]="recommendations().kicker"
        [title]="recommendations().title"
      />
      <div class="quote-grid">
        @for (item of recommendations().items; track item.name) {
          <blockquote appReveal>
            <p>“{{ item.quote }}”</p>
            <footer>
              <strong>{{ item.name }}</strong>
              <span>{{ item.role }}</span>
            </footer>
          </blockquote>
        }
      </div>
    </section>
  `,
})
export class Recommendations {
  readonly recommendations = input.required<RecommendationsContent>();
}
