import { Component, HostListener, Input, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { SERVICE_OFFERINGS } from '../service-catalog';
import { consultationLink } from '../../core/public-routes';

@Component({
  selector: 'app-site-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  host: { '[class.overlay]': 'overlay', '[class.stuck]': 'overlay && scrolled' },
  template: `
    <header class="site-header" [attr.dir]="i18n.direction()">
      <div class="head">
        <a class="brand" [routerLink]="['/', i18n.locale()]" [attr.aria-label]="ar ? 'تعضيد، الصفحة الرئيسية' : 'Tadeed Law, home'">
          <img [src]="light ? 'assets/brand/tadeed-lockup-light.png' : 'assets/brand/tadeed-lockup-dark.png'" [alt]="ar ? 'تعضيد، مكتب محاماة واستشارات قانونية' : 'Tadeed Law Firm'" width="1071" height="176" />
        </a>

        <nav class="main-nav" [class.open]="menuOpen" [attr.aria-label]="ar ? 'التنقل الرئيسي' : 'Main navigation'">
          <a [routerLink]="['/', i18n.locale()]" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="closeMenus()">{{ ar ? 'الرئيسية' : 'Home' }}</a>
          <div class="nav-services" [class.expanded]="servicesOpen">
            <button class="services-toggle" type="button" (click)="servicesOpen = !servicesOpen" [attr.aria-expanded]="servicesOpen" aria-controls="services-menu">
              {{ ar ? 'الخدمات' : 'Services' }}<span class="chev" aria-hidden="true"></span>
            </button>
            <div class="services-menu" id="services-menu" [class.visible]="servicesOpen">
              <a [routerLink]="['/', i18n.locale(), 'services']" routerLinkActive="active" (click)="closeMenus()">{{ ar ? 'جميع الخدمات' : 'All services' }}</a>
              @for (service of services; track service.id) {
                <a [routerLink]="['/', i18n.locale(), 'services', service.id]" (click)="closeMenus()">{{ ar ? service.ar : service.en }}</a>
              }
            </div>
          </div>
          <a [routerLink]="['/', i18n.locale(), 'about']" routerLinkActive="active" (click)="closeMenus()">{{ ar ? 'من نحن' : 'About us' }}</a>
          <a [routerLink]="['/', i18n.locale(), 'articles']" routerLinkActive="active" (click)="closeMenus()">{{ ar ? 'المدونات' : 'Blog' }}</a>
          <a [routerLink]="consultationRoute" routerLinkActive="active" (click)="closeMenus()">{{ ar ? 'استشارة' : 'Consultation' }}</a>
          <a class="nav-login" [routerLink]="['/', i18n.locale(), 'login']" (click)="closeMenus()">{{ ar ? 'تسجيل الدخول' : 'Log in' }}</a>
        </nav>

        <div class="head-actions">
          <a class="login" [routerLink]="['/', i18n.locale(), 'login']" routerLinkActive="active" (click)="closeMenus()">{{ ar ? 'تسجيل الدخول' : 'Log in' }}</a>
          <div class="lang-wrap">
            <button class="lang" type="button" (click)="languageMenuOpen = !languageMenuOpen" [attr.aria-expanded]="languageMenuOpen" aria-haspopup="menu" [attr.aria-label]="ar ? 'اختيار اللغة' : 'Choose language'">
              {{ currentLanguageLabel }}<span class="chev" aria-hidden="true"></span>
            </button>
            @if (languageMenuOpen) {
              <div class="lang-menu" role="menu">
                <button type="button" role="menuitemradio" [attr.aria-checked]="i18n.locale() === 'ar'" [class.on]="i18n.locale() === 'ar'" (click)="changeLanguage('ar')">العربية</button>
                <button type="button" role="menuitemradio" [attr.aria-checked]="i18n.locale() === 'en'" [class.on]="i18n.locale() === 'en'" (click)="changeLanguage('en')">English</button>
                <button type="button" role="menuitemradio" [attr.aria-checked]="i18n.locale() === 'zh'" [class.on]="i18n.locale() === 'zh'" (click)="changeLanguage('zh')">中文</button>
              </div>
            }
          </div>
          <button class="menu-toggle" [class.open]="menuOpen" type="button" (click)="menuOpen = !menuOpen" [attr.aria-expanded]="menuOpen" [attr.aria-label]="menuOpen ? (ar ? 'إغلاق القائمة' : 'Close menu') : (ar ? 'فتح القائمة' : 'Open menu')"><span></span><span></span></button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host{display:block;position:sticky;top:0;z-index:100}
    :host(.overlay){position:absolute;inset-block-start:0;inset-inline:0;width:100%}
    :host(.overlay.stuck){position:fixed;top:0;inset-inline:0;box-shadow:0 2px 18px rgba(20,18,15,.14)}
    :host(.overlay:not(.stuck)) .site-header{background:transparent;border-bottom-color:rgba(237,228,211,.22)}
    :host(.overlay:not(.stuck)) .main-nav>a,:host(.overlay:not(.stuck)) .services-toggle{color:var(--on-dark)}
    :host(.overlay:not(.stuck)) .main-nav>a:hover,:host(.overlay:not(.stuck)) .main-nav>a.active{color:#fff}
    :host(.overlay:not(.stuck)) .login,:host(.overlay:not(.stuck)) .lang{color:var(--on-dark);border-color:rgba(237,228,211,.42)}
    :host(.overlay:not(.stuck)) .menu-toggle{border-color:rgba(237,228,211,.42)}
    :host(.overlay:not(.stuck)) .menu-toggle span{background:var(--on-dark)}
    :host(.overlay:not(.stuck)) .main-nav.open{background:var(--sand);border-bottom:1px solid var(--rule)}
    :host(.overlay:not(.stuck)) .main-nav.open>a,:host(.overlay:not(.stuck)) .main-nav.open .services-toggle{color:var(--body)}
    .site-header{background:var(--sand);border-bottom:1px solid var(--rule)}
    .head{width:100%;max-width:var(--container);margin:0 auto;padding:0 var(--gutter);height:92px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;column-gap:24px}
    .brand{display:flex;align-items:center;justify-self:start;min-width:0;padding:0;border-bottom:0;line-height:0}
    .brand img{display:block;height:44px;width:auto}
    .main-nav{display:flex;align-items:center;justify-content:center;gap:32px;grid-column:2}
    .main-nav>a,.services-toggle{position:relative;color:var(--body);font-size:var(--size-5);line-height:1.5;white-space:nowrap;text-decoration:none;transition:color .18s ease}
    .main-nav>a:after,.services-toggle:after{content:'';position:absolute;inset-inline:0;bottom:-6px;height:1px;background:var(--gold);transform:scaleX(0);transition:transform .22s ease}
    .main-nav>a:hover,.main-nav>a.active,.services-toggle:hover{color:var(--ink)}
    .main-nav>a:hover:after,.main-nav>a.active:after{transform:scaleX(1)}
    .nav-services{position:relative}
    .services-toggle{display:inline-flex;align-items:center;gap:8px;padding:0;border:0;background:none;font-family:inherit;cursor:pointer}
    .chev{display:block;width:6px;height:6px;margin-top:-3px;border-right:1px solid currentColor;border-bottom:1px solid currentColor;transform:rotate(45deg);transition:transform .2s ease}
    .nav-services.expanded .chev{margin-top:3px;transform:rotate(225deg)}
    .services-menu{position:absolute;top:calc(100% + 20px);inset-inline-start:-16px;z-index:10;display:none;min-width:280px;padding:8px 0;border:1px solid var(--rule);background:var(--surface);box-shadow:0 18px 40px rgba(45,41,34,.08)}
    .services-menu.visible{display:block}
    .services-menu a{display:block;padding:9px 18px;color:var(--body);font-size:var(--size-6);text-decoration:none;transition:color .16s ease,background .16s ease}
    .services-menu a:hover{color:var(--ink);background:rgba(45,41,34,.04)}
    .services-menu a:first-child{padding-bottom:12px;margin-bottom:6px;border-bottom:1px solid var(--rule);color:var(--muted)}
    .head-actions{display:flex;align-items:center;gap:14px;justify-self:end;grid-column:3}
    .login{display:inline-flex;align-items:center;min-height:36px;padding:0 14px;border:1px solid var(--rule-strong);color:var(--ink);font-size:var(--size-6);text-decoration:none;transition:border-color .18s ease,background .18s ease}
    .login:hover,.login.active{border-color:var(--ink);background:rgba(45,41,34,.04)}
    .lang-wrap{position:relative}
    .lang{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:0 12px;border:1px solid var(--rule-strong);background:transparent;color:var(--ink);font-family:inherit;font-size:var(--size-6);letter-spacing:.04em;cursor:pointer;transition:border-color .18s ease,background .18s ease}
    .lang:hover{border-color:var(--ink);background:rgba(45,41,34,.04)}
    .lang-menu{position:absolute;top:calc(100% + 8px);inset-inline-start:0;z-index:40;min-width:150px;padding:6px 0;border:1px solid var(--rule);background:var(--surface);box-shadow:0 16px 36px rgba(45,41,34,.1)}
    .lang-menu button{display:block;width:100%;padding:9px 16px;border:0;background:none;color:var(--body);font-family:inherit;font-size:15px;line-height:1.6;text-align:start;cursor:pointer}
    .lang-menu button:hover{background:rgba(45,41,34,.05);color:var(--ink)}
    .lang-menu button.on{color:var(--ink);background:rgba(45,41,34,.06)}
    .nav-login{display:none}
    .menu-toggle{display:none;width:38px;height:36px;padding:0;border:1px solid var(--rule-strong);background:transparent;flex-direction:column;align-items:center;justify-content:center;gap:5px;cursor:pointer}
    .menu-toggle span{display:block;width:16px;height:1px;background:var(--ink);transition:transform .2s ease,opacity .2s ease}
    .menu-toggle.open span:first-child{transform:translateY(3px) rotate(45deg)}
    .menu-toggle.open span:last-child{transform:translateY(-3px) rotate(-45deg)}
    @media(min-width:761px){
      .nav-services:hover .services-menu,.nav-services:focus-within .services-menu{display:block}
    }
    @media(max-width:1120px){
      .main-nav{gap:20px}
      .main-nav>a,.services-toggle{font-size:16px}
      .head-actions{gap:10px}
    }
    @media(max-width:900px){
      .head{grid-template-columns:auto 1fr auto;column-gap:16px}
      .brand img{height:36px}
      .main-nav{gap:16px}
      .main-nav>a,.services-toggle{font-size:15px}
      .login{padding:0 10px;font-size:13px}
    }
    @media(max-width:760px){
      .head{height:68px;padding:0 20px;grid-template-columns:1fr auto}
      .head-actions{grid-column:auto}
      .brand img{height:34px}
      .menu-toggle{display:flex}
      .nav-login{display:flex}
      .main-nav{position:fixed;inset-block-start:68px;inset-block-end:0;inset-inline:0;z-index:9;display:none;flex-direction:column;align-items:stretch;gap:0;padding:8px 20px 30px;overflow-y:auto;border-bottom:0;background:var(--sand)}
      .main-nav.open{display:flex}
      .main-nav>a,.services-toggle{min-height:56px;display:flex;align-items:center;width:100%;border-bottom:1px solid var(--rule);font-size:17px}
      .nav-login{margin-top:auto;border-top:1px solid var(--rule);border-bottom:0!important;color:var(--muted)}
      .main-nav>a:after,.services-toggle:after{display:none}
      .nav-services{width:100%}
      .services-toggle{justify-content:space-between;padding:0}
      .services-menu{position:static;display:none;min-width:0;padding:0 0 8px;border:0;box-shadow:none;background:transparent}
      .services-menu.visible{display:block}
      .services-menu a{padding:9px 0 9px 14px;font-size:15px}
      .login{display:none}
    }
    @media(prefers-reduced-motion:reduce){.main-nav>a,.services-toggle,.chev,.lang,.login,.menu-toggle span{transition:none!important}}
  `],
})
export class SiteNavbarComponent {
  /** Router link to the consultation page, built from the shared route constant. */
  get consultationRoute(): string[] { return consultationLink(this.i18n.locale()); }

  readonly i18n = inject(LanguageService);
  private readonly router = inject(Router);
  readonly services = SERVICE_OFFERINGS;
  /** Sits over a full-bleed hero photograph instead of on the sand band. */
  @Input() overlay = false;
  scrolled = false;
  get light(): boolean { return this.overlay && !this.scrolled; }
  @HostListener('window:scroll')
  onWindowScroll(): void { this.scrolled = (typeof window !== 'undefined' ? window.scrollY : 0) > 60; }
  menuOpen = false;
  servicesOpen = false;
  languageMenuOpen = false;
  get onServicesRoute(): boolean { return this.router.url.includes(`/${this.i18n.locale()}/services`); }
  @HostListener('document:keydown.escape')
  onEscape(): void { this.closeMenus(); }
  closeMenus(): void { this.menuOpen = false; this.servicesOpen = false; this.languageMenuOpen = false; }
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
  get currentLanguageLabel(): string {
    const locale = this.i18n.locale();
    return locale === 'ar' ? 'العربية' : locale === 'zh' ? '中文' : 'English';
  }
  changeLanguage(locale: 'ar' | 'en' | 'zh'): void { this.languageMenuOpen = false; this.i18n.setLocale(locale); }
}
