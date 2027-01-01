import { Component } from '@angular/core';

/** The M mark in the current theme colors. The browser tab uses assets/logo.svg. */
@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="13" />
      <path class="right" pathLength="1" d="M24 29.5 36.5 14.5V34" />
      <path pathLength="1" d="M11.5 34V14.5L24 29.5" />
    </svg>
  `,
  styles: `
    :host { display: block; width: 40px; flex: none; }
    svg { display: block; width: 100%; transition: rotate 0.5s var(--spring), scale 0.5s var(--spring); }
    :host-context(a:hover) svg { rotate: -8deg; scale: 1.1; }
    @keyframes draw { from { stroke-dasharray: 0 1; opacity: 0; } to { stroke-dasharray: 1 1; } }
    rect { fill: var(--primary); }
    path { fill: none; stroke: #fff; stroke-width: 7.5; stroke-linecap: round; stroke-linejoin: round; }
    path { animation: draw 0.7s 0.15s ease-out backwards; }
    .right { animation-delay: 0.55s; stroke: var(--pop); }
  `,
})
export class LogoComponent {}
