import { RevealDirective } from './shared/reveal.directive';
import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/services/api.service';
import { LanguageService } from '../core/services/language.service';
import { SiteFooterComponent } from './shared/site-footer.component';
import { SiteNavbarComponent } from './shared/site-navbar.component';
import { SERVICE_OFFERINGS } from './service-catalog';
import { consultationLink } from '../core/public-routes';

interface PublicService {
  _id?: string;
  title: string;
  slug: string;
  shortDescription: string;
  description?: string;
  image?: { url?: string | null };
  fallbackImage?: string;
  id?: string;
}

@Component({
  standalone: true,
  imports: [RevealDirective, RouterLink, SiteNavbarComponent, SiteFooterComponent],
  template: `
    <main class="services-page" [attr.dir]="i18n.direction()" [class.is-ar]="ar">
      <app-site-navbar />

      <header class="page-head">
        <div class="wrap">
          <p class="tw-label"><span>{{ ar ? 'مجالات عملنا' : 'Services' }}</span><span class="lat">SERVICES</span><i aria-hidden="true"></i></p>
          <h1 appReveal="up">{{ ar ? 'رؤية قانونية واضحة، لكل خطوة.' : 'Clear legal guidance for every next step.' }}</h1>
          <p class="page-lead">{{ ar ? 'حلول قانونية عملية مصممة لتناسب احتياجاتك وأهدافك، من أول سؤال حتى التنفيذ.' : 'Practical legal support shaped around your needs, your work and what comes next.' }}</p>
          <div class="page-rule"></div>
        </div>
      </header>

      <section appReveal="up" class="page-section" [attr.aria-label]="ar ? 'الخدمات القانونية' : 'Legal services'">
        <div class="wrap">
          @if (loading) {
            <p class="services-state" role="status">{{ ar ? 'جارٍ تحميل الخدمات…' : 'Loading legal services…' }}</p>
          } @else if (!services.length) {
            <p class="services-state">{{ ar ? 'لا توجد خدمات متاحة حالياً.' : 'No services are available right now.' }}</p>
          } @else {
            <ul class="page-list">
              @for (service of services; track service.slug; let i = $index) {
                <li [id]="service.id || service.slug" appReveal="up" [revealDelay]="(i % 4) * 90">
                  <a class="row-main" [routerLink]="['/', i18n.locale(), 'services', service.slug]">
                    <span class="icon-disc" [class.alt]="i % 2 === 1" aria-hidden="true">@switch (service.slug) { @case ('litigation-advocacy') { <svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M5 21h14"/><path d="M12 6H5m7 0h7"/><path d="M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6Zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 6Z"/></svg> }@case ('legal-advisory') { <svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg> }@case ('company-formation') { <svg viewBox="0 0 24 24"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h3a1 1 0 0 1 1 1v11"/><path d="M2 21h20"/><path d="M8 7h2m-2 4h2m-2 4h2"/></svg> }@case ('foreign-investment') { <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/></svg> }@case ('franchising') { <svg viewBox="0 0 24 24"><path d="M4 10.5 5.5 4h13L20 10.5a3.2 3.2 0 0 1-6.4 0 3.2 3.2 0 0 1-6.4 0A3.2 3.2 0 0 1 4 10.5Z"/><path d="M5 13.5V20h14v-6.5"/><path d="M9.5 20v-5h5v5"/></svg> }@case ('intellectual-property') { <svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg> }@case ('contracts-transactions') { <svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5m-5 4h5"/></svg> } @default { <svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg> } }</span>
                    <span>
                      <span class="name">{{ service.title }}</span>
                      <span class="desc">{{ service.shortDescription }}</span>
                    </span>
                  </a>
                  <div class="row-actions">
                    <a class="btn btn--sm" [routerLink]="consultationRoute">{{ ar ? 'احجز الخدمة' : 'Book this service' }}</a>
                    <a class="more" [routerLink]="['/', i18n.locale(), 'services', service.slug]">{{ ar ? 'اعرف المزيد' : 'Learn more' }}<span aria-hidden="true"> ↗</span></a>
                  </div>
                </li>
              }
            </ul>
          }
        </div>
      </section>

      <section appReveal="up" class="page-cta">
        <div class="wrap">
          <p class="tw-label on-dark"><span>{{ ar ? 'خطوتك القادمة' : 'Next step' }}</span><span class="lat">CONSULTATION</span><i aria-hidden="true"></i></p>
          <h2 appReveal="up">{{ ar ? 'احجز استشارتك الأولى مجانًا.' : 'Book your first consultation free.' }}</h2>
          <p>{{ ar ? 'أخبرنا بما تحتاجه، وسنوضح لك الخطوة القانونية التالية.' : 'Tell us what you need and our legal team will point you to the right next step.' }}</p>
          <a class="btn" [routerLink]="consultationRoute">{{ ar ? 'احجز استشارة' : 'Book a consultation' }}</a>
        </div>
      </section>

      <app-site-footer />
    </main>
  `,
  styles: [`
    :host{display:block;background:var(--sand)}
    .wrap{width:100%;max-width:var(--container);margin:0 auto;padding:0 var(--gutter)}
    .services-state{margin:0;color:var(--muted);font-size:17px;line-height:1.9}
    /* each row carries the row link plus its two actions */
    .page-list>li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:28px;align-items:center}
    .page-list>li>a.row-main{display:block;padding:24px 0}
    .row-actions{display:flex;align-items:center;gap:10px 22px;justify-content:flex-end}
    .row-actions .btn{display:inline-flex;min-height:42px;padding:0 18px;font-size:14px;line-height:1.4;text-decoration:none;border:1px solid var(--charcoal);background:var(--charcoal);color:var(--on-dark)}
    .row-actions .more{display:inline-flex;align-items:center;gap:6px;color:var(--ink);font-size:15px;text-decoration:none;padding-bottom:3px;border-bottom:1px solid var(--ink);white-space:nowrap}
    .row-actions .more:hover{color:var(--gold);border-color:var(--gold)}
    @media(max-width:900px){
      .page-list>li{grid-template-columns:minmax(0,1fr);gap:0;padding-bottom:18px}
      .page-list>li>a.row-main{padding:22px 0 14px}
      .row-actions{justify-content:flex-start;flex-wrap:wrap}
    }
    .tw-label.on-dark,.tw-label.on-dark .lat{color:var(--on-dark-muted)}
    @media(max-width:700px){.wrap{padding:0 20px}}
  `],
})export class ServicesPageComponent implements OnInit, OnDestroy {
  /** Router link to the consultation page, built from the shared route constant. */
  get consultationRoute(): string[] { return consultationLink(this.i18n.locale()); }

  readonly i18n = inject(LanguageService);
  private readonly api = inject(ApiService);
  services: PublicService[] = [];
  loading = true;
  activeHeroIndex = 0;
  private heroTimer?: number;
  constructor() {
    this.api.get<{ items: PublicService[] }>('/services', { lang: this.i18n.locale() }).subscribe({
      next: (response) => {
        const items = response.data.items || [];
        this.services = items.length ? items.map((service) => {
          const catalogItem = SERVICE_OFFERINGS.find((item) => item.id === service.slug || item.en === service.title || item.ar === service.title);
          return {
            ...service,
            slug: service.slug || service._id || '',
            id: catalogItem?.id || service.slug,
            fallbackImage: catalogItem?.image,
          };
        }) : this.catalogFallback();
        this.loading = false;
      },
      error: () => { this.services = this.catalogFallback(); this.loading = false; },
    });
  }
  ngOnInit(): void {
    if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.heroTimer = window.setInterval(() => this.activeHeroIndex = (this.activeHeroIndex + 1) % this.heroSlides.length, 4800);
  }
  ngOnDestroy(): void { if (this.heroTimer !== undefined) window.clearInterval(this.heroTimer); }
  get heroSlides(): { id: string; name: string; image: string }[] {
    return SERVICE_OFFERINGS.map((service) => ({ id: service.id, name: this.ar ? service.ar : service.en, image: service.image }));
  }
  selectHeroSlide(index: number): void { this.activeHeroIndex = index; }
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
  private catalogFallback(): PublicService[] {
    return SERVICE_OFFERINGS.map((item) => ({
      id: item.id, slug: item.id, title: this.ar ? item.ar : item.en,
      shortDescription: this.ar ? item.descAr : item.descEn, fallbackImage: item.image,
    }));
  }
}
