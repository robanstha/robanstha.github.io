import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  template: `
    <header class="section-heading">
      <p class="kicker">{{ kicker() }}</p>
      <h2>{{ title() }}</h2>
      @if (intro()) {
        <p class="intro">{{ intro() }}</p>
      }
    </header>
  `,
})
export class SectionHeading {
  readonly kicker = input.required<string>();
  readonly title = input.required<string>();
  readonly intro = input<string>('');
}
