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
          <h1>{{ 'hero.name' | translate }}</h1>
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

    .stage { position: relative; width: 100%; max-width: 540px; aspect-ratio: 1 / 1.1; margin-inline: auto; }
    .stage > * { position: absolute; }
    .disc { inset-block-start: 0; inset-inline-end: -14%; width: 62%; aspect-ratio: 1; border-radius: 50%; background: var(--third); animation: pop 0.7s 0.1s both var(--spring); }
    .block { inset-block: 9% 9%; inset-inline: 16% 20%; border-radius: 36px; background: var(--pop); rotate: -7deg; animation: pop 0.7s both var(--spring); }
    .photo { inset-block-start: 6%; inset-inline-start: 18%; width: 62%; height: 84%; object-fit: cover; object-position: 50% 0; border-radius: 32px; animation: rise 0.7s 0.15s both var(--spring); }
    .browser { inset-block-end: 3%; inset-inline-start: -4%; width: 54%; padding: 20px 6px 6px; border-radius: 16px; background: var(--ink); box-shadow: 0 24px 50px rgb(0 0 0 / 0.32); animation: rise 0.7s 0.35s both var(--spring); }
    .browser::before { content: ''; position: absolute; top: 7px; left: 12px; width: 6px; height: 6px; border-radius: 50%; background: var(--third); box-shadow: 11px 0 var(--pop), 22px 0 #fff; }
    .browser img { border-radius: 10px; }
    .phone { inset-block-end: 11%; inset-inline-end: -1%; width: 27%; aspect-ratio: 9 / 18.5; padding: 6px; border-radius: 26px; background: var(--ink); box-shadow: 0 24px 50px rgb(0 0 0 / 0.32); animation: rise 0.7s 0.5s both var(--spring); }
    .phone img { width: 100%; height: 100%; object-fit: cover; border-radius: 20px; }
    @keyframes pop { from { scale: 0.8; } }
    @keyframes rise { from { translate: 0 50px; } }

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
export class HeroComponent {}
