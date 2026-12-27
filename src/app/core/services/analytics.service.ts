import { Injectable } from '@angular/core';
import { AnalyticsContent } from '../models/portfolio.model';

const GA_ID = /^G-[A-Z0-9]+$/i;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private measurementId = '';
  private started = false;

  init(config?: AnalyticsContent): void {
    const measurementId = config?.measurementId?.trim() ?? '';
    if (!config || config.provider !== 'google' || !GA_ID.test(measurementId)) {
      return;
    }
    if (!config.trackLocal && this.isLocalHost()) {
      return;
    }

    this.measurementId = measurementId;
    this.loadGoogleTag(measurementId);
    this.trackPageView();
    window.addEventListener('hashchange', () => this.trackPageView());
  }

  private loadGoogleTag(measurementId: string): void {
    if (this.started) {
      return;
    }
    this.started = true;

    window.dataLayer = window.dataLayer || [];
    // gtag.js only treats a real Arguments object as a command. A rest-args
    // array looks the same in the console, but Google silently ignores it.
    window.gtag = function gtag(..._args: unknown[]): void {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { send_page_view: false });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  private trackPageView(): void {
    if (!this.measurementId || typeof window.gtag !== 'function') {
      return;
    }
    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: `${window.location.pathname}${window.location.hash}`,
    });
  }

  private isLocalHost(): boolean {
    return ['localhost', '127.0.0.1'].includes(window.location.hostname);
  }
}
