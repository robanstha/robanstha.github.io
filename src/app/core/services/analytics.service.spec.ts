import { TestBed } from '@angular/core/testing';
import { AnalyticsService } from './analytics.service';

describe('AnalyticsService', () => {
  let service: AnalyticsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnalyticsService);
    window.dataLayer = [];
    document.head.querySelectorAll('script[src*="googletagmanager.com"]').forEach((node) => node.remove());
  });

  it('does not load Google Analytics without a measurement ID', () => {
    service.init({ provider: 'google', measurementId: '', trackLocal: true });
    expect(document.head.querySelector('script[src*="googletagmanager.com"]')).toBeNull();
  });

  it('does not load Google Analytics on localhost unless trackLocal is enabled', () => {
    service.init({ provider: 'google', measurementId: 'G-TEST1234', trackLocal: false });
    expect(document.head.querySelector('script[src*="googletagmanager.com"]')).toBeNull();
  });

  it('pushes Arguments objects so Google Analytics can send hits', () => {
    service.init({ provider: 'google', measurementId: 'G-TEST1234', trackLocal: true });
    expect(window.dataLayer.length).toBeGreaterThan(0);
    expect(Object.prototype.toString.call(window.dataLayer[0])).toBe('[object Arguments]');
  });
});
