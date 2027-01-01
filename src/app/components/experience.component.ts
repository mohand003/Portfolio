import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section id="experience" class="section tinted">
      <div class="container columns">
        @for (group of groups; track group.title) {
          <div>
            <h2>{{ group.title | translate }}</h2>
            @for (id of group.items; track id) {
              <article>
                <h3>{{ 'experience.items.' + id + '.role' | translate }}</h3>
                <p class="place">{{ 'experience.items.' + id + '.place' | translate }}</p>
                <p class="muted">{{ 'experience.items.' + id + '.date' | translate }}</p>
                <p class="text">{{ 'experience.items.' + id + '.text' | translate }}</p>
              </article>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .columns { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px 48px; }
    article { position: relative; margin-block-start: 32px; padding-inline-start: 44px; }
    article::before { content: ''; position: absolute; inset-block-start: 4px; inset-inline-start: 0; width: 22px; height: 22px; border-radius: 50%; background: var(--primary); box-shadow: inset 0 0 0 6px var(--pop); }
    article:not(:last-child)::after { content: ''; position: absolute; inset-block: 34px -28px; inset-inline-start: 10px; width: 2px; background: var(--line); }
    .seen::before { animation: dot 0.7s 0.2s var(--spring) backwards; }
    .seen::after { transform-origin: 50% 0; animation: grow 0.9s 0.4s ease-out backwards; }
    @keyframes dot { from { scale: 0; } }
    @keyframes grow { from { scale: 1 0; } }
    h3 { font-size: 1.375rem; line-height: 1.25; }
    .place { margin-block-start: 4px; font-weight: 600; color: var(--link); }
    .muted { color: var(--muted); }
    .text { margin-block-start: 10px; max-width: 56ch; }
    @media (max-width: 720px) { .columns { grid-template-columns: 1fr; } }
  `,
})
export class ExperienceComponent {
  readonly groups = [
    { title: 'experience.title', items: ['qnbeyond', 'adaplo', 'saiket'] },
    { title: 'experience.education', items: ['zagazig', 'route'] },
  ];
}
