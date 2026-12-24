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
          <p class="hero-lede">{{ ar ? content.descriptionAr : content.descriptionEn }}</p>
          <div class="hero-actions">
            <a class="btn btn--block" [routerLink]="['/', i18n.locale(), 'consultation']">{{ ar ? content.primaryAr : content.primaryEn }}</a>
            <a class="btn btn--ghost btn--block" [routerLink]="['/', i18n.locale(), 'services']">{{ ar ? content.secondaryAr : content.secondaryEn }}</a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host{display:block}
    .hero{background:var(--sand);color:var(--body);padding:64px 0 80px}
    .wrap{width:100%;max-width:var(--container);margin:0 auto;padding:0 var(--gutter)}
    .hero-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;row-gap:40px;align-items:start}
    .eyebrow{grid-column:1/span 12;display:flex;align-items:center;gap:14px;color:var(--muted);font-size:16px;line-height:1.6;margin:0}
    .eyebrow .lat{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);white-space:nowrap}
    .eyebrow i{display:block;width:34px;height:1px;background:var(--gold);flex:none}
    h1{grid-column:1/span 7;margin:26px 0 0;color:var(--ink);font-size:clamp(36px,3.9vw,56px);line-height:1.45;font-weight:400;letter-spacing:0}
    h1 em{display:block;font-style:normal;color:var(--ink)}
    .hero-lede{grid-column:9/span 4;grid-row:2;align-self:end;margin:0 0 4px;color:var(--body);font-size:20px;line-height:1.9;max-width:34ch}
    .hero-actions{grid-column:9/span 4;grid-row:3;display:flex;flex-direction:column;gap:12px;max-width:280px}
    @media(max-width:1000px){
      h1{grid-column:1/span 12;margin-top:22px}
      .hero-lede{grid-column:1/span 12;grid-row:auto;max-width:52ch;font-size:18px}
      .hero-actions{grid-column:1/span 12;grid-row:auto;max-width:none;flex-direction:row;gap:12px}
      .hero-actions .btn{width:auto;flex:1}
    }
    @media(max-width:700px){
      .hero{padding:44px 0 56px}
      .wrap{padding:0 20px}
      .hero-grid{row-gap:28px}
      h1{font-size:36px;margin-top:20px}
      .hero-lede{font-size:17px;line-height:1.9;max-width:none}
      .hero-actions{flex-direction:column;gap:10px}
      .hero-actions .btn{width:100%}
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
