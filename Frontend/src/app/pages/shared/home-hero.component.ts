import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { consultationLink } from '../../core/public-routes';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero" [attr.dir]="ar ? 'rtl' : 'ltr'" aria-labelledby="home-title">
      <div class="wrap">
        <div class="hero-grid">
          <p class="eyebrow">
            <span>{{ ar ? 'مكتب محاماة واستشارات قانونية' : 'Law firm and legal consultancy' }}</span>
            <span class="lat">{{ ar ? 'SAUDI ARABIA' : 'RIYADH · SAUDI ARABIA' }}</span>
            <i aria-hidden="true"></i>
          </p>

          <h1 id="home-title">
            {{ ar ? content.titleAr : content.titleEn }}<em>{{ ar ? content.accentAr : content.accentEn }}</em>
          </h1>

          <div class="hero-side">
            <p class="hero-lede">{{ ar ? content.descriptionAr : content.descriptionEn }}</p>
            <div class="hero-actions">
              <a class="btn btn--block" [routerLink]="consultationRoute">{{ ar ? content.primaryAr : content.primaryEn }}</a>
              <a class="btn btn--ghost btn--block" [routerLink]="['/', i18n.locale(), 'services']">{{ ar ? content.secondaryAr : content.secondaryEn }}</a>
            </div>
          </div>

          <ul class="hero-facts">
            <li>
              <svg class="fact-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.5 3.5v3M16.5 3.5v3" /><path d="M4.5 6h15v14.5h-15z" /><path d="M4.5 10.5h15" /></svg>
              <strong>+20</strong><span>{{ ar ? 'سنة خبرة' : 'Years of practice' }}</span>
            </li>
            <li>
              <svg class="fact-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="8" r="3.6" /><path d="M5 20c0-3.4 3.1-5.8 7-5.8s7 2.4 7 5.8" /></svg>
              <strong>+200</strong><span>{{ ar ? 'عميل' : 'Clients' }}</span>
            </li>
            <li>
              <svg class="fact-ico" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M14 3.5H6.5v17h11v-13z" /><path d="M14 3.5v4h3.5" /><path d="M9.5 12h5M9.5 15.5h3.5" /></svg>
              <strong>7</strong><span>{{ ar ? 'خدمات قانونية' : 'Legal services' }}</span>
            </li>
            <li class="hero-contact">
              <a href="tel:+966570907930" dir="ltr">+966 57 090 7930</a>
              <a class="wa" href="https://wa.me/966570907930" target="_blank" rel="noopener noreferrer">
                <svg class="fact-ico fact-ico--wa" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.55-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.58.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.19.21-.58.21-1.08.14-1.19-.06-.11-.23-.17-.48-.29Z" /></svg>
                {{ ar ? 'واتساب' : 'WhatsApp' }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host{display:block}
    .hero{background:var(--sand);color:var(--body);padding:72px 0 0;border-bottom:1px solid var(--rule)}
    .wrap{width:100%;max-width:var(--container);margin:0 auto;padding:0 var(--gutter)}
    .hero-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:0;align-items:start}
    .eyebrow{grid-column:1/span 12;grid-row:1;display:flex;align-items:center;gap:14px;margin:0 0 34px;color:var(--muted);font-size:16px;line-height:1.6}
    .eyebrow .lat{font-size:12px;letter-spacing:.18em;text-transform:uppercase;white-space:nowrap}
    .eyebrow i{display:block;width:34px;height:1px;background:var(--gold);flex:none}
    h1{grid-column:1/span 7;grid-row:2;margin:0;color:var(--ink);font-size:clamp(40px,4.6vw,64px);line-height:1.42;font-weight:400;letter-spacing:0}
    h1 em{display:block;font-style:normal;color:var(--ink)}
    .hero-side{grid-column:9/span 4;grid-row:2;align-self:start;padding-top:6px}
    .hero-lede{margin:0;color:var(--body);font-size:20px;line-height:1.9;max-width:34ch}
    .hero-actions{display:flex;flex-direction:column;gap:12px;margin-top:32px;max-width:280px}
    .hero-facts{grid-column:1/span 12;grid-row:3;list-style:none;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));align-items:center;gap:24px;margin:64px 0 0;padding:26px 0 28px;border-top:1px solid var(--rule)}
    .hero-facts li{display:flex;align-items:baseline;gap:10px;min-width:0;padding-inline-start:24px;border-inline-start:1px solid var(--rule)}
    .hero-facts li:first-child{padding-inline-start:0;border-inline-start:0}
    .hero-facts strong{color:var(--ink);font-size:24px;line-height:1.3;white-space:nowrap}
    .hero-facts span{color:var(--muted);font-size:15px;line-height:1.6}
    .fact-ico{flex:0 0 auto;align-self:baseline;width:17px;height:17px;margin-bottom:-3px;color:var(--ink);fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
    .fact-ico--wa{width:18px;height:18px;margin-bottom:-3px;color:#25D366;fill:currentColor;stroke:none}
    .hero-contact{margin-inline-start:auto;justify-content:flex-end;border-inline-start:0!important;padding-inline-start:0!important;gap:18px}
    .hero-contact a{color:var(--ink);font-size:15px;text-decoration:none;border-bottom:1px solid transparent;transition:border-color .18s ease,color .18s ease}
    .hero-contact a:hover{border-color:var(--gold)}
    .hero-contact .wa{display:inline-flex;align-items:center;gap:7px;color:var(--muted)}
    .hero-contact .wa .fact-ico--wa{margin-bottom:0}
    @media(max-width:1000px){
      h1{grid-column:1/span 12;grid-row:2}
      .hero-side{grid-column:1/span 12;grid-row:3;align-self:start;padding-bottom:0;margin-top:30px}
      .hero-lede{max-width:54ch;font-size:18px}
      .hero-actions{flex-direction:row;gap:12px;max-width:none;margin-top:26px}
      .hero-actions .btn{width:auto;flex:1}
      .hero-facts{grid-row:4;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 24px;margin-top:44px}
      .hero-facts li:nth-child(3){padding-inline-start:0;border-inline-start:0}
      .hero-contact{margin-inline-start:0;justify-content:flex-start}
    }
    @media(max-width:700px){
      .hero{padding:44px 0 0}
      .wrap{padding:0 20px}
      .eyebrow{margin-bottom:26px;font-size:15px;gap:10px}
      .eyebrow .lat{display:none}
      h1{font-size:36px;line-height:1.5}
      .hero-lede{font-size:17px;line-height:1.9}
      .hero-actions{flex-direction:column;gap:10px}
      .hero-actions .btn{width:100%}
      .hero-facts{grid-template-columns:repeat(2,minmax(0,1fr));margin-top:36px;padding:20px 0 22px;gap:16px 18px}
      .hero-facts strong{font-size:20px}
      .hero-facts span{font-size:13px}
      .hero-contact{grid-column:1/-1;justify-content:space-between;gap:12px;border-top:1px solid var(--rule);padding-top:14px!important;margin-top:4px}
      .hero-contact a{font-size:14px}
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
