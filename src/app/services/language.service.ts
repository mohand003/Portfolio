import { Injectable, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';

export type Language = 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly title = inject(Title);

  /** index.html sets the first language before paint, so read it from there. */
  readonly current = signal<Language>(document.documentElement.lang === 'ar' ? 'ar' : 'en');

  constructor() {
    this.apply(this.current());
  }

  toggle(): void {
    const next: Language = this.current() === 'en' ? 'ar' : 'en';
    this.current.set(next);
    localStorage.setItem('language', next);
    this.apply(next);
  }

  private apply(language: Language): void {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    this.translate.use(language).subscribe(() => {
      this.title.setTitle(this.translate.instant('meta.title'));
    });
  }
}
