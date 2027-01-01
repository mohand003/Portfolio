import { Component, HostListener, inject, signal } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LanguageService } from '../services/language.service';
import { ThemeService } from '../services/theme.service';
import { ColorPickerComponent } from './color-picker.component';
import { LogoComponent } from './logo.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TranslateModule, ColorPickerComponent, LogoComponent],
  template: `
    <header>
      <div class="container bar">
        <a class="brand" href="#main" (click)="menuOpen.set(false)"><app-logo />{{ 'nav.brand' | translate }}</a>

        <nav id="site-nav" [class.open]="menuOpen()">
          @for (link of links; track link) {
            <a [href]="'#' + link" (click)="menuOpen.set(false)">{{ 'nav.' + link | translate }}</a>
          }
        </nav>

        <div class="controls">
          <app-color-picker />
          <button
            type="button"
            class="language"
            [attr.lang]="language.current() === 'en' ? 'ar' : 'en'"
            (click)="language.toggle()"
          >
            {{ language.current() === 'en' ? 'العربية' : 'English' }}
          </button>
          <button
            type="button"
            class="icon"
            [attr.aria-label]="(theme.isDark() ? 'nav.toLight' : 'nav.toDark') | translate"
            (click)="theme.toggleDark($event)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              @if (theme.isDark()) {
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
              } @else {
                <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" />
              }
            </svg>
          </button>
          <button
            type="button"
            class="icon menu"
            aria-controls="site-nav"
            [attr.aria-expanded]="menuOpen()"
            [attr.aria-label]="(menuOpen() ? 'nav.close' : 'nav.menu') | translate"
            (click)="menuOpen.set(!menuOpen())"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path [attr.d]="menuOpen() ? 'M6 6l12 12M18 6 6 18' : 'M4 8h16M4 16h16'" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    :host { position: sticky; top: 0; z-index: 10; display: block; }
    header { background: var(--bg); }
    .bar { display: flex; align-items: center; gap: 24px; min-height: 76px; }
    .brand { display: flex; align-items: center; gap: 12px; font: 800 1.375rem/1.3 var(--display); color: var(--text); text-decoration: none; margin-inline-end: auto; }
    nav { display: flex; gap: 28px; }
    nav a { color: var(--text); font-weight: 500; text-decoration: none; padding-block: 10px; }
    nav a { background: linear-gradient(currentColor, currentColor) 0 calc(100% - 6px) / 0 2px no-repeat; transition: background-size 0.3s, color 0.2s; }
    nav a:hover { color: var(--link); background-size: 100% 2px; }
    .controls { display: flex; align-items: center; gap: 4px; }
    .controls > button { min-height: 44px; border: 0; border-radius: 22px; background: none; color: var(--text); cursor: pointer; }
    .controls > button:hover { background: var(--surface); }
    .language { padding-inline: 12px; font-weight: 500; }
    .icon { display: grid; place-items: center; width: 44px; }
    svg { width: 22px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .menu.icon { display: none; }
    @media (max-width: 980px) {
      .bar { gap: 8px; }
      .menu.icon { display: grid; }
      nav { display: none; }
      nav.open {
        position: absolute; inset-inline: 0; top: 100%;
        display: grid; gap: 0; padding: 8px var(--gutter) 20px;
        background: var(--bg); border-block-end: 1px solid var(--line);
      }
      nav a { padding-block: 14px; font-size: 1.125rem; }
    }
    @media (max-width: 620px) { app-color-picker { display: none; } }
  `,
})
export class HeaderComponent {
  readonly language = inject(LanguageService);
  readonly theme = inject(ThemeService);
  readonly menuOpen = signal(false);
  readonly links = ['projects', 'experience', 'skills', 'contact'];

  @HostListener('document:keydown.escape')
  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
