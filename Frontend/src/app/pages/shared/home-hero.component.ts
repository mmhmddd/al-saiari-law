import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';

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
              <a class="btn btn--block" [routerLink]="['/', i18n.locale(), 'consultation']">{{ ar ? content.primaryAr : content.primaryEn }}</a>
              <a class="btn btn--ghost btn--block" [routerLink]="['/', i18n.locale(), 'services']">{{ ar ? content.secondaryAr : content.secondaryEn }}</a>
            </div>
          </div>

          <ul class="hero-facts">
            <li><strong>+20</strong><span>{{ ar ? 'سنة خبرة' : 'Years of practice' }}</span></li>
            <li><strong>+200</strong><span>{{ ar ? 'عميل' : 'Clients' }}</span></li>
            <li><strong>7</strong><span>{{ ar ? 'خدمات قانونية' : 'Legal services' }}</span></li>
            <li class="hero-contact">
              <a href="tel:+966570907930" dir="ltr">+966 57 090 7930</a>
              <a class="wa" href="https://wa.me/966570907930" target="_blank" rel="noopener noreferrer">{{ ar ? 'واتساب' : 'WhatsApp' }}</a>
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
    .hero-contact{margin-inline-start:auto;justify-content:flex-end;border-inline-start:0!important;padding-inline-start:0!important;gap:18px}
    .hero-contact a{color:var(--ink);font-size:15px;text-decoration:none;border-bottom:1px solid transparent;transition:border-color .18s ease,color .18s ease}
    .hero-contact a:hover{border-color:var(--gold)}
    .hero-contact .wa{color:var(--muted)}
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
      .hero-contact{grid-column:1/-1;justify-content:space-between;border-top:1px solid var(--rule);padding-top:14px!important;margin-top:4px}
    }
  `],
})
export class HomeHeroComponent {
  readonly i18n = inject(LanguageService);
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
  readonly content = {
    titleAr: 'مشورة قانونية واضحة،',
    accentAr: 'في كل خطوة.',
    titleEn: 'Clear legal advice,',
    accentEn: 'at every step.',
    descriptionAr: 'نقرأ ملفك بعناية، ونشرح خياراتك بوضوح، ونمضي معك حتى آخر توقيع. عقود محكمة، ومنازعات تُدار بخطة، وقرارات على أساس قانوني سليم.',
    descriptionEn: 'We read your file closely, explain your options plainly, and stay with you to the last signature. Sound contracts, disputes managed to a plan, and decisions on a firm legal footing.',
    primaryAr: 'احجز استشارة',
    primaryEn: 'Book a consultation',
    secondaryAr: 'خدماتنا',
    secondaryEn: 'Our services',
  };
}
