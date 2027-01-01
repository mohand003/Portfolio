import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section id="skills" class="section container">
      <h2>{{ 'skills.title' | translate }}</h2>
      <div class="grid">
        @for (group of groups; track group.id) {
          <div [class]="'tile reveal ' + group.id">
            <h3>{{ 'skills.' + group.id | translate }}</h3>
            <ul>
              @for (item of group.items; track item) { <li [style.--i]="$index"><bdi>{{ item }}</bdi></li> }
            </ul>
          </div>
        }
      </div>
      <p class="languages"><strong>{{ 'skills.languages' | translate }}:</strong> {{ 'skills.languageList' | translate }}</p>
    </section>
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 24px; margin-block-start: 36px; }
    .tile { grid-column: span 2; padding: clamp(24px, 3vw, 36px); border-radius: 32px; color: var(--ink); }
    .web { grid-column: span 4; background: var(--primary); color: var(--on-primary); }
    .mobile { background: var(--pop); }
    .styling { background: var(--surface); color: var(--text); }
    .data { grid-column: span 4; background: var(--third); }
    h3 { font-size: 1.25rem; }
    ul { display: flex; flex-wrap: wrap; gap: 6px 24px; margin: 20px 0 0; padding: 0; list-style: none; font: 700 clamp(1.25rem, 1rem + 1vw, 1.875rem) / 1.35 var(--display); letter-spacing: -0.02em; }
    .seen li { animation: pop-in 0.55s calc(0.25s + var(--i) * 0.07s) var(--spring) backwards; }
    li { transition: translate 0.25s var(--spring); }
    li:hover { translate: 0 -5px; }
    @keyframes pop-in { from { opacity: 0; scale: 0.4; } }
    .languages { margin-block-start: 24px; }
    @media (max-width: 720px) { .tile, .web, .data { grid-column: 1 / -1; } .grid { gap: 16px; } }
  `,
})
export class SkillsComponent {
  readonly groups = [
    { id: 'web', items: ['Angular', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
    { id: 'mobile', items: ['React Native', 'Expo'] },
    { id: 'styling', items: ['Tailwind', 'SCSS', 'Bootstrap'] },
    { id: 'data', items: ['RxJS', 'Node.js', 'Supabase', 'C++'] },
  ];
}
