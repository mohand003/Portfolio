import { Component } from '@angular/core';

/** The M mark in the current theme colors. The browser tab uses assets/logo.svg. */
@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="13" />
      <path class="right" d="M24 29.5 36.5 14.5V34" />
      <path d="M11.5 34V14.5L24 29.5" />
    </svg>
  `,
  styles: `
    :host { display: block; width: 40px; flex: none; }
    svg { display: block; width: 100%; }
    rect { fill: var(--primary); }
    path { fill: none; stroke: #fff; stroke-width: 7.5; stroke-linecap: round; stroke-linejoin: round; }
    .right { stroke: var(--pop); }
  `,
})
export class LogoComponent {}
