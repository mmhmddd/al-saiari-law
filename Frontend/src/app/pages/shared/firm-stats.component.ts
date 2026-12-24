import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, ViewChild, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-firm-stats',
  standalone: true,
  template: `
    <section #statsBar class="firm-stats" [attr.dir]="i18n.direction()" aria-labelledby="firm-stats-heading">
      <div class="stats-heading">
        <p>{{ ar ? 'ثقة تُبنى بالخبرة' : 'TRUST BUILT THROUGH EXPERIENCE' }}</p>
        <h2 id="firm-stats-heading">{{ ar ? 'خبرتنا وأثرنا في أرقام' : 'Our work, at a glance' }}</h2>
        <span>{{ ar ? 'أرقام تعكس خبرتنا وتنوع خدماتنا وثقة عملائنا.' : 'A snapshot of our experience, services, and client relationships.' }}</span>
      </div>
      <div class="stats-grid">
        @for (stat of stats; track stat.id) {
          <article class="stat-card">
            <strong>{{ stat.prefix }}{{ counters[stat.id] }}{{ stat.suffix }}</strong>
            <span>{{ ar ? stat.labelAr : stat.labelEn }}</span>
          </article>
        }
      </div>
    </section>
  `,
  styles: [`
    :host{display:block;background:var(--sand)}
    .firm-stats{width:100%;max-width:var(--container);margin:0 auto;padding:96px var(--gutter) 0}
    .stats-heading{display:flex;flex-direction:column;align-items:flex-start}
    .stats-heading>p{margin:0;color:var(--muted);font-size:14px;line-height:1.8;letter-spacing:.04em}
    .stats-heading h2{margin:16px 0 0;color:var(--ink);font-size:clamp(34px,3.9vw,50px);line-height:1.4}
    .stats-heading>span{display:block;margin-top:14px;color:var(--muted);font-size:16px;line-height:1.9;max-width:52ch}
    .stats-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:56px;border-top:1px solid var(--rule)}
    .stat-card{min-width:0;display:flex;flex-direction:column;gap:10px;padding:34px 24px 8px;border-inline-start:1px solid var(--rule);background:transparent;border-radius:0;box-shadow:none;border-top:0;border-bottom:0;border-inline-end:0}
    .stat-card:first-child{padding-inline-start:0;border-inline-start:0}
    .stat-card strong{color:var(--ink);font-size:clamp(44px,4.6vw,64px);line-height:1;letter-spacing:0}
    .stat-card span{color:var(--muted);font-size:16px;line-height:1.7}
    @media(max-width:900px){
      .firm-stats{padding-top:64px}
      .stats-grid{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:40px}
      .stat-card{padding:26px 18px 6px}
      .stat-card:nth-child(3){padding-inline-start:0;border-inline-start:0}
    }
    @media(max-width:700px){
      .firm-stats{padding:64px 20px 0}
      .stat-card strong{font-size:38px}
      .stat-card span{font-size:14px}
    }
  `],
})
export class FirmStatsComponent implements AfterViewInit, OnDestroy {
  readonly i18n = inject(LanguageService);
  private readonly ngZone = inject(NgZone);
  @ViewChild('statsBar') private statsBar?: ElementRef<HTMLElement>;
  private observer?: IntersectionObserver;
  private animationFrame = 0;
  readonly counters: Record<string, number> = { clients: 0, services: 0, experience: 0, principles: 0 };
  readonly stats = [
    { id: 'clients', value: 200, prefix: '', suffix: '+', labelEn: 'Satisfied clients', labelAr: 'عميل راضي' },
    { id: 'services', value: 7, prefix: '+', suffix: '', labelEn: 'Legal services', labelAr: 'خدمة قانونية' },
    { id: 'experience', value: 20, prefix: '+', suffix: '', labelEn: 'Years of experience', labelAr: 'سنوات خبرة' },
    { id: 'principles', value: 6, prefix: '+', suffix: '', labelEn: 'Professional principles', labelAr: 'قيم مهنية' },
  ];

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.setFinalValues();
      return;
    }

    this.observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      this.observer?.disconnect();
      this.ngZone.run(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) this.setFinalValues();
        else this.animateCounters();
      });
    }, { threshold: 0.25 });
    if (this.statsBar) this.observer.observe(this.statsBar.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.animationFrame);
  }

  private setFinalValues(): void {
    for (const stat of this.stats) this.counters[stat.id] = stat.value;
  }

  private animateCounters(): void {
    const duration = 1400;
    let startTime = 0;
    const tick = (time: number): void => {
      if (!startTime) startTime = time;
      const progress = Math.min((time - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      for (const stat of this.stats) this.counters[stat.id] = Math.round(stat.value * eased);
      if (progress < 1) this.animationFrame = requestAnimationFrame(tick);
    };
    this.animationFrame = requestAnimationFrame(tick);
  }

  get ar(): boolean { return this.i18n.locale() === 'ar'; }
}
