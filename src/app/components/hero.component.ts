import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { ColorPickerComponent } from './color-picker.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [TranslateModule, ColorPickerComponent],
  template: `
    <section class="panel">
      <div class="container hero">
        <div class="copy">
          <app-color-picker />
          <p class="role">{{ 'hero.role' | translate }}</p>
          <h1>
            @for (word of ('hero.name' | translate).split(' '); track word) {<span [style.--i]="$index">{{ word }}</span>&ngsp;}
          </h1>
          <p class="text">{{ 'hero.text' | translate }}</p>
          <div class="actions">
            <a class="button pop" href="#projects">{{ 'hero.work' | translate }}</a>
            <a class="button ghost" href="assets/Mohanad_CV.pdf" download="Mohanad_CV.pdf">{{ 'hero.cv' | translate }}</a>
          </div>
          <p class="facts">
            {{ 'hero.location' | translate }}<br />
            {{ 'hero.availability' | translate }}
          </p>
        </div>

        <div class="stage">
          <div class="disc"></div>
          <div class="block"></div>
          <img class="photo" src="assets/profile.jpg" width="800" height="1280" fetchpriority="high" [alt]="'hero.photo' | translate" />
          <div class="browser" aria-hidden="true"><img src="assets/projects/msh-suits.jpg" width="1280" height="799" alt="" /></div>
          <div class="phone" aria-hidden="true"><img src="https://res.cloudinary.com/df9rcxvpg/image/upload/v1774437826/MMH-Background.png" width="483" height="469" alt="" /></div>
        </div>
      </div>
    </section>

    <div class="strip" aria-hidden="true">
      <p>@for (name of strip; track $index) {<span>{{ name }}</span>}</p>
    </div>
  `,
  styles: `
    .panel { margin-inline: clamp(0px, 1.4vw, 20px); border-radius: clamp(0px, 3vw, 40px); background: var(--primary); color: var(--on-primary); overflow: hidden; }
    .hero { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 40px; align-items: center; min-height: min(780px, calc(100svh - 96px)); padding-block: 56px; }
    app-color-picker { display: none; --ring: var(--on-primary); --ring-gap: var(--primary); margin-block-end: 16px; margin-inline-start: -7px; }
    .role { display: inline-block; padding: 8px 18px; border-radius: 30px; background: var(--third); color: var(--ink); font-weight: 600; }
    h1 { margin-block-start: 22px; font-size: clamp(2.6rem, 1.2rem + 4.6vw, 5rem); font-weight: 800; line-height: 1.02; letter-spacing: -0.035em; text-wrap: wrap; }
    .text { margin-block-start: 24px; max-width: 50ch; font-size: 1.125rem; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; margin-block-start: 30px; }
    .ghost { border-color: var(--on-primary); color: var(--on-primary); }
    .ghost:hover { background: var(--on-primary); color: var(--primary); }
    .facts { margin-block-start: 28px; }

    .role, h1 span, .text, .actions, .facts { animation: up 0.8s var(--spring) backwards; }
    h1 span { display: inline-block; animation: word 0.9s calc(0.1s + var(--i) * 0.12s) var(--spring) backwards; transform-origin: 0 100%; }
    .text { animation-delay: 0.45s; }
    .actions { animation-delay: 0.55s; }
    .facts { animation-delay: 0.65s; }
    @keyframes up { from { opacity: 0; translate: 0 30px; } }
    @keyframes word { from { opacity: 0; translate: 0 70px; rotate: 6deg; } }

    .strip { overflow: clip; padding-block: 28px 0; }
    .strip p { display: flex; gap: 40px; width: max-content; font: 800 clamp(2rem, 1.2rem + 3vw, 3.75rem) / 1.3 var(--display); letter-spacing: -0.03em; white-space: nowrap; translate: calc(var(--scroll, 0) * -0.6px) 0; }
    .strip span:nth-child(3n + 1) { color: var(--link); }
    .strip span:nth-child(3n + 2) { padding-inline: 24px; border-radius: 40px; background: var(--pop); color: var(--ink); }
    .strip span:nth-child(3n) { padding-inline: 24px; border-radius: 40px; background: var(--third); color: var(--ink); }
    :host-context([dir='rtl']) .strip p { translate: calc(var(--scroll, 0) * 0.6px) 0; }

    .stage { position: relative; width: 100%; max-width: 540px; aspect-ratio: 1 / 1.1; margin-inline: auto; }
    .stage > * { position: absolute; translate: calc(var(--x, 0) * var(--depth, 0) * 1px) calc(var(--y, 0) * var(--depth, 0) * 1px); transition: translate 0.4s ease-out; }
    .disc { inset-block-start: 0; inset-inline-end: -14%; width: 62%; aspect-ratio: 1; border-radius: 50%; background: var(--third); --depth: -50; animation: pop 0.8s 0.2s backwards var(--spring), float 7s ease-in-out infinite alternate; }
    .block { inset-block: 9% 9%; inset-inline: 16% 20%; border-radius: 36px; background: var(--pop); rotate: -7deg; --depth: -24; animation: spin-in 0.9s 0.1s backwards var(--spring); }
    .photo { inset-block-start: 6%; inset-inline-start: 18%; width: 62%; height: 84%; object-fit: cover; object-position: 50% 0; border-radius: 32px; --depth: 10; animation: rise 0.9s 0.25s backwards var(--spring); }
    .browser { inset-block-end: 3%; inset-inline-start: -4%; width: 54%; padding: 20px 6px 6px; border-radius: 16px; background: var(--ink); box-shadow: 0 24px 50px rgb(0 0 0 / 0.32); --depth: 46; animation: rise 0.9s 0.5s backwards var(--spring), float 5s -1s ease-in-out infinite alternate; }
    .browser::before { content: ''; position: absolute; top: 7px; left: 12px; width: 6px; height: 6px; border-radius: 50%; background: var(--third); box-shadow: 11px 0 var(--pop), 22px 0 #fff; }
    .browser img { border-radius: 10px; }
    .phone { inset-block-end: 11%; inset-inline-end: -1%; width: 27%; aspect-ratio: 9 / 18.5; padding: 6px; border-radius: 26px; background: var(--ink); box-shadow: 0 24px 50px rgb(0 0 0 / 0.32); --depth: 70; animation: rise 0.9s 0.65s backwards var(--spring), float 4s -3s ease-in-out infinite alternate-reverse; }
    .phone img { width: 100%; height: 100%; object-fit: cover; border-radius: 20px; }
    @keyframes pop { from { scale: 0; } }
    @keyframes spin-in { from { scale: 0.5; rotate: 40deg; } }
    @keyframes float { from { transform: translateY(-9px); } to { transform: translateY(9px); } }
    @keyframes rise { from { opacity: 0; translate: 0 140px; } }

    @media (max-width: 860px) {
      .hero { grid-template-columns: 1fr; gap: 48px; padding-block: 36px 48px; }
      .stage { max-width: 440px; width: 88%; }
    }
    @media (max-width: 620px) {
      app-color-picker { display: block; }
      .role { padding-inline: 14px; font-size: 0.9rem; }
    }
  `,
})
export class HeroComponent {
  private readonly tech = ['Angular', 'React', 'React Native', 'TypeScript', 'Next.js', 'Expo'];
  /** Repeated so the strip stays full as it moves with the scroll. */
  readonly strip = [...this.tech, ...this.tech, ...this.tech];
}
