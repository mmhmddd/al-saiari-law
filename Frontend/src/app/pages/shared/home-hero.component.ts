import { RevealDirective } from './reveal.directive';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { consultationLink } from '../../core/public-routes';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [RevealDirective, RouterLink],
  template: `
    <section class="hero" [attr.dir]="ar ? 'rtl' : 'ltr'" aria-labelledby="home-title">
      <div class="wrap">
        <p class="eyebrow">
          <span>{{ ar ? 'مكتب محاماة واستشارات قانونية' : 'Law firm and legal consultancy' }}</span>
          <span class="lat">{{ ar ? 'SAUDI ARABIA' : 'RIYADH · SAUDI ARABIA' }}</span>
          <i aria-hidden="true"></i>
        </p>

        <h1 appReveal="up" id="home-title">
          {{ ar ? content.titleAr : content.titleEn }}<em>{{ ar ? content.accentAr : content.accentEn }}</em>
        </h1>

        <p class="hero-lede">{{ ar ? content.descriptionAr : content.descriptionEn }}</p>

        <div class="hero-actions">
          <a class="btn btn--solid" [routerLink]="consultationRoute">{{ ar ? content.primaryAr : content.primaryEn }}</a>
          <a class="btn btn--on-dark" [routerLink]="['/', i18n.locale(), 'services']">{{ ar ? content.secondaryAr : content.secondaryEn }}</a>
        </div>

        <ul class="hero-contact">
          <li><a href="tel:+966538477786" dir="ltr">+966 53 847 7786</a></li>
          <li>
            <a class="wa" href="https://wa.me/966538477786" target="_blank" rel="noopener noreferrer">
              <svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.55-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.58.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.14-1.19-.06-.11-.23-.17-.48-.29Z" /></svg>
              {{ ar ? 'واتساب' : 'WhatsApp' }}
            </a>
          </li>
        </ul>
      </div>
    </section>
  `,
  styles: [`
    :host{display:block}
    .hero{position:relative;isolation:isolate;background:#191713 url('/assets/brand/riyadh-skyline.jpg') 50% 38%/cover no-repeat;color:var(--on-dark)}
    .hero::before{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(19,17,14,.80) 0%,rgba(19,17,14,.44) 36%,rgba(19,17,14,.84) 100%)}
    .wrap{width:100%;max-width:var(--container);margin:0 auto;padding:calc(92px + 92px) var(--gutter) 60px;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;min-height:min(80vh,740px)}
    .eyebrow{display:flex;align-items:center;gap:14px;margin:0 0 30px;color:var(--on-dark-muted);font-size:16px;line-height:1.6}
    .eyebrow .lat{font-size:12px;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap}
    .eyebrow i{display:block;width:34px;height:1px;background:var(--gold);flex:none}
    h1{margin:0;color:var(--on-dark);font-size:clamp(38px,4.4vw,62px);line-height:1.42;font-weight:400;letter-spacing:0;max-width:22ch}
    h1 em{display:block;font-style:normal;color:var(--on-dark)}
    .hero-lede{margin:24px 0 0;color:var(--on-dark-muted);font-size:19px;line-height:1.9;max-width:50ch}
    .hero-actions{display:flex;gap:12px;margin-top:34px}
    .hero-actions .btn--solid{background:var(--sand);border-color:var(--sand);color:var(--charcoal)}
    .hero-actions .btn--solid:hover{background:#F6EFE2;border-color:#F6EFE2;color:var(--charcoal)}
    .hero-contact{list-style:none;display:flex;align-items:center;gap:26px;flex-wrap:wrap;margin:38px 0 0;padding:20px 0 0;border-top:1px solid rgba(237,228,211,.24)}
    .hero-contact a{display:inline-flex;align-items:center;gap:8px;color:var(--on-dark);font-size:16px;text-decoration:none;border-bottom:1px solid transparent;transition:border-color .18s ease,color .18s ease}
    .hero-contact a:hover{border-color:var(--gold)}
    .hero-contact .wa{color:var(--on-dark-muted)}
    .wa-ico{width:18px;height:18px;flex:none;fill:#25D366;stroke:none}
    @media(max-width:1000px){
      .wrap{padding-top:calc(92px + 72px)}
      h1{max-width:26ch}
    }
    @media(max-width:760px){
      .hero{background-position:54% 34%}
      .wrap{padding:calc(68px + 48px) 20px 38px;min-height:0;justify-content:flex-start}
      .eyebrow{margin-bottom:22px;font-size:15px;gap:10px}
      .eyebrow .lat{display:none}
      h1{font-size:32px;line-height:1.5}
      .hero-lede{margin-top:16px;font-size:16px;line-height:1.9}
      .hero-actions{flex-direction:column;width:100%;margin-top:26px}
      .hero-actions .btn{width:100%}
      .hero-contact{margin-top:26px;padding-top:16px;gap:18px}
      .hero-contact a{font-size:15px}
    }
  `],
})
export class HomeHeroComponent {
  /** Router link to the consultation page, built from the shared route constant. */
  get consultationRoute(): string[] { return consultationLink(this.i18n.locale()); }

  readonly i18n = inject(LanguageService);
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
  readonly content = {
    titleAr: 'مشورة قانونية واضحة،',
    accentAr: 'في كل خطوة.',
    titleEn: 'Clear legal advice,',
    accentEn: 'at every step.',
    descriptionAr: 'نقرأ ملفك بعناية، ونشرح خياراتك بوضوح، ونمضي معك حتى آخر توقيع. عقود محكمة، ومنازعات تُدار بخطة، وقرارات على أساس قانوني سليم.',
    descriptionEn: 'We read your file closely, explain your options plainly, and stay with you to the last signature. Sound contracts, disputes managed to a plan, and decisions on a firm legal footing.',
    primaryAr: 'احجز استشارة مجانية',
    primaryEn: 'Book a free consultation',
    secondaryAr: 'خدماتنا',
    secondaryEn: 'Our services',
  };
}
