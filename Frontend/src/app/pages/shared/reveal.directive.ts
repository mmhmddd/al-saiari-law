import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

export type RevealDirection = 'up' | 'down' | 'left' | 'right';

/**
 * Lightweight scroll-reveal: fades/slides the host in the first time it
 * enters the viewport. Usage: <h2 appReveal="left" [revealDelay]="120">
 * Directions are physical (left = slides in from the left), so callers can
 * alternate sides regardless of RTL/LTR. Honours prefers-reduced-motion.
 */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  @Input('appReveal') direction: RevealDirection | '' = 'up';
  @Input() revealDelay = 0;

  private readonly host = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const el = this.host.nativeElement;
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const offset = window.innerWidth < 700 ? 18 : 32;
    const transforms: Record<string, string> = {
      up: `translateY(${offset}px)`,
      down: `translateY(-${offset}px)`,
      left: `translateX(-${offset}px)`,
      right: `translateX(${offset}px)`,
    };
    el.style.opacity = '0';
    el.style.transform = transforms[this.direction || 'up'];
    el.style.transition =
      `opacity 750ms ease ${this.revealDelay}ms, ` +
      `transform 750ms cubic-bezier(.2,.7,.2,1) ${this.revealDelay}ms`;
    el.style.willChange = 'opacity, transform';

    this.observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          el.style.opacity = '1';
          el.style.transform = 'translate(0, 0)';
          this.observer?.unobserve(el);
          window.setTimeout(() => {
            el.style.willChange = '';
            el.style.transition = '';
            el.style.transform = '';
          }, 800 + this.revealDelay);
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
