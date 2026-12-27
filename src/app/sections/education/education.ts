import { Component, input } from '@angular/core';
import { EducationContent } from '../../core/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-education',
  imports: [SectionHeading, RevealDirective],
  template: `
    <section class="section" id="education" appReveal>
      <app-section-heading [kicker]="education().kicker" [title]="education().title" />
      <div class="edu-grid">
        <div>
          @for (school of education().schools; track school.school) {
            <article class="edu-card" appReveal>
              <p class="company">{{ school.years }}</p>
              <h3>{{ school.credential }}</h3>
              <p>{{ school.school }} · {{ school.location }}</p>
              <p>{{ school.detail }}</p>
            </article>
          }
        </div>
        <div>
          <h3>Certificates</h3>
          <ul class="plain-list">
            @for (cert of education().certificates; track cert.name) {
              <li>
                <strong>{{ cert.name }}</strong>
                <span>{{ cert.issuer }} · {{ cert.date }}</span>
              </li>
            }
          </ul>
          <h3>Languages</h3>
          <div class="tags">
            @for (language of education().languages; track language) {
              <span>{{ language }}</span>
            }
          </div>
          <h3>Volunteer</h3>
          @for (item of education().volunteer; track item.org) {
            <p>{{ item.role }} · {{ item.org }} · {{ item.years }}</p>
          }
        </div>
      </div>
    </section>
  `,
})
export class Education {
  readonly education = input.required<EducationContent>();
}
