import { Component, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { COLORS, ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-color-picker',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <div role="group" [attr.aria-label]="'color.label' | translate">
      @for (color of colors; track color) {
        <button
          type="button"
          [class]="color"
          [attr.aria-pressed]="theme.color() === color"
          [attr.aria-label]="'color.' + color | translate"
          (click)="theme.setColor(color, $event)"
        ></button>
      }
    </div>
  `,
  styles: `
    div { display: flex; }
    button { position: relative; width: 34px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer; }
    button::before { content: ''; position: absolute; inset: 50% auto auto 50%; width: 20px; height: 20px; border-radius: 50%; background: var(--dot); translate: -50% -50%; transition: scale 0.2s; }
    button:hover::before { scale: 1.2; }
    button[aria-pressed='true']::before { box-shadow: 0 0 0 3px var(--ring-gap, var(--bg)), 0 0 0 5px var(--ring, var(--text)); }
    .blue { --dot: linear-gradient(135deg, #2747ff 50%, #ffd23f 50%); }
    .red { --dot: linear-gradient(135deg, #d6361d 50%, #9ad8ff 50%); }
    .green { --dot: linear-gradient(135deg, #00775a 50%, #c9f26b 50%); }
    .purple { --dot: linear-gradient(135deg, #6d28e0 50%, #ffb84d 50%); }
  `,
})
export class ColorPickerComponent {
  readonly theme = inject(ThemeService);
  readonly colors = COLORS;
}
