import { Injectable, NgZone, inject } from '@angular/core';

/**
 * Drives the page's motion. Elements get `waiting` until they enter the screen, then `seen`,
 * and the styles do the rest. Visitors who prefer reduced motion get a still page.
 */
@Injectable({ providedIn: 'root' })
export class MotionService {
  private readonly zone = inject(NgZone);

  start(): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.zone.runOutsideAngular(() => {
      this.revealOnScroll();
      this.moveHero();
    });
  }

  private revealOnScroll(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.replace('waiting', 'seen');
          observer.unobserve(target);
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    );
    for (const element of Array.from(document.querySelectorAll('main h2, main h3, .reveal, app-experience article, app-contact form'))) {
      if (element.parentElement?.closest('.reveal, article')) continue;
      element.classList.add('waiting');
      observer.observe(element);
    }
  }

  private moveHero(): void {
    const stage = document.querySelector<HTMLElement>('.stage');
    const strip = document.querySelector<HTMLElement>('.strip');
    if (!stage || !strip) return;

    let queued = false;
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (scrollY > innerHeight * 2.5) return;
        strip.style.setProperty('--scroll', `${scrollY}`);
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    document.querySelector('app-hero .panel')?.addEventListener('pointermove', (event) => {
      const { clientX, clientY, pointerType } = event as PointerEvent;
      if (pointerType !== 'mouse') return;
      stage.style.setProperty('--x', (clientX / innerWidth - 0.5).toFixed(3));
      stage.style.setProperty('--y', (clientY / innerHeight - 0.5).toFixed(3));
    });
  }
}
