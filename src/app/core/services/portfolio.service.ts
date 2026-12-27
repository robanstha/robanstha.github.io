import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { PortfolioContent } from '../models/portfolio.model';

@Injectable({ providedIn: 'root' })
export class PortfolioService {
  private readonly http = inject(HttpClient);
  readonly content = signal<PortfolioContent | null>(null);
  readonly error = signal<string | null>(null);

  async load(): Promise<void> {
    try {
      const content = await firstValueFrom(
        this.http.get<PortfolioContent>('content/portfolio.json'),
      );
      this.content.set(content);
      this.applyDocumentMeta(content);
    } catch {
      this.error.set('Portfolio content could not be loaded. Run make content and refresh.');
    }
  }

  private applyDocumentMeta(content: PortfolioContent): void {
    document.title = `${content.site.title} · ${content.site.tagline}`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', content.site.description);
  }
}
