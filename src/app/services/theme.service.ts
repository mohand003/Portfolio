import { Injectable, signal } from '@angular/core';

export const COLORS = ['blue', 'red', 'green', 'purple'] as const;
export type Color = (typeof COLORS)[number];

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly root = document.documentElement;

  /** index.html sets the first theme before paint, so read it from there. */
  readonly isDark = signal(this.root.dataset['theme'] === 'dark');
  readonly color = signal<Color>((this.root.dataset['color'] as Color) ?? 'blue');

  constructor() {
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
      if (!localStorage.getItem('theme')) this.applyDark(event.matches);
    });
  }

  toggleDark(event: MouseEvent): void {
    const isDark = !this.isDark();
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    this.spreadFrom(event, () => this.applyDark(isDark));
  }

  setColor(color: Color, event: MouseEvent): void {
    if (color === this.color()) return;
    localStorage.setItem('color', color);
    this.spreadFrom(event, () => {
      this.color.set(color);
      this.root.dataset['color'] = color;
    });
  }

  private applyDark(isDark: boolean): void {
    this.isDark.set(isDark);
    this.root.dataset['theme'] = isDark ? 'dark' : 'light';
  }

  /** The new colors spread across the page from the button that was pressed. */
  private spreadFrom(event: MouseEvent, change: () => void): void {
    const doc = document as Document & { startViewTransition?: (update: () => void) => unknown };
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change();
      return;
    }
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.root.style.setProperty('--spread-x', `${box.left + box.width / 2}px`);
    this.root.style.setProperty('--spread-y', `${box.top + box.height / 2}px`);
    doc.startViewTransition(change);
  }
}
