import { Component, input } from '@angular/core';
import { WorkContent } from '../../core/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-work',
  imports: [SectionHeading, RevealDirective],
  template: `
    <section class="section" id="work" appReveal>
      <app-section-heading
        [kicker]="work().kicker"
        [title]="work().title"
        [intro]="work().intro"
      />
      <div class="project-grid">
        @for (project of work().projects; track project.name) {
          <a class="project" [href]="project.href" target="_blank" rel="noreferrer" appReveal>
            <small>{{ project.year }}</small>
            <h3>{{ project.name }}</h3>
            <p>{{ project.summary }}</p>
            <div class="tags">
              @for (tag of project.tags; track tag) {
                <span>{{ tag }}</span>
              }
            </div>
          </a>
        }
      </div>
    </section>
  `,
})
export class Work {
  readonly work = input.required<WorkContent>();
}
