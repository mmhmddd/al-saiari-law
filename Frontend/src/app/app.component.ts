import { Component, HostListener, OnDestroy, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { ApiService } from './core/services/api.service';
import { LanguageService } from './core/services/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    @if (showIntro) {
      <div class="site-intro" [class.site-intro--leaving]="introLeaving" role="status" aria-label="Al Saiari Law Firm">
        <div class="intro-frame" aria-hidden="true"></div>
        <div class="intro-content">
          <span class="intro-orbit intro-orbit--outer" aria-hidden="true"></span>
          <span class="intro-orbit intro-orbit--inner" aria-hidden="true"></span>
          <img class="intro-logo" src="assets/brand/al-saiari-logo-transparent.png" alt="Al Saiari Law Firm" />
          <span class="intro-rule" aria-hidden="true"></span>
          <p>LEGAL COUNSEL <i>·</i> CLARITY <i>·</i> TRUST</p>
        </div>
      </div>
    }
    <router-outlet />
    @if (showWhatsappFloat) {
      <a class="site-whatsapp-float" [href]="whatsappLink" target="_blank" rel="noopener noreferrer" [attr.aria-label]="whatsappAccessibleLabel">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.01L2.25 22l5.14-1.35A9.9 9.9 0 1 0 12.04 2Zm0 18.03a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.05.8.82-2.97-.2-.31a8.13 8.13 0 1 1 6.86 3.79Zm4.46-6.08c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.74-1.8-.2-.48-.4-.42-.54-.43h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.09 3.62.57.25 1.01.39 1.36.5.57.18 1.09.15 1.5.09.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>
      </a>
    }
    @if (welcomeOpen) {
      <div class="welcome-backdrop" (click)="minimizeWelcome()">
        <section class="welcome-dialog" role="dialog" aria-modal="true" [attr.dir]="i18n.direction()" aria-labelledby="welcome-title" (click)="$event.stopPropagation()">
          <button class="welcome-close" type="button" (click)="minimizeWelcome()" [attr.aria-label]="closeLabel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
          <div class="welcome-image">
            <img src="assets/brand/legal-office-hero-poster.jpg" alt="" />
            <span class="welcome-image-shade"></span>
            <div class="welcome-promo-copy">
              <span>{{ welcomeEyebrow }}</span>
              <h2 id="welcome-title">{{ welcomeTitle }}</h2>
              <i aria-hidden="true"></i>
            </div>
          </div>
          <div class="welcome-copy">
            <p>{{ welcomeDescription }}</p>
            <div class="welcome-actions">
              <a class="welcome-book" [routerLink]="['/', i18n.locale(), 'consultation']" (click)="dismissWelcome()">{{ bookLabel }} <span aria-hidden="true">↗</span></a>
              <a class="welcome-whatsapp" [href]="whatsappLink" target="_blank" rel="noopener noreferrer" (click)="dismissWelcome()"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.48 15.01L2.25 22l5.14-1.35A9.9 9.9 0 1 0 12.04 2Zm0 18.03a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.05.8.82-2.97-.2-.31a8.13 8.13 0 1 1 6.86 3.79Zm4.46-6.08c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.74-1.8-.2-.48-.4-.42-.54-.43h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.31.98 2.47c.12.16 1.69 2.58 4.09 3.62.57.25 1.01.39 1.36.5.57.18 1.09.15 1.5.09.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>{{ whatsappLabel }}</a>
            </div>
            <div class="welcome-trust"><span></span>{{ trustLabel }}<span></span></div>
          </div>
        </section>
      </div>
    }
  `,
  styles: [`
    :host{display:block}
    .site-intro{position:fixed;z-index:99999;inset:0;display:grid;place-items:center;overflow:hidden;background:radial-gradient(ellipse at 50% 43%,#292722 0%,#171716 48%,#0b0b0b 100%);opacity:1;transition:opacity .58s cubic-bezier(.65,0,.35,1)}
    .site-intro:before{position:absolute;inset:0;content:'';background:radial-gradient(ellipse at center,#ffffff0c,transparent 58%);pointer-events:none}
    .site-intro--leaving{opacity:0;pointer-events:none}
    .intro-frame{position:absolute;inset:clamp(14px,2.4vw,32px);border:1px solid #c6a66b35;opacity:0;animation:frame-appear .8s .15s ease-out forwards}
    .intro-frame:before,.intro-frame:after{position:absolute;width:36px;height:36px;content:'';border-color:#c6a66b95;border-style:solid}
    .intro-frame:before{inset:12px auto auto 12px;border-width:1px 0 0 1px}
    .intro-frame:after{inset:auto 12px 12px auto;border-width:0 1px 1px 0}
    .intro-content{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(620px,88vw);min-height:360px;padding:50px 24px}
    .intro-logo{position:relative;z-index:1;display:block;width:min(440px,76vw);max-height:190px;object-fit:contain;filter:brightness(0) invert(1);opacity:0;transform:translateY(14px) scale(.97);animation:logo-appear .9s .2s cubic-bezier(.2,.7,.2,1) forwards}
    .intro-orbit{position:absolute;left:50%;top:50%;display:block;border:1px solid #c6a66b20;border-radius:50%;transform:translate(-50%,-50%) scale(.94);opacity:0;animation:orbit-appear 1.1s ease-out forwards}
    .intro-orbit--outer{width:min(590px,86vw);aspect-ratio:1.9/1;animation-delay:.05s}
    .intro-orbit--inner{width:min(520px,78vw);aspect-ratio:1.9/1;border-color:#c6a66b30;animation-delay:.18s}
    .intro-rule{width:0;height:1px;margin-top:23px;background:linear-gradient(90deg,transparent,#c6a66b,transparent);animation:rule-appear .7s .55s ease-out forwards}
    .intro-content p{margin:14px 0 0;color:#f4f1eb;font:10px Georgia,'Times New Roman',serif;letter-spacing:.24em;opacity:0;animation:caption-appear .6s .68s ease-out forwards}
    .intro-content p i{padding:0 7px;color:#c6a66b;font-style:normal}
    @keyframes logo-appear{to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes orbit-appear{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
    @keyframes rule-appear{to{width:min(180px,42vw)}}
    @keyframes caption-appear{to{opacity:.86}}
    @keyframes frame-appear{to{opacity:1}}
    @media(max-width:600px){.intro-content{min-height:280px}.intro-logo{width:min(360px,80vw)}.intro-content p{font-size:8px;letter-spacing:.18em}.intro-orbit--outer{width:86vw}.intro-orbit--inner{width:76vw}}
    @media(prefers-reduced-motion:reduce){.site-intro,.intro-frame,.intro-logo,.intro-orbit,.intro-rule,.intro-content p{animation:none!important;transition:none!important;opacity:1;transform:none}.intro-rule{width:min(180px,42vw)}}
  `, `
    .welcome-backdrop{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;overflow-y:auto;padding:24px;background:#11110fba;backdrop-filter:blur(8px);animation:welcome-backdrop-in .32s ease both}
    .welcome-dialog{position:relative;width:min(470px,100%);overflow:hidden;border:1px solid #d4bb8b;border-radius:18px;background:#fffdfa;color:#22211d;box-shadow:0 32px 110px #0008;animation:welcome-dialog-in .52s cubic-bezier(.2,.8,.2,1) both}
    .welcome-close{position:absolute;top:15px;right:15px;z-index:4;display:grid;place-items:center;width:46px;height:46px;border:1px solid #fff;border-radius:50%;background:#171614e8;color:#fff;cursor:pointer;box-shadow:0 4px 16px #0005;backdrop-filter:blur(8px);transition:transform .2s ease,background .2s ease}.welcome-close svg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}.welcome-close:hover{transform:rotate(90deg) scale(1.06);background:#a9854c;color:#171614}
    .welcome-image{position:relative;height:clamp(320px,44vh,390px);overflow:hidden;background:#25231e}
    .welcome-image>img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 48%;filter:saturate(.86) contrast(1.06);animation:welcome-image-in 1.2s ease both}
    .welcome-image-shade{position:absolute;inset:0;background:linear-gradient(0deg,#11100ef5 0%,#11100ec7 34%,#11100e20 77%),linear-gradient(90deg,#11100e35,transparent 82%)}
    .welcome-image-caption{position:absolute;z-index:1;top:25px;inset-inline-start:26px;color:#fff;font:12px Georgia,'Times New Roman',serif;letter-spacing:.2em;text-shadow:0 2px 14px #0008}.welcome-promo-copy{position:absolute;z-index:2;inset-inline:28px;bottom:31px;text-align:start;color:#fff}.welcome-promo-copy>span{display:block;margin-bottom:12px;color:#e8c98c;font-size:13px;font-weight:700;letter-spacing:.08em}.welcome-promo-copy h2{max-width:390px;margin:0;color:#fff;font-size:clamp(32px,5vw,45px);font-weight:700;line-height:1.45;text-wrap:balance;text-shadow:0 3px 20px #0008}.welcome-promo-copy i{display:block;width:58px;height:3px;margin-top:19px;border-radius:4px;background:#d7b877}
    .welcome-copy{padding:22px 28px 25px;text-align:center}
    .welcome-eyebrow{color:#917443;font-size:12px;font-weight:750;letter-spacing:.15em;text-transform:uppercase}
    
    .welcome-copy>p{max-width:540px;margin:0 auto;color:#68645c;font-size:15px;line-height:1.9}
    .welcome-actions{display:grid;grid-template-columns:1fr;gap:10px;margin-top:19px}
    .welcome-actions a{display:inline-flex;align-items:center;justify-content:center;gap:11px;min-height:54px;padding:0 20px;border:1px solid transparent;border-radius:10px;font-size:15px;font-weight:700;text-decoration:none;transition:transform .2s ease,background .2s ease,border-color .2s ease,box-shadow .2s ease}
    .welcome-actions a:hover{transform:translateY(-2px)}.welcome-book{background:linear-gradient(135deg,#d9bd82,#b89458);color:#171614;box-shadow:0 9px 22px #17161424}.welcome-book span{font-size:17px}.welcome-book:hover{background:#e2ca99;box-shadow:0 12px 26px #1716142b}
    .welcome-whatsapp{border-color:#1eaa5b!important;background:#20b85f;color:#fff;box-shadow:0 8px 20px #20b85f35}.welcome-whatsapp svg{display:block;width:21px;height:21px;flex:none;fill:currentColor}.welcome-whatsapp:hover{border-color:#168c47!important;background:#168c47;box-shadow:0 11px 25px #168c4740}
    .welcome-trust{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:16px;color:#938d81;font-size:11px;letter-spacing:.14em;text-transform:uppercase}.welcome-trust span{width:28px;height:1px;background:#c7ac78}
    .site-whatsapp-float{position:fixed;z-index:9998;inset-inline-end:24px;bottom:calc(24px + env(safe-area-inset-bottom,0px));display:grid;place-items:center;width:60px;height:60px;border:1px solid #ffffffa8;border-radius:50%;background:linear-gradient(145deg,#2be477,#16a34a);color:#fff;box-shadow:0 10px 28px #12833c55,0 0 0 6px #25d36618;transition:transform .22s ease,box-shadow .22s ease,filter .22s ease}.site-whatsapp-float svg{display:block;width:31px;height:31px;fill:currentColor}.site-whatsapp-float:hover{transform:translateY(-4px) scale(1.04);box-shadow:0 15px 34px #12833c70,0 0 0 8px #25d36620;filter:saturate(1.08)}.site-whatsapp-float:focus-visible{outline:3px solid #171614;outline-offset:4px}

    @keyframes welcome-backdrop-in{from{opacity:0}to{opacity:1}}@keyframes welcome-dialog-in{from{opacity:0;transform:translateY(20px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes welcome-image-in{from{transform:scale(1.06);opacity:.7}to{transform:scale(1);opacity:1}}
    @media(max-width:560px){.welcome-backdrop{padding:12px;align-items:center;overscroll-behavior:contain}.welcome-dialog{width:100%;max-height:calc(100dvh - 24px);overflow-y:auto;border-radius:16px;overscroll-behavior:contain}.welcome-close{top:10px;right:10px;width:42px;height:42px}.welcome-image{height:clamp(260px,40dvh,340px)}.welcome-image-caption{inset-inline-start:20px;top:20px;font-size:10px}.welcome-promo-copy{inset-inline:22px;bottom:23px}.welcome-promo-copy>span{font-size:12px;margin-bottom:8px}.welcome-promo-copy h2{font-size:clamp(29px,8vw,38px);line-height:1.45}.welcome-promo-copy i{margin-top:14px}.welcome-copy{padding:19px 17px 18px}.welcome-eyebrow{font-size:11px}.welcome-copy>p{font-size:14px;line-height:1.7}.welcome-actions{gap:9px;margin-top:15px}.welcome-actions a{min-height:50px;padding-inline:15px;font-size:14px}.welcome-trust{margin-top:15px;font-size:9px}.site-whatsapp-float{inset-inline-end:17px;bottom:calc(17px + env(safe-area-inset-bottom,0px));width:54px;height:54px}.site-whatsapp-float svg{width:28px;height:28px}}
    @media(prefers-reduced-motion:reduce){.welcome-backdrop,.welcome-dialog,.welcome-image>img{animation:none!important}.welcome-close,.welcome-actions a,.site-whatsapp-float{transition:none}}
  `],
})
export class AppComponent implements OnDestroy {
  private readonly api = inject(ApiService);
  private readonly document = inject(DOCUMENT);
  readonly i18n = inject(LanguageService);
  showIntro = false;
  introLeaving = false;
  welcomeOpen = false;
  private phone = '+966570907930';
  private leaveTimer?: ReturnType<typeof setTimeout>;
  private removeTimer?: ReturnType<typeof setTimeout>;
  private welcomeTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    if (typeof window === 'undefined') return;

    this.showIntro = true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const visibleDuration = reducedMotion ? 700 : 2050;
    const exitDuration = reducedMotion ? 0 : 580;
    this.leaveTimer = setTimeout(() => this.introLeaving = true, visibleDuration);
    this.removeTimer = setTimeout(() => this.showIntro = false, visibleDuration + exitDuration);
    this.welcomeTimer = setTimeout(() => this.showWelcome(), 5000);

    this.api.get<{ settings?: { contact?: { whatsapp?: string } } }>('/settings').subscribe({
      next: (response) => { this.phone = response.data.settings?.contact?.whatsapp || this.phone; },
      error: () => undefined,
    });
  }

  get ar(): boolean { return this.i18n.locale() === 'ar'; }
  get zh(): boolean { return this.i18n.locale() === 'zh'; }
  get showWhatsappFloat(): boolean {
    const segments = (this.document.location?.pathname || '').split('/').filter(Boolean);
    const locale = segments[0];
    const page = segments[1] || '';
    return ['ar', 'en', 'zh'].includes(locale) && !!page && !['admin', 'login', 'register', 'forgot-password', 'reset-password'].includes(page);
  }
  get whatsappAccessibleLabel(): string { return this.ar ? 'تواصل معنا عبر واتساب' : this.zh ? '通过 WhatsApp 联系我们' : 'Contact us on WhatsApp'; }
  get welcomeEyebrow(): string { return this.ar ? '\u0627\u0644\u0633\u064a\u0627\u0631\u064a \u0644\u0644\u0645\u062d\u0627\u0645\u0627\u0629 \u0648\u0627\u0644\u0627\u0633\u062a\u0634\u0627\u0631\u0627\u062a' : this.zh ? '\u6cd5\u5f8b\u54a8\u8be2\u4e0e\u4ee3\u7406' : 'LEGAL COUNSEL & ADVISORY'; }
  get welcomeTitle(): string { return this.ar ? '\u0627\u062d\u062c\u0632 \u0627\u0633\u062a\u0634\u0627\u0631\u062a\u0643 \u0627\u0644\u0623\u0648\u0644\u0649 \u0645\u062c\u0627\u0646\u064b\u0627' : this.zh ? '\u514d\u8d39\u9884\u7ea6\u60a8\u7684\u9996\u6b21\u6cd5\u5f8b\u54a8\u8be2' : 'Book your first consultation free'; }
  get welcomeDescription(): string { return this.ar ? '\u062a\u062d\u062f\u062b \u0645\u0639 \u0641\u0631\u064a\u0642\u0646\u0627 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064a \u0648\u0627\u0628\u062f\u0623 \u0628\u0631\u0624\u064a\u0629 \u0623\u0648\u0636\u062d \u0644\u062e\u0637\u0648\u062a\u0643 \u0627\u0644\u0642\u0627\u062f\u0645\u0629.' : this.zh ? '\u4e0e\u6211\u4eec\u7684\u6cd5\u5f8b\u56e2\u961f\u6c9f\u901a\uff0c\u4e3a\u60a8\u7684\u4e0b\u4e00\u6b65\u884c\u52a8\u83b7\u5f97\u6e05\u6670\u5efa\u8bae\u3002' : 'Talk with our legal team and get clear guidance for your next step.'; }
  get bookLabel(): string { return this.ar ? '\u0627\u062d\u062c\u0632 \u0627\u0633\u062a\u0634\u0627\u0631\u062a\u0643 \u0627\u0644\u0623\u0648\u0644\u0649 \u0645\u062c\u0627\u0646\u064b\u0627' : this.zh ? '\u514d\u8d39\u9884\u7ea6\u54a8\u8be2' : 'Book a free consultation'; }
  get whatsappLabel(): string { return this.ar ? '\u062a\u0648\u0627\u0635\u0644 \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628' : this.zh ? '\u901a\u8fc7 WhatsApp \u8054\u7cfb\u6211\u4eec' : 'Contact us on WhatsApp'; }
  get closeLabel(): string { return this.ar ? '\u0625\u063a\u0644\u0627\u0642' : this.zh ? '\u5173\u95ed' : 'Close'; }
  get trustLabel(): string { return this.ar ? '\u0648\u0636\u0648\u062d \u00b7 \u062b\u0642\u0629 \u00b7 \u062e\u0628\u0631\u0629' : this.zh ? '\u6e05\u6670 \u00b7 \u4fe1\u4efb \u00b7 \u7ecf\u9a8c' : 'CLARITY  ?  TRUST  ?  EXPERIENCE'; }
  get whatsappLink(): string { const digits = this.phone.replace(/\D/g, ''); return `https://wa.me/${digits || '966570907930'}`; }

  @HostListener('document:keydown.escape') onEscape(): void { if (this.welcomeOpen) this.minimizeWelcome(); }

  minimizeWelcome(): void { this.welcomeOpen = false; }
  dismissWelcome(): void { this.welcomeOpen = false; }

  private showWelcome(): void {
    const firstPath = this.document.location?.pathname.split('/').filter(Boolean)[1] || '';
    if (['admin', 'login', 'register', 'forgot-password', 'reset-password'].includes(firstPath)) return;
    this.welcomeOpen = true;
  }

  ngOnDestroy(): void {
    if (this.leaveTimer) clearTimeout(this.leaveTimer);
    if (this.removeTimer) clearTimeout(this.removeTimer);
    if (this.welcomeTimer) clearTimeout(this.welcomeTimer);
  }
}
