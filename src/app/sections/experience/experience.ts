import { Component, input } from '@angular/core';
import { ExperienceContent } from '../../core/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-experience',
  imports: [SectionHeading, RevealDirective],
  template: `
    <section class="section" id="experience" appReveal>
      <app-section-heading
        [kicker]="experience().kicker"
        [title]="experience().title"
        [intro]="experience().intro"
      />
      <ol class="timeline">
        @for (role of experience().roles; track role.company + role.title + role.start) {
          <li [class.current]="role.current" appReveal>
            <div class="when">
              <span>{{ role.start }} — {{ role.end }}</span>
              <small>{{ role.location }}</small>
            </div>
            <article>
              <p class="company">{{ role.company }}</p>
              <h3>{{ role.title }}</h3>
              @if (role.stack.length) {
                <div class="tags">
                  @for (tag of role.stack; track tag) {
                    <span>{{ tag }}</span>
                  }
                </div>
              }
            </article>
          </li>
        }
      </ol>
    </section>
  `,
})
export class Experience {
  readonly experience = input.required<ExperienceContent>();
}
