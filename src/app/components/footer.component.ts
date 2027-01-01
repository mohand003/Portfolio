import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { LogoComponent } from './logo.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [TranslateModule, LogoComponent],
  template: `
    <footer>
      <div class="container">
        <p><app-logo />© {{ year }} {{ 'hero.name' | translate }}</p>
        <a href="#main">{{ 'footer.top' | translate }}</a>
      </div>
    </footer>
  `,
  styles: `
    .container { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 24px; padding-block: 28px; }
    p { display: flex; align-items: center; gap: 12px; color: var(--muted); }
    a { padding-block: 8px; }
  `,
})
export class FooterComponent {
  readonly year = new Date().getFullYear();
}
