import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';



@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="hero" [attr.dir]="ar ? 'rtl' : 'ltr'" aria-labelledby="home-title">
      <div class="hero-content">
        <h1 id="home-title">{{ ar ? content.titleAr : content.titleEn }}<em>{{ ar ? content.accentAr : content.accentEn }}</em></h1>
        <p class="hero-description">{{ ar ? content.descriptionAr : content.descriptionEn }}</p>
        <div class="hero-actions"><a class="hero-primary" [routerLink]="['/', i18n.locale(), 'consultation']"><span class="button-copy">{{ ar ? content.primaryAr : content.primaryEn }}</span><span class="button-icon" aria-hidden="true">↗</span></a><a class="hero-secondary" [routerLink]="['/', i18n.locale(), 'services']"><span class="button-copy">{{ ar ? content.secondaryAr : content.secondaryEn }}</span><span class="button-icon" aria-hidden="true">↗</span></a></div>
        <div class="hero-caption"><span class="hero-location"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10.2c0 5.1-8 11-8 11s-8-5.9-8-11a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>{{ ar ? 'الرياض، المملكة العربية السعودية' : 'Riyadh, Saudi Arabia' }}</span><i aria-hidden="true"></i><a class="hero-phone" href="tel:+966570907930" [attr.aria-label]="ar ? 'اتصل بنا على +966 57 090 7930' : 'Call us at +966 57 090 7930'">+966 57 090 7930</a><a class="hero-whatsapp" href="https://wa.me/966570907930" target="_blank" rel="noopener noreferrer" [attr.aria-label]="ar ? 'تواصل معنا عبر واتساب' : 'Contact us on WhatsApp'"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.5a12 12 0 0 0-10.3 18.2L4 28l6.5-1.7A12 12 0 1 0 16 3.5Z"/><path d="M19.1 17.4c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a9 9 0 0 1-2.6-1.6 9.7 9.7 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6-.7-1.8-1-2.4-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9 1.3 3.4 1.5 3.6 2.5 3.8 6 5.3a20 20 0 0 0 2 .7c.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.5Z"/></svg></a></div>
      </div>
      <div class="hero-art" role="img" [attr.aria-label]="ar ? 'ميزان العدالة والمستندات القانونية ومطرقة القاضي في مكتب محاماة' : 'Scales of justice, legal documents and a gavel in a law office'">
        <div class="art-image"></div>
        <video class="art-video" autoplay muted loop playsinline preload="metadata" poster="assets/brand/legal-office-hero-poster.jpg" aria-hidden="true" tabindex="-1">
          <source src="assets/brand/legal-office-hero.mp4" type="video/mp4" />
        </video>
        <div class="art-shade"></div><div class="art-frame"></div>
        <div class="art-seal" aria-hidden="true"><img src="assets/consultation-logo-watermark.png" alt="" /></div>
      </div>
    </section>
  `,
  styles: [`
    :host{display:block}.hero{min-height:clamp(660px,calc(100svh - 94px),900px);display:grid;grid-template-columns:1fr;position:relative;background:#171614;color:#fff;overflow:hidden;isolation:isolate}.hero-content{z-index:1;align-self:center;width:min(860px,72%);padding:70px 4vw 100px clamp(25px,10vw,160px);animation:hero-enter .8s both}.hero-kicker{display:flex;align-items:center;gap:15px;color:#e2c99d;font:13px 'Times New Roman',Georgia,serif;letter-spacing:.19em;margin:0 0 34px}.hero-kicker span{display:block;width:43px;height:1px;background:#c9aa75}.hero h1{font:400 clamp(72px,8.5vw,122px)/1 'Times New Roman',Georgia,serif;letter-spacing:-.045em;margin:0;max-width:900px;animation:hero-enter .9s .08s both}.hero h1 em{display:block;font-style:normal;color:#d1b17c}.hero-description{max-width:620px;color:#e1ded7;font-size:20px;line-height:1.85;margin:34px 0 38px;animation:hero-enter .9s .16s both}.hero-actions{display:flex;align-items:center;gap:32px;animation:hero-enter .9s .24s both}.hero-primary{display:flex;align-items:center;justify-content:space-between;gap:36px;background:#f5f1e9;color:#171614;padding:21px 24px;min-width:270px;font-size:17px;border-radius:3px;box-shadow:0 10px 35px #0003;transition:transform .22s ease,background .22s ease,box-shadow .22s ease}.hero-primary:hover{background:#d7c29a;transform:translateY(-3px);box-shadow:0 16px 42px #0005}.hero-primary:focus-visible,.hero-secondary:focus-visible{outline:3px solid #dfbe83;outline-offset:5px}.hero-primary span{display:grid;place-items:center;width:31px;height:31px;border-radius:50%;background:#e5ddcd;color:#795f36;font-size:19px;transition:transform .2s ease,background .2s ease}.hero-primary:hover span{transform:translate(2px,-2px);background:#fff8e9}.hero-secondary{display:flex;align-items:center;gap:14px;font-size:16px;color:#fff;transition:color .2s ease,gap .2s ease}.hero-secondary:hover{color:#e2c99d;gap:19px}.hero-secondary span{display:grid;place-items:center;width:31px;height:31px;border:1px solid #ffffff70;border-radius:50%;color:#dfbe83;font-size:18px;transition:border-color .2s ease,background .2s ease}.hero-secondary:hover span{border-color:#dfbe83;background:#ffffff12}.hero-caption{display:flex;align-items:center;flex-wrap:wrap;gap:11px;margin-top:30px;color:#ddd9d0;font:11px 'Times New Roman',Georgia,serif;letter-spacing:.08em;animation:hero-enter .9s .32s both}.hero-caption i{height:15px;width:1px;background:#d4c7ae99}.hero-caption a{direction:ltr;unicode-bidi:isolate;color:inherit;text-decoration:none;white-space:nowrap;transition:color .2s ease}.hero-caption a:hover{color:#e2c99d}.hero-art{position:absolute;inset:0;z-index:-1;background:#252421;overflow:hidden}.art-image{position:absolute;inset:0;background-image:url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=2200&q=90');background-size:cover;background-position:center 48%;filter:grayscale(1) contrast(1.08);transform:scale(1.06);animation:art-settle 1.8s cubic-bezier(.2,.7,.2,1) both}.art-shade{position:absolute;inset:0;background:linear-gradient(90deg,#11110ff2 0%,#11110fcf 38%,#11110f72 65%,#11110f25 100%)}.art-frame{position:absolute;inset:28px;border:1px solid #ded4bf55;pointer-events:none}.art-brand{position:absolute;top:56px;right:5vw;display:flex;align-items:center;gap:12px;opacity:0;animation:hero-enter .8s .45s both}.art-brand img{width:158px;height:54px;object-fit:contain;filter:brightness(0) invert(1)}.art-brand span{color:#fff;font:10px 'Times New Roman',serif;letter-spacing:.15em}.art-seal{position:absolute;width:190px;height:190px;border:1px solid #e4d5b05c;border-radius:50%;right:12%;top:35%;display:flex;align-items:center;justify-content:center;gap:10px;color:#f7f3e9;animation:seal-arrive 1s .55s both}.art-seal:before,.art-seal:after{content:'';position:absolute;inset:10px;border:1px solid #e4d5b044;border-radius:50%}.art-seal:after{inset:-10px}.art-seal img{width:76px;height:76px;object-fit:contain}.art-seal span{font:10px/1.5 'Times New Roman',serif;letter-spacing:.13em}.art-index{position:absolute;bottom:72px;right:5vw;display:flex;align-items:center;gap:10px;color:white;font:11px 'Times New Roman',serif;letter-spacing:.1em}.art-index i{width:85px;height:1px;background:#ffffff80}.art-note{position:absolute;bottom:42px;right:5vw;color:#ffffffc7;font:9px 'Times New Roman',serif;letter-spacing:.19em}.hero[dir=rtl] .hero-content{text-align:right;padding-left:4vw;padding-right:clamp(25px,10vw,160px);margin-left:auto}.hero[dir=rtl] .hero-kicker,.hero[dir=rtl] .hero-caption{justify-content:flex-start}.hero[dir=rtl] .art-shade{background:linear-gradient(270deg,#11110ff2 0%,#11110fcf 38%,#11110f72 65%,#11110f25 100%)}.hero[dir=rtl] h1{font-family:'SFMada',Georgia,serif;font-size:clamp(64px,7.4vw,104px);line-height:1.22;letter-spacing:0}.hero[dir=rtl] .hero-description{font-family:'SFMada',Georgia,serif}.hero[dir=rtl] .art-brand{right:auto;left:5vw}.hero[dir=rtl] .art-index{right:auto;left:5vw}.hero[dir=rtl] .art-note{right:auto;left:5vw}.hero[dir=rtl] .art-seal{right:auto;left:12%}
    @media(max-width:800px){.hero{min-height:clamp(660px,calc(100svh - 78px),850px)}.hero-content{width:82%;padding-left:6vw;padding-right:3vw}.hero h1{font-size:clamp(66px,9vw,94px)}.hero[dir=rtl] h1{font-size:clamp(58px,8vw,84px)}.hero-description{font-size:18px}.hero-art{min-height:100%}.art-seal{width:145px;height:145px;right:8%;top:31%}.hero[dir=rtl] .art-seal{left:8%}.hero-caption{margin-top:26px;flex-wrap:wrap}}
    @media(max-width:600px){.hero{min-height:clamp(690px,calc(100svh - 72px),860px)}.hero-content{width:100%;padding:68px 25px 100px}.hero-kicker{font-size:11px;margin-bottom:25px}.hero h1{font-size:clamp(60px,14vw,84px);max-width:500px}.hero[dir=rtl] h1{font-size:clamp(55px,12vw,72px)}.hero-description{font-size:17px;line-height:1.8;margin:25px 0 30px;max-width:520px}.hero-primary{min-width:220px;padding:18px;gap:15px;font-size:15px}.hero-actions{gap:20px;flex-wrap:wrap}.hero-secondary{font-size:14px}.hero-caption{margin-top:22px;font-size:10px;gap:8px;letter-spacing:.04em}.hero-art{min-height:100%;margin:0}.art-frame{inset:14px}.art-brand{top:38px;right:28px}.art-seal{width:105px;height:105px;right:10%;top:23%}.art-seal b{font-size:29px}.art-seal span{font-size:7px}.art-index{bottom:68px;right:28px}.art-index i{width:52px}.art-note{bottom:43px;right:28px;font-size:7px}.hero[dir=rtl] .hero-content{text-align:right;padding-left:25px;padding-right:25px}.hero[dir=rtl] .art-brand{left:28px}.hero[dir=rtl] .art-index{left:28px}.hero[dir=rtl] .art-seal{left:10%}.hero[dir=rtl] .art-note{left:28px}}
    @keyframes hero-enter{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}@keyframes art-settle{from{opacity:.55;transform:scale(1.13)}to{opacity:1;transform:scale(1.06)}}@keyframes seal-arrive{from{opacity:0;transform:scale(.88) rotate(-8deg)}to{opacity:1;transform:scale(1) rotate(0)}}@media(prefers-reduced-motion:reduce){.hero-content,.hero h1,.hero-description,.hero-actions,.hero-caption,.art-image,.art-brand,.art-seal{animation:none!important}.hero-primary,.hero-secondary{transition:none!important}}
  `, `
    .hero-primary{gap:24px;background:#f5f1e9;padding:13px 16px 13px 20px;min-width:0;border:1px solid #fff9;border-radius:5px;box-shadow:0 8px 22px #0003;transition:transform .22s ease,background .22s ease,box-shadow .22s ease}.hero-primary:hover{background:#ead8b6;transform:translateY(-2px);box-shadow:0 12px 28px #0004}.button-copy{display:flex!important;align-items:center!important;width:auto!important;height:auto!important;background:none!important;color:inherit!important;font-size:15px!important}.button-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#e5ddcd;color:#795f36;font-size:17px;transition:transform .22s ease,background .22s ease}.hero-primary:hover .button-icon{transform:translate(2px,-2px);background:#fff8e9}.hero-secondary span{width:36px;height:36px;transition:transform .22s ease,border-color .22s ease,background .22s ease}.hero-secondary:hover span{transform:translateY(2px)}
    @media(max-width:600px){.hero-primary{min-width:0;padding:12px 14px 12px 17px}.hero-actions{gap:18px}}
  `, `
    .hero-art .art-image{z-index:0}
    .hero-art .art-image{background-image:url('/assets/brand/legal-office-hero-poster.jpg')}
    .hero-art .art-video{position:absolute;z-index:1;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;filter:grayscale(1) contrast(1.08) brightness(.68);transform:scale(1.06);animation:art-drift 24s ease-in-out infinite alternate}
    .hero-art .art-shade{z-index:2}
    .hero-art .art-frame{z-index:4}
    .hero-art .art-brand,.hero-art .art-seal,.hero-art .art-note,.hero-art .art-index{z-index:3}
    .hero-art .art-seal{width:190px;height:190px;top:35%;display:flex;gap:10px;padding:0;border:1px solid #e4d5b05c;border-radius:50%;background:transparent;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none}
    .hero-art .art-seal:before,.hero-art .art-seal:after{display:block;border:1px solid #e4d5b044;border-radius:50%}
    .hero-art .art-seal:before{inset:10px}
    .hero-art .art-seal:after{inset:-10px}
    .hero-art .art-seal img{width:76px;height:76px;object-fit:contain;filter:none}
    @media(max-width:800px){.hero-art .art-seal{width:145px;height:145px;top:31%}}
    @media(max-width:600px){.hero-art .art-seal{width:105px;height:105px;top:23%}}
    .hero-actions .hero-primary{min-height:58px;min-width:0;gap:24px;padding:10px 12px 10px 22px;border:1px solid #f5e5c2;background:linear-gradient(135deg,#f7f1e5,#dfc28d);color:#211d16;border-radius:8px;box-shadow:0 12px 32px #0004;font-weight:700;transition:transform .22s ease,box-shadow .22s ease,background .22s ease}
    .hero-actions .hero-primary:hover{transform:translateY(-3px);background:linear-gradient(135deg,#fff8e9,#e8d1a7);box-shadow:0 17px 38px #0005}
    .hero-actions .hero-primary .button-icon{width:36px;height:36px;background:#272219;color:#e8d2a8;font-size:17px}
    .hero-actions .hero-primary:hover .button-icon{transform:translate(2px,-2px);background:#171614;color:#f1dfbd}
    .hero-actions .hero-secondary{min-height:54px;gap:13px;padding:7px 8px 7px 18px;border:1px solid #ffffff70;border-radius:8px;background:#ffffff0c;color:#fff;font-weight:600;backdrop-filter:blur(5px);transition:transform .22s ease,background .22s ease,border-color .22s ease}
    .hero-actions .hero-secondary:hover{transform:translateY(-2px);gap:13px;border-color:#dfbe83;background:#ffffff18;color:#fff}
    .hero-actions .hero-secondary span{width:36px;height:36px;border:1px solid #dfbe83a8;border-radius:6px;background:#ffffff0c;color:#dfbe83;font-size:19px}
    .hero-actions .hero-secondary:hover span{border-color:#dfbe83;background:#dfbe8326;transform:translateY(2px)}
    .hero-actions .hero-primary:focus-visible,.hero-actions .hero-secondary:focus-visible{outline:3px solid #dfbe83;outline-offset:4px}
    @media(max-width:600px){.hero-actions .hero-primary{min-height:54px;padding-inline:16px;gap:14px;font-size:14px}.hero-actions .hero-secondary{min-height:50px;padding-inline-start:14px;font-size:13px}.hero-actions .hero-primary .button-icon,.hero-actions .hero-secondary span{width:32px;height:32px}}
    @media(prefers-reduced-motion:reduce){.hero-actions .hero-primary,.hero-actions .hero-secondary{transition:none!important}}
    @keyframes art-drift{from{transform:scale(1.04)}to{transform:scale(1.13)}}
    @media(prefers-reduced-motion:reduce){.hero-art .art-video{display:none;animation:none}.hero-art .art-image{animation:none;transform:scale(1.06)}}
  `, `
    .hero h1{font-size:clamp(82px,9.2vw,136px);line-height:1.02}
    .hero[dir=rtl] h1{font-size:clamp(72px,8vw,116px);line-height:1.22}
    .hero-description,.hero[dir=rtl] .hero-description{max-width:700px;font-size:22px;line-height:1.9}
    .hero-content,.hero[dir=rtl] .hero-content{width:min(900px,78%)}
    .hero-art .art-video{filter:grayscale(1) contrast(1.08) brightness(.72)}
    .hero-art .art-shade{background:linear-gradient(90deg,#11110ff2 0%,#11110fcf 38%,#11110f72 65%,#11110f25 100%)}
    .hero[dir=rtl] .hero-art .art-shade{background:linear-gradient(270deg,#11110ff2 0%,#11110fcf 38%,#11110f72 65%,#11110f25 100%)}
    .hero-content h1{color:#fffdf8;text-shadow:0 3px 30px #0003}
    .hero-content h1 em{color:#d1b17c}
    .hero-content .hero-description{color:#e1ded7;text-shadow:0 2px 16px #0005}
    .hero-content .hero-caption{color:#ddd9d0;font-size:13px;letter-spacing:.02em;text-shadow:0 2px 12px #0004}
    .hero-caption i{background:#d4c7ae99}
    .hero-caption .hero-phone{color:#f0d9ae}
    .hero-caption .hero-phone:hover{color:#fff8e9}
    .hero-caption .hero-location{display:inline-flex;align-items:center;gap:7px}
    .hero-location svg{width:17px;height:17px;flex:none;fill:none;stroke:#9b7843;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    .hero-caption .hero-whatsapp{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#1fae5a;color:#fff;box-shadow:0 4px 12px #0003;transition:transform .18s ease,background .18s ease,box-shadow .18s ease}
    .hero-caption .hero-whatsapp:hover{transform:translateY(-2px);background:#159447;box-shadow:0 7px 17px #1fae5a55}
    .hero-whatsapp svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
    .hero-actions{display:grid;grid-template-columns:repeat(2,minmax(225px,290px));gap:14px;max-width:594px}
    .hero-actions .hero-primary,.hero-actions .hero-secondary{box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr) 34px;align-items:center;justify-content:initial;gap:12px;width:100%;min-width:0;min-height:66px;padding:11px 16px;border:1px solid #bca375;border-radius:8px;font-size:16px;font-weight:700;text-align:center;white-space:normal}
    .hero-actions .hero-primary{background:#25231f;color:#fff;box-shadow:0 8px 20px #28231824}
    .hero-actions .hero-secondary{border-color:transparent;background:#ffffff12;color:#fff;box-shadow:none;backdrop-filter:none}
    .hero-actions .hero-primary:hover,.hero-actions .hero-secondary:hover{transform:translateY(-2px);gap:12px;border-color:#927342;background:#e9d7b4;color:#24211b;box-shadow:0 12px 25px #28231825}
    .hero-actions .hero-secondary:hover{border-color:transparent;background:#ffffff24;color:#fff;box-shadow:none}
    .hero-actions .button-copy{display:block!important;width:auto!important;height:auto!important;background:none!important;color:inherit!important;font-size:16px!important;font-weight:700;line-height:1.45;text-align:center}
    .hero-actions .hero-secondary .button-copy{border:0;border-radius:0;background:transparent;box-shadow:none}
    .hero-actions .button-icon{display:grid;place-items:center;width:32px;height:32px;border:0;border-radius:50%;background:#e3d0a8;color:#31291d;font-size:18px}
    .hero-actions .hero-secondary .button-icon{border:0;background:#ffffff20;color:#f0d9ae}
    .hero-actions .hero-primary:hover .button-icon,.hero-actions .hero-secondary:hover .button-icon{transform:none;background:#fff8e9;color:#302719}
    .hero-actions .hero-primary:focus-visible,.hero-actions .hero-secondary:focus-visible{outline:3px solid #9b7843;outline-offset:4px}
    @media(max-width:800px){.hero h1{font-size:clamp(76px,10vw,104px)}.hero[dir=rtl] h1{font-size:clamp(66px,9vw,88px)}.hero-description,.hero[dir=rtl] .hero-description{font-size:20px}.hero-art .art-video{filter:grayscale(1) contrast(1.08) brightness(.72)}.hero-art .art-shade{background:linear-gradient(90deg,#171613e8 0%,#171613bc 52%,#1716134b 100%),linear-gradient(0deg,#17161344,transparent 55%)}.hero[dir=rtl] .hero-art .art-shade{background:linear-gradient(270deg,#171613e8 0%,#171613bc 52%,#1716134b 100%),linear-gradient(0deg,#17161344,transparent 55%)}}
    @media(max-width:600px){.hero{min-height:clamp(690px,calc(100svh - 72px),860px)}.hero-content,.hero[dir=rtl] .hero-content{width:100%;padding:60px 25px 82px}.hero h1{font-size:clamp(68px,16vw,94px)}.hero[dir=rtl] h1{font-size:clamp(60px,14vw,80px)}.hero-description,.hero[dir=rtl] .hero-description{font-size:18px;line-height:1.85;margin:24px 0 30px}.hero-actions{grid-template-columns:minmax(0,1fr);gap:10px;width:min(100%,380px)}.hero-actions .hero-primary,.hero-actions .hero-secondary{min-height:62px;font-size:16px}.hero-actions .button-copy{font-size:16px!important}.hero-caption{gap:9px;margin-top:24px;font-size:11px}.hero-caption .hero-whatsapp{width:32px;height:32px}.hero-art .art-video{object-position:57% center}.hero-art .art-shade{background:linear-gradient(90deg,#171613ed 0%,#171613c7 58%,#17161365 100%),linear-gradient(0deg,#17161355,transparent 55%)}.hero[dir=rtl] .hero-art .art-shade{background:linear-gradient(270deg,#171613ed 0%,#171613c7 58%,#17161365 100%),linear-gradient(0deg,#17161355,transparent 55%)}}
    @media(max-width:380px){.hero-content,.hero[dir=rtl] .hero-content{padding-inline:18px}.hero h1{font-size:clamp(61px,15vw,76px)}.hero[dir=rtl] h1{font-size:clamp(54px,13vw,68px)}.hero-caption{gap:7px;font-size:10px}.hero-caption i{display:none}}
    @media(prefers-reduced-motion:reduce){.hero-actions .hero-primary,.hero-actions .hero-secondary,.hero-caption .hero-whatsapp{transition:none!important}}
  `],
})
export class HomeHeroComponent {
  readonly i18n = inject(LanguageService);
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
  readonly content = {
    titleAr: 'رؤية قانونية', accentAr: 'تمنحك وضوحاً.',
    titleEn: 'Clear thinking.', accentEn: 'Confident steps.',
    descriptionAr: 'نساعدك على فهم موقفك القانوني ورؤية خياراتك بوضوح، عبر مشورة مهنية تراعي تفاصيلك وأهدافك.',
    descriptionEn: 'We help you understand your legal position and see your options clearly, with considered advice shaped around your details and goals.',
    primaryAr: 'احجز استشارتك الأولى مجانًا', primaryEn: 'Book your first consultation free',
    secondaryAr: 'استكشف خدماتنا', secondaryEn: 'Explore our services',
  };
}


