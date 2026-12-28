import { RevealDirective } from './reveal.directive';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { ApiService } from '../../core/services/api.service';
import { consultationLink } from '../../core/public-routes';

interface PublicSiteSettings {
  contact?: { address?: string; email?: string; whatsapp?: string; phones?: { number: string; label?: string }[] };
  socialLinks?: { platform: string; url: string; isActive?: boolean }[];
  workingHours?: { day: string; from?: string; to?: string }[];
}

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RevealDirective, RouterLink],
  template: `
    <footer class="site-footer">
      <div class="footer-main">
        <div class="footer-brand-block">
          <a class="footer-brand" [routerLink]="['/', i18n.locale()]" [attr.aria-label]="ar ? 'العودة إلى الصفحة الرئيسية' : 'Tadeed Law home'">
            <img src="assets/brand/tadeed-lockup-light.png" [alt]="ar ? 'تعضيد، مكتب محاماة واستشارات قانونية' : 'Tadeed Law Firm'" width="1071" height="176" />
          </a>
          <p>{{ ar ? 'رأي قانوني واضح، وتمثيل مهني يضع احتياجاتك أولاً.' : 'Clear legal counsel and considered representation, shaped around your needs.' }}</p>
          <span class="footer-location">{{ settings?.contact?.address || (ar ? 'الرياض · المملكة العربية السعودية' : 'Riyadh · Kingdom of Saudi Arabia') }}</span>
        </div>

        <nav class="footer-links" [attr.aria-label]="ar ? 'روابط الموقع' : 'Explore the website'">
          <h2 appReveal="up">{{ ar ? 'استكشف الموقع' : 'Explore' }}</h2>
          <a [routerLink]="['/', i18n.locale()]">{{ ar ? 'الرئيسية' : 'Home' }}</a>
          <a [routerLink]="['/', i18n.locale(), 'about']">{{ ar ? 'من نحن' : 'About us' }}</a>
          <a [routerLink]="['/', i18n.locale(), 'services']">{{ ar ? 'خدماتنا القانونية' : 'Legal services' }}</a>
          <a [routerLink]="['/', i18n.locale(), 'articles']">{{ ar ? 'أحدث المقالات' : 'Latest articles' }}</a>
          <a [routerLink]="['/', i18n.locale()]" fragment="faq">{{ ar ? 'الأسئلة الشائعة' : 'Frequently asked questions' }}</a>
        </nav>

        <div class="footer-contact">
          <h2 appReveal="up">{{ ar ? 'تواصل معنا' : 'Get in touch' }}</h2>
          <a class="footer-contact-link" [href]="whatsappHref" target="_blank" rel="noopener noreferrer">
            <span class="contact-icon whatsapp-contact-icon" aria-hidden="true"><svg viewBox="0 0 32 32" focusable="false"><path d="M16 3.5a12 12 0 0 0-10.3 18.2L4 28l6.5-1.7A12 12 0 1 0 16 3.5Z"/><path d="M19.1 17.4c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a9 9 0 0 1-2.6-1.6 9.7 9.7 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6-.7-1.8-1-2.4-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9 1.3 3.4 1.5 3.6 2.5 3.8 6 5.3a20 20 0 0 0 2 .7c.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.5Z"/></svg></span>
            <span><small>{{ ar ? 'واتساب' : 'WhatsApp' }}</small><strong dir="ltr">{{ whatsappNumber }}</strong></span>
          </a>
          @if (otherPhones.length) {
            @for (phone of otherPhones; track phone.number) {
              <a class="footer-phone" [href]="'tel:' + phone.number" dir="ltr">{{ phone.number }}</a>
            }
          }
          @if (settings?.contact?.email; as email) {
            <a class="footer-email" [href]="'mailto:' + email">{{ email }}</a>
          }
          @if (settings?.workingHours?.length) {
            <div class="footer-hours">
              <strong>{{ ar ? 'ساعات العمل' : 'Office hours' }}</strong>
              @for (hours of settings?.workingHours; track hours.day) {
                <span>{{ hours.day }} <b>{{ hours.from }}–{{ hours.to }}</b></span>
              }
            </div>
          }
          <a class="footer-consultation" [routerLink]="consultationRoute">{{ ar ? 'احجز استشارتك' : 'Request a consultation' }} <span aria-hidden="true">↗</span></a>
          <div class="footer-socials">
            <span>{{ ar ? 'تابع وتواصل' : 'Connect with us' }}</span>
            @for (social of activeSocialLinks; track social.platform) {
              <a [href]="social.url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="socialLabel(social.platform)">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  @switch (social.platform) {
                    @case ('facebook') { <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.5-1.5h1.4V5a18 18 0 0 0-2.1-.1c-2.1 0-3.6 1.3-3.6 3.8V11H8.3v3h2.4v7z" /> }
                    @case ('instagram') { <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8" /><circle cx="17.5" cy="6.5" r="1" /> }
                    @case ('linkedin') { <path d="M5 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 10h4v11H3zm7 0h3.8v1.5h.1a4.2 4.2 0 0 1 3.8-2.1c4 0 4.8 2.6 4.8 6V21h-4v-5c0-1.2 0-2.8-1.8-2.8s-2.1 1.3-2.1 2.8v5h-4z" /> }
                    @case ('youtube') { <path d="M23 7.1a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.8 15.5v-7l6 3.5z" /> }
                    @case ('x') { <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.6l7.3-8.4L2.1 2h6.5l4.5 6.6zm-1.1 18h1.7L7.6 3.9H5.8z" /> }
                    @case ('tiktok') { <path d="M19.6 7.1a6.2 6.2 0 0 1-3.8-1.3v8.4a6.2 6.2 0 1 1-5.4-6.1v3.4a2.9 2.9 0 1 0 2.1 2.8V2.5h3.3a6.3 6.3 0 0 0 3.8 3.8z" /> }
                    @case ('snapchat') { <path d="M12 2.2c-2.3 0-3.8 1.8-3.8 4.4 0 .8.1 1.6.2 2.4-.6.4-1.4.6-2.3.2-.4-.2-.9-.1-1.1.3-.2.4 0 .9.4 1.1.8.5 1.8.6 2.6.5-.7 1.8-2.1 3.1-4.2 3.8-.4.1-.6.5-.5.9.1.4.5.6.9.6.8 0 1.4.4 1.7 1.2.2.4.5.6.9.5 1.1-.2 2.1 0 3 .7.7.5 1.5.5 2.2 0 .9-.7 1.9-.9 3-.7.4.1.7-.1.9-.5.3-.8.9-1.2 1.7-1.2.4 0 .8-.2.9-.6.1-.4-.1-.8-.5-.9-2.1-.7-3.5-2-4.2-3.8.9.1 1.8 0 2.6-.5.4-.2.6-.7.4-1.1-.2-.4-.7-.5-1.1-.3-.9.4-1.7.2-2.3-.2.1-.8.2-1.6.2-2.4 0-2.6-1.5-4.4-3.8-4.4Z" /> }
                    @default { <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8" /><path d="M8 12h8M12 8v8" fill="none" stroke="currentColor" stroke-width="1.8" /> }
                  }
                </svg>
              </a>
            }
            <a class="whatsapp-social" [href]="whatsappHref" target="_blank" rel="noopener noreferrer" [attr.aria-label]="ar ? 'تواصل معنا عبر واتساب' : 'Message us on WhatsApp'"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4A9.8 9.8 0 1 1 12 21Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.4 0-.5.2-.7l.5-.6c.2-.2.2-.4.3-.6s0-.4-.1-.6-.7-1.7-1-2.3c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4 2.4 3.7 5.8 5c.8.3 1.4.5 1.9.6.8.2 1.5.2 2 .1.6-.1 1.8-.7 2.1-1.4s.3-1.3.2-1.4-.3-.3-.6-.5Z" /></svg></a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <small>© {{ year }} TADEED LAW. {{ ar ? 'جميع الحقوق محفوظة.' : 'All rights reserved.' }}</small>
        <span class="footer-note">{{ ar ? 'المحتوى المنشور لأغراض التوعية العامة ولا يُعد استشارة قانونية.' : 'Website information is general and does not constitute legal advice.' }}</span>
        <a class="footer-login" [routerLink]="['/', i18n.locale(), 'login']">{{ ar ? 'تسجيل الدخول' : 'Log in' }}</a>
      </div>
    </footer>
  `,
  styles: [`
    :host{display:block}
    .site-footer{background:var(--charcoal);color:var(--on-dark);padding:72px 0 0}
    .footer-main{width:100%;max-width:var(--container);margin:0 auto;padding:0 var(--gutter);display:grid;grid-template-columns:minmax(260px,1.25fr) minmax(150px,.65fr) minmax(240px,1fr);gap:56px}
    .footer-brand{display:inline-block}
    .footer-brand img{display:block;height:40px;width:auto}
    .footer-brand-block>p{margin:24px 0 10px;color:var(--on-dark-muted);font-size:17px;line-height:1.9;max-width:34ch}
    .footer-location{display:block;color:var(--on-dark-muted);font-size:14px;line-height:1.8}
    .footer-links h2,.footer-contact h2{margin:0 0 18px;color:var(--on-dark-muted);font-size:12px;letter-spacing:.16em;text-transform:uppercase;line-height:1.6}
    .footer-links a{display:block;padding:6px 0;color:var(--on-dark);font-size:16px;line-height:1.7;opacity:.86;text-decoration:none;transition:opacity .18s ease,color .18s ease}
    .footer-links a:hover{opacity:1;color:#D8BE93}
    .footer-contact a,.footer-contact span{color:var(--on-dark);font-size:16px;line-height:1.7;text-decoration:none}
    .footer-contact-link{display:flex;align-items:center;gap:12px;margin-bottom:10px}
    .footer-contact-link small{display:block;color:var(--on-dark-muted);font-size:12px;letter-spacing:.06em}
    .footer-contact-link strong{display:block;font-weight:400;direction:ltr;text-align:start}
    .contact-icon{display:grid;place-items:center;width:34px;height:34px;flex:none;border:1px solid var(--rule-inv)}
    .contact-icon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.4}
    .whatsapp-contact-icon svg path:first-child{fill:none;stroke:currentColor}
    .whatsapp-contact-icon svg path:last-child{fill:currentColor;stroke:none}
    .footer-phone{display:block;padding:3px 0;opacity:.86}
    .footer-phone:hover,.footer-email:hover{color:#D8BE93}
    .footer-email{display:block;padding:3px 0;opacity:.86;overflow-wrap:anywhere}
    .footer-hours{margin-top:16px;padding-top:14px;border-top:1px solid var(--rule-inv)}
    .footer-hours strong{display:block;margin-bottom:6px;color:var(--on-dark-muted);font-size:12px;letter-spacing:.06em;font-weight:400}
    .footer-hours span{display:flex;justify-content:space-between;gap:12px;color:var(--on-dark-muted);font-size:14px;padding:2px 0}
    .footer-hours b{font-weight:400;color:var(--on-dark);direction:ltr}
    .footer-consultation{display:inline-flex;align-items:center;gap:10px;min-height:48px;margin-top:22px;padding:0 22px;border:1px solid rgba(237,228,211,.4);color:var(--on-dark);font-size:16px;text-decoration:none;transition:background .18s ease,border-color .18s ease}
    .footer-consultation:hover{background:rgba(237,228,211,.08);border-color:var(--on-dark)}
    .footer-socials{display:flex;align-items:center;gap:14px;margin-top:24px;flex-wrap:wrap}
    .footer-socials>span{color:var(--on-dark-muted);font-size:12px;letter-spacing:.06em;margin-inline-end:2px}
    .footer-socials a{display:grid;place-items:center;width:34px;height:34px;border:1px solid var(--rule-inv);color:var(--on-dark);transition:border-color .18s ease,background .18s ease}
    .footer-socials a:hover{border-color:var(--on-dark);background:rgba(237,228,211,.08)}
    .footer-socials svg{width:17px;height:17px;fill:currentColor}
    .footer-socials svg[stroke]{fill:none}
    .footer-bottom{width:100%;max-width:var(--container);margin:56px auto 0;padding:20px var(--gutter);border-top:1px solid var(--rule-inv);display:flex;align-items:center;justify-content:space-between;gap:16px;color:var(--on-dark-muted);font-size:12px;line-height:1.8}
    .footer-note{max-width:60ch}
    .footer-login{color:var(--on-dark-muted);text-decoration:none;white-space:nowrap;border-bottom:1px solid transparent;transition:color .18s ease,border-color .18s ease}
    .footer-login:hover{color:var(--on-dark);border-color:var(--rule-inv)}
    @media(max-width:900px){
      .footer-main{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px}
      .footer-brand-block{grid-column:1/-1}
      .footer-contact{grid-column:2;grid-row:2}
      .footer-links{grid-column:1;grid-row:2}
      .footer-brand-block>p{max-width:46ch}
    }
    @media(max-width:700px){
      .site-footer{padding:48px 0 0}
      .footer-main{padding:0 20px;grid-template-columns:minmax(0,1fr);gap:30px}
      .footer-brand-block,.footer-links,.footer-contact{grid-column:1;grid-row:auto}
      .footer-brand img{height:34px}
      .footer-brand-block>p{font-size:16px}
      .footer-links{display:grid;grid-template-columns:1fr 1fr;column-gap:16px;row-gap:4px}
      .footer-links h2{grid-column:1/-1}
      .footer-links a{font-size:15px}
      .footer-consultation{width:100%;justify-content:center}
      .footer-bottom{margin-top:36px;padding:18px 20px;flex-direction:column;align-items:flex-start;gap:10px}
    }
    @media(prefers-reduced-motion:reduce){.footer-links a,.footer-consultation,.footer-socials a,.footer-login{transition:none!important}}
  `],
})

export class SiteFooterComponent {
  /** Router link to the consultation page, built from the shared route constant. */
  get consultationRoute(): string[] { return consultationLink(this.i18n.locale()); }

  readonly i18n = inject(LanguageService);
  private readonly api = inject(ApiService);
  readonly year = new Date().getFullYear();
  settings: PublicSiteSettings | null = null;
  constructor() {
    this.api.get<{ settings: PublicSiteSettings }>('/settings', { lang: this.i18n.locale() }).subscribe({
      next: (response) => this.settings = response.data.settings,
      error: () => undefined,
    });
  }
  get activeSocialLinks(): { platform: string; url: string }[] {
    return (this.settings?.socialLinks || []).filter((item) => item.isActive && item.url);
  }
  get otherPhones(): { number: string; label?: string }[] {
    const whatsappDigits = this.whatsappNumber.replace(/\D/g, '');
    return (this.settings?.contact?.phones || []).filter((phone) => phone.number.replace(/\D/g, '') !== whatsappDigits);
  }
  get whatsappNumber(): string { return this.settings?.contact?.whatsapp || '+966 53 847 7786'; }
  get whatsappHref(): string { return `https://wa.me/${this.whatsappNumber.replace(/\D/g, '')}`; }
  socialLabel(platform: string): string {
    const labels: Record<string, { en: string; ar: string }> = {
      facebook: { en: 'Facebook', ar: 'فيسبوك' }, instagram: { en: 'Instagram', ar: 'إنستغرام' },
      linkedin: { en: 'LinkedIn', ar: 'لينكد إن' }, youtube: { en: 'YouTube', ar: 'يوتيوب' },
      x: { en: 'X', ar: 'إكس' }, tiktok: { en: 'TikTok', ar: 'تيك توك' }, snapchat: { en: 'Snapchat', ar: 'سناب شات' },
    };
    return labels[platform]?.[this.ar ? 'ar' : 'en'] || platform;
  }
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
}
