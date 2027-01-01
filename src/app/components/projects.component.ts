import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

interface App {
  id: 'ezbank' | 'heroes' | 'luton' | 'his';
  tech: string[];
}

interface Website {
  id: string;
  tech: string[];
  image: string;
  live: string;
  code?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [TranslateModule],
  template: `
    <section id="projects" class="section container">
      <h2>{{ 'projects.title' | translate }}</h2>

      <h3>{{ 'projects.apps' | translate }}</h3>
      <div class="apps">
        @for (app of apps; track app.id) {
          <article [class]="'app reveal ' + app.id">
            <div class="copy">
              <h4>{{ 'projects.items.' + app.id + '.name' | translate }}</h4>
              <p class="type">{{ 'projects.items.' + app.id + '.type' | translate }}</p>
              <p>{{ 'projects.items.' + app.id + '.date' | translate }}</p>
              <ul class="points">
                @for (point of $any('projects.items.' + app.id + '.points' | translate); track point) { <li>{{ point }}</li> }
              </ul>
              <ul class="tech">@for (name of app.tech; track name) { <li [style.--i]="$index">{{ name }}</li> }</ul>
            </div>
            <div class="art" aria-hidden="true">
              @switch (app.id) {
                @case ('ezbank') {
                  <div class="card under"></div>
                  <div class="card"><b></b><i></i><i></i></div>
                }
                @case ('heroes') {
                  <div class="phone back"><i style="--i: 0"></i><i style="--i: 1"></i><i style="--i: 2"></i><i style="--i: 3"></i></div>
                  <div class="phone"><img src="https://res.cloudinary.com/df9rcxvpg/image/upload/v1774437826/MMH-Background.png" width="483" height="469" loading="lazy" alt="" /></div>
                }
                @case ('luton') {
                  <svg viewBox="0 0 400 170">
                    <g fill="var(--ink)"><path d="M10 64 75 26l65 38v96H10z" /><path d="M260 64l65-38 65 38v96H260z" /></g>
                    <g fill="var(--primary)"><rect x="30" y="118" width="38" height="42" rx="4" /><rect x="280" y="118" width="38" height="42" rx="4" /></g>
                    <g fill="#fff"><rect x="76" y="118" width="38" height="42" rx="4" /><rect x="30" y="76" width="38" height="36" rx="4" /><rect x="326" y="118" width="38" height="42" rx="4" /></g>
                    <path d="M150 142h98" stroke="var(--ink)" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" />
                    <rect class="box" x="150" y="98" width="34" height="34" rx="4" fill="var(--primary)" />
                  </svg>
                }
                @case ('his') {
                  <svg viewBox="0 0 400 170">
                    <g stroke="var(--ink)" stroke-width="7" stroke-linecap="round"><path d="M14 8v156M386 8v156M14 82h372M14 160h372" /></g>
                    <g fill="var(--primary)"><rect x="34" y="30" width="48" height="48" rx="6" /><rect x="222" y="108" width="74" height="48" rx="6" /><rect x="306" y="16" width="56" height="62" rx="6" /></g>
                    <g fill="#fff"><rect x="92" y="44" width="70" height="34" rx="6" /><rect x="34" y="96" width="62" height="60" rx="6" /><rect x="306" y="120" width="56" height="36" rx="6" /></g>
                    <g fill="var(--ink)"><rect x="172" y="22" width="44" height="56" rx="6" /><rect x="106" y="112" width="106" height="44" rx="6" /><rect x="226" y="46" width="66" height="32" rx="6" /></g>
                  </svg>
                }
              }
            </div>
          </article>
        }
      </div>

      <h3>{{ 'projects.sites' | translate }}</h3>
      <div class="sites">
        @for (site of sites; track site.id) {
          @let name = 'projects.items.' + site.id + '.name' | translate;
          <article class="site reveal">
            <a class="shot" [href]="site.live" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">
              <span class="browser"><img [src]="site.image" width="1280" height="799" loading="lazy" alt="" /></span>
            </a>
            <h4>{{ name }}</h4>
            <p class="type">{{ 'projects.items.' + site.id + '.type' | translate }}</p>
            <p class="muted">{{ 'projects.items.' + site.id + '.date' | translate }}</p>
            <p class="about">{{ 'projects.items.' + site.id + '.text' | translate }}</p>
            <ul class="tech">@for (item of site.tech; track item) { <li [style.--i]="$index">{{ item }}</li> }</ul>
            <p class="links">
              <a class="button primary" [href]="site.live" target="_blank" rel="noopener" [attr.aria-label]="('projects.live' | translate) + ': ' + name">{{ 'projects.live' | translate }}</a>
              @if (site.code) {
                <a class="button" [href]="site.code" target="_blank" rel="noopener" [attr.aria-label]="('projects.code' | translate) + ': ' + name">{{ 'projects.code' | translate }}</a>
              }
            </p>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    h3 { margin-block: 36px 24px; font-size: 1.5rem; }
    h4 { font-size: clamp(1.5rem, 1.3rem + 0.8vw, 2rem); line-height: 1.15; letter-spacing: -0.02em; }
    .type { margin-block-start: 8px; font-weight: 600; }
    .muted { color: var(--muted); }

    .apps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; margin-block-end: 72px; }
    .app { display: flex; flex-direction: column; border-radius: 32px; overflow: hidden; color: var(--ink); }
    .app .copy { padding: clamp(24px, 3.4vw, 44px); }
    .heroes { grid-column: 1 / -1; flex-direction: row; background: var(--primary); color: var(--on-primary); }
    .ezbank { grid-column: 1 / -1; flex-direction: row; background: var(--pop); }
    .ezbank .copy { flex: 1.3; }
    .ezbank .art { flex: 1; display: grid; place-items: center; margin: 0; padding: 48px 40px; }
    .card { grid-area: 1 / 1; display: grid; grid-template-columns: 1fr 1fr; align-content: space-between; width: min(100%, 300px); aspect-ratio: 1.586; padding: 26px; border-radius: 22px; background: var(--ink); rotate: -6deg; translate: 0 14px; transition: rotate 0.5s var(--spring), translate 0.5s var(--spring); }
    .under { background: var(--primary); rotate: 8deg; translate: 0 -14px; }
    .card b { grid-column: 1 / -1; width: 46px; height: 34px; border-radius: 8px; background: var(--pop); }
    .card i { height: 12px; border-radius: 6px; background: #fff; }
    .card i:last-child { justify-self: end; width: 44px; background: var(--third); }
    .ezbank:hover .card { rotate: -2deg; translate: 0 26px; }
    .ezbank:hover .under { rotate: 12deg; translate: 0 -24px; }
    .luton { background: var(--third); }
    .his { background: var(--pop); }
    .points { display: grid; gap: 10px; margin: 22px 0 0; padding-inline-start: 20px; max-width: 56ch; }
    .tech { display: flex; flex-wrap: wrap; gap: 8px; margin: 22px 0 0; padding: 0; list-style: none; }
    .tech li { padding: 5px 13px; border: 1.5px solid currentColor; border-radius: 20px; font-size: 0.875rem; font-weight: 500; }

    .art { margin-block-start: auto; padding: 0 clamp(24px, 3.4vw, 44px) 36px; }
    .art svg { display: block; width: 100%; }
    .heroes .copy { flex: 1.3; }
    .heroes .art { position: relative; flex: 1; min-height: 400px; margin: 0; padding: 0; }
    .phone { position: absolute; inset-block-start: 48px; inset-inline-start: 34%; width: 210px; height: 430px; padding: 9px; border-radius: 40px; background: var(--ink); rotate: 6deg; transition: rotate 0.5s var(--spring), translate 0.5s var(--spring); }
    .phone img { width: 100%; height: 100%; object-fit: cover; border-radius: 32px; }
    .back { inset-block-start: 84px; inset-inline-start: 2%; rotate: -8deg; display: grid; align-content: start; gap: 12px; padding: 52px 20px; background: var(--ink); }
    .back i { height: 46px; border-radius: 14px; background: var(--third); }
    .back i:nth-child(2) { background: var(--pop); }
    .back i:nth-child(3) { background: #fff; }
    .heroes:hover .phone { rotate: 2deg; translate: 0 -10px; }
    .heroes:hover .back { rotate: -12deg; }
    .tech li { transition: background-color 0.2s, color 0.2s; }
    .seen .tech li { animation: pop-in 0.5s var(--spring) backwards; animation-delay: calc(0.4s + var(--i) * 0.09s); }
    .seen .card { animation: deal 1s 0.25s var(--spring) backwards; }
    .seen .phone { animation: phone-up 1s 0.35s var(--spring) backwards; }
    .seen .back { animation-delay: 0.2s; }
    .seen .back i { animation: pop-in 0.5s calc(0.6s + var(--i) * 0.12s) var(--spring) backwards; }
    .his svg rect { transform-box: fill-box; transform-origin: 50% 100%; }
    .his.seen svg rect { animation: drop 0.6s var(--spring) backwards; animation-delay: 0.5s; }
    .his.seen g:nth-of-type(3) rect { animation-delay: 0.65s; }
    .his.seen g:nth-of-type(4) rect { animation-delay: 0.8s; }
    .luton.seen .box { animation: move 4s 0.6s 3 var(--spring) both; }
    .seen .browser { animation: slide-up 0.9s 0.25s var(--spring) backwards; }
    @keyframes deal { from { rotate: 0deg; translate: 0 180px; opacity: 0; } }
    @keyframes phone-up { from { rotate: 0deg; translate: 0 320px; } }
    @keyframes drop { from { opacity: 0; transform: translateY(-60px); } }
    @keyframes slide-up { from { translate: 0 60%; } }
    @keyframes pop-in { from { opacity: 0; scale: 0.4; } }
    @keyframes move { 0%, 15% { translate: 0; } 80%, 100% { translate: 64px; } }

    .sites { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 64px 32px; }
    .site { display: flex; flex-direction: column; }
    .shot { display: block; margin-block-end: 24px; padding: 11% 9% 0; border-radius: 32px; overflow: hidden; background: var(--third); }
    .site:nth-child(4n + 2) .shot, .site:nth-child(4n + 3) .shot { background: var(--pop); }
    .browser { display: block; padding: 24px 7px 0; border-radius: 16px 16px 0 0; background: var(--ink); translate: 0 10px; transition: translate 0.4s var(--spring); }
    .shot:hover .browser { translate: 0 -8px; }
    .browser img { width: 100%; height: auto; border-radius: 9px 9px 0 0; margin-block-end: -12px; }
    .about { margin-block-start: 12px; max-width: 56ch; }
    .links { display: flex; flex-wrap: wrap; gap: 12px; margin-block-start: auto; padding-block-start: 24px; }

    @media (max-width: 860px) {
      .heroes, .ezbank { flex-direction: column; }
      .ezbank .art { padding-block: 24px 64px; }
      .heroes .art { flex: none; height: 380px; min-height: 0; }
      .phone { inset-inline-start: 42%; }
      .back { inset-inline-start: 6%; }
    }
    @media (max-width: 720px) {
      .apps, .sites { grid-template-columns: minmax(0, 1fr); }
      .sites { gap: 56px; }
    }
    @media (max-width: 420px) { .phone { width: 160px; height: 328px; } }
  `,
})
export class ProjectsComponent {
  readonly apps: App[] = [
    { id: 'ezbank', tech: ['React Native', 'TypeScript', 'Jest'] },
    { id: 'heroes', tech: ['React Native', 'Expo', 'React'] },
    { id: 'luton', tech: ['React', 'React Native', 'Expo'] },
    { id: 'his', tech: ['React'] },
  ];

  readonly sites: Website[] = [
    {
      id: 'msh',
      tech: ['Angular 20', 'Node.js', 'JWT', 'RxJS'],
      image: 'assets/projects/msh-suits.jpg',
      live: 'https://msh-suits.vercel.app/',
    },
    {
      id: 'evolution',
      tech: ['Angular', 'TypeScript', 'Bootstrap', '3D JavaScript'],
      image: 'assets/projects/ui-evolution.jpg',
      live: 'https://ui-evolution.vercel.app/',
      code: 'https://github.com/mohand003/UI-Evolution',
    },
    {
      id: 'super',
      tech: ['Angular', 'TypeScript'],
      image: 'assets/projects/super-mart.jpg',
      live: 'https://super-mart-five.vercel.app/',
      code: 'https://github.com/mohand003/SuperMart',
    },
    {
      id: 'nile',
      tech: ['Angular', 'TypeScript'],
      image: 'assets/projects/nile-mart.jpg',
      live: 'https://nile-mart-tan.vercel.app/',
      code: 'https://github.com/mohand003/Nile-Mart',
    },
  ];
}
