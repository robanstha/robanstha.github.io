import { Component, input } from '@angular/core';
import { ContactContent, ProfileContent } from '../../core/models/portfolio.model';
import { RevealDirective } from '../../shared/reveal/reveal.directive';
import { SectionHeading } from '../../shared/section-heading/section-heading';

@Component({
  selector: 'app-contact',
  imports: [SectionHeading, RevealDirective],
  template: `
    <section class="section contact" id="contact" appReveal>
      <app-section-heading [kicker]="contact().kicker" [title]="contact().title" />
      <p class="lede">{{ contact().body }}</p>
      <a class="btn primary" [href]="'mailto:' + profile().email">{{ contact().ctaLabel }}</a>
      <ul class="contact-list">
        <li>
          <span>Email</span>
          <a [href]="'mailto:' + profile().email">{{ profile().email }}</a>
        </li>
        @if (profile().showPhone) {
          <li>
            <span>Phone</span>
            <a [href]="'tel:' + profile().phone">{{ profile().phone }}</a>
          </li>
        }
        <li>
          <span>Location</span>
          <strong>{{ profile().location }}</strong>
        </li>
      </ul>
    </section>
  `,
})
export class Contact {
  readonly contact = input.required<ContactContent>();
  readonly profile = input.required<ProfileContent>();
}
