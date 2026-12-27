import { Component, input } from '@angular/core';
import { SkillsContent } from '../../core/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-skills',
  imports: [SectionHeading, RevealDirective],
  template: `
    <section class="section" id="skills" appReveal>
      <app-section-heading [kicker]="skills().kicker" [title]="skills().title" />
      <div class="skill-grid">
        @for (group of skills().groups; track group.name) {
          <article appReveal>
            <h3>{{ group.name }}</h3>
            <div class="tags">
              @for (item of group.items; track item) {
                <span>{{ item }}</span>
              }
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class Skills {
  readonly skills = input.required<SkillsContent>();
}
