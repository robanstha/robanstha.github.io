import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

const content = {
  site: {
    title: 'Roban Shrestha',
    tagline: 'Senior Software Engineer',
    description: 'Portfolio',
    url: 'https://robanstha.github.io',
    locale: 'en',
    theme: { default: 'dark', allowToggle: true },
  },
  profile: {
    name: 'Roban Shrestha',
    firstName: 'Roban',
    lastName: 'Shrestha',
    initials: 'RS',
    role: 'Senior Software Engineer',
    headline: 'Platform engineer',
    location: 'Minneapolis',
    availability: 'Open to conversations',
    email: 'robanstha@gmail.com',
    phone: '',
    showPhone: false,
    photo: '',
    resumeUrl: '',
    socials: [],
  },
  nav: [{ id: 'about', label: 'About' }],
  hero: {
    eyebrow: 'Hello',
    primaryCta: { label: 'Experience', href: '#experience' },
    secondaryCta: { label: 'Contact', href: '#contact' },
    stats: [],
  },
  about: { kicker: 'About', title: 'About', paragraphs: [], principles: [] },
  experience: { kicker: 'Experience', title: 'Experience', intro: '', roles: [] },
  skills: { kicker: 'Skills', title: 'Skills', groups: [] },
  work: { kicker: 'Work', title: 'Work', intro: '', projects: [] },
  education: {
    kicker: 'Education',
    title: 'Education',
    schools: [],
    certificates: [],
    languages: [],
    volunteer: [],
  },
  recommendations: { kicker: 'Notes', title: 'Notes', items: [] },
  contact: { kicker: 'Contact', title: 'Contact', body: '', ctaLabel: 'Email' },
  footer: { note: '', copyright: 'Roban Shrestha' },
};

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the profile name from YAML-backed content', async () => {
    const fixture = TestBed.createComponent(App);
    const http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne('content/portfolio.json').flush(content);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Roban');
    http.verify();
  });
});
