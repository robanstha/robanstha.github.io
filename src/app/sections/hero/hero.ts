import { Component, input } from '@angular/core';
import { HeroContent, ProfileContent } from '../../core/models/portfolio.model';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly profile = input.required<ProfileContent>();
  readonly hero = input.required<HeroContent>();
}
