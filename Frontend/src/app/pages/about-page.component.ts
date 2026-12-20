import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../core/services/language.service';
import { SiteNavbarComponent } from './shared/site-navbar.component';
import { SiteFooterComponent } from './shared/site-footer.component';
import { FirmStatsComponent } from './shared/firm-stats.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, SiteNavbarComponent, SiteFooterComponent, FirmStatsComponent],
  template: `
    <app-site-navbar />
    <main class="about-page" [attr.dir]="i18n.direction()" [class.is-ar]="ar">
      <section class="about-hero">
        <div class="about-hero-mark" aria-hidden="true"><img src="assets/brand/tadeed-law-logo-light.png" alt="" /></div>
        <h1>@if (ar) { <span>رؤية قانونية واضحة،</span><span>وشراكة تبني الثقة.</span> } @else { <span>Clear legal vision.</span><span>Partnership built on trust.</span> }</h1>
        <p class="hero-lead">{{ ar ? 'نرافق الشركات والأفراد في قراراتهم القانونية برؤية عملية، وعناية مهنية، وفهم دقيق لما يهمهم.' : 'We guide businesses and individuals through important legal decisions with practical insight, professional care, and a clear understanding of what matters to them.' }}</p>
        <a class="hero-cta hero-primary" [routerLink]="['/', i18n.locale(), 'contact']">{{ ar ? '\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627' : 'Contact us' }} <span class="button-icon" aria-hidden="true">&#8599;</span></a>
      </section>

      
      

      <section class="firm-overview" aria-labelledby="firm-heading">
        <div class="section-marker"><i></i><small>{{ ar ? 'من نحن' : 'WHO WE ARE' }}</small></div>
        <div class="overview-copy">
          <p class="eyebrow">{{ ar ? 'نبذة عن الشركة' : 'ABOUT THE FIRM' }}</p>
          <h2 id="firm-heading">{{ ar ? 'قانون يفهم أعمالك، ويصون مصالحك.' : 'Legal counsel shaped around your business.' }}</h2>
          <p>{{ ar ? 'Tadeed Law شركة سعودية مرخصة تقدم خدمات قانونية متكاملة للشركات والمؤسسات والأفراد. يجمع فريقنا خبرة في القانون التجاري، وحوكمة الشركات، والعقود، وتسوية المنازعات، والامتثال التنظيمي.' : 'Tadeed Law is a licensed Saudi law firm providing integrated legal services to businesses, organizations, and individuals. Our team advises on commercial law, corporate governance, contracts, disputes, and regulatory compliance.' }}</p>
          <p>{{ ar ? 'نعمل بفهم عميق لبيئة الأعمال المحلية والدولية، وبمنهج يقوم على الدقة والشفافية وسرعة الاستجابة، لحماية مصالح عملائنا ومساندتهم في تحقيق أهدافهم.' : 'With a grounded understanding of local and international business environments, we work with precision, transparency, and responsiveness to protect our clients’ interests and help them achieve their objectives.' }}</p>
        </div>
        <figure class="overview-visual">
          <img src="assets/brand/about-saudi-law.jpg" [alt]="ar ? '\u0645\u064a\u0632\u0627\u0646 \u0627\u0644\u0639\u062f\u0627\u0644\u0629 \u0648\u0643\u062a\u0627\u0628 \u0642\u0627\u0646\u0648\u0646 \u0648\u0639\u0644\u0645 \u0627\u0644\u0645\u0645\u0644\u0643\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0627\u0644\u0633\u0639\u0648\u062f\u064a\u0629' : 'Scales of justice, a law book, and the Saudi flag'" loading="lazy" />
          <figcaption><span>TADEED</span><span>{{ ar ? 'خبرة قانونية برؤية عملية' : 'EXPERIENCE WITH A PRACTICAL VIEW' }}</span></figcaption>
        </figure>
      </section>

      <app-firm-stats />

      <section class="about-partners-section" [class.is-ar]="ar" aria-labelledby="partners-heading">
        <div class="partners-copy">
          <p class="eyebrow">{{ ar ? 'شراكات تدعم الثقة' : 'COLLABORATION & TRUST' }}</p>
          <h2 id="partners-heading">{{ ar ? 'شركاء النجاح' : 'Our partners' }}</h2>
          <p>{{ ar ? 'نعتز بعلاقاتنا المهنية، ونؤمن أن التعاون المبني على الثقة يصنع أثراً مستداماً.' : 'We value our professional relationships and believe trusted collaboration creates lasting impact.' }}</p>
          <span class="partners-caption">{{ ar ? 'معاً نحو أثرٍ أفضل' : 'Working together for better outcomes' }}</span>
        </div>
        <div class="partners-visual" [attr.aria-label]="ar ? 'شعارات شركائنا' : 'Partner logos'">
          <div class="about-partners-track">
            @for (copy of [0, 1]; track copy) {
              <div class="about-partners-sequence" [attr.aria-hidden]="copy !== 0 ? 'true' : null">
                @for (partner of partners; track partner.nameEn) {
                  <article class="about-partner-tile">
                    <img [src]="partner.logo" [alt]="copy === 0 ? (ar ? partner.nameAr : partner.nameEn) : ''" loading="lazy" />
                  </article>
                }
              </div>
            }
          </div>
        </div>
      </section>

      <section class="purpose-section" aria-labelledby="purpose-heading">
        <div class="purpose-heading">
          <p class="eyebrow">{{ ar ? 'رؤيتنا ورسالتنا' : 'OUR PURPOSE' }}</p>
          <h2 id="purpose-heading">{{ ar ? 'نؤمن أن الوضوح يصنع فارقاً.' : 'Clarity makes a difference.' }}</h2>
          <p>{{ ar ? 'هوية مهنية تجمع المعرفة القانونية بالاهتمام الحقيقي بأهداف العميل.' : 'A professional identity that brings legal knowledge together with a genuine commitment to our clients’ goals.' }}</p>
        </div>
        <div class="purpose-grid">
          <article class="purpose-card vision-card">
            <p class="eyebrow">{{ ar ? 'رؤيتنا' : 'OUR VISION' }}</p>
            <h3>{{ ar ? 'أن نكون المستشار القانوني الموثوق لرواد الأعمال والشركات.' : 'To be a trusted legal adviser to entrepreneurs and companies.' }}</h3>
            <p>{{ ar ? 'مستشار يفهم الطموحات ويقدم رؤية قانونية تسند خطوات النمو بثقة.' : 'A trusted adviser who understands ambition and helps businesses move forward with confidence.' }}</p>
          </article>
          <article class="purpose-card mission-card">
            <p class="eyebrow">{{ ar ? 'رسالتنا' : 'OUR MISSION' }}</p>
            <h3>{{ ar ? 'تقديم خدمات قانونية متكاملة بمعايير مهنية رفيعة.' : 'Deliver integrated legal services to the highest professional standards.' }}</h3>
            <p>{{ ar ? 'نقدم حلولاً عملية ومخصصة تساعد العملاء على صون مصالحهم وتحقيق أهدافهم في بيئة أعمال متغيرة.' : 'We provide tailored, practical solutions that protect client interests and support their objectives in a changing business environment.' }}</p>
          </article>
        </div>
      </section>

      <section class="values-section" aria-labelledby="values-heading">
        <div class="values-heading">
          <p class="eyebrow">{{ ar ? 'ما يميز عملنا' : 'THE WAY WE WORK' }}</p>
          <h2 id="values-heading">{{ ar ? 'قيم نلتزم بها في كل خطوة.' : 'Principles behind every step.' }}</h2>
          <p>{{ ar ? 'هذه القيم توجه أسلوبنا في الاستشارة والتمثيل والتواصل.' : 'These principles shape how we advise, represent, and communicate.' }}</p>
        </div>
        <div class="values-grid">
          @for (value of values; track value.id) {
            <article class="value-card">
              <h3>{{ ar ? value.titleAr : value.titleEn }}</h3>
              <p>{{ ar ? value.copyAr : value.copyEn }}</p>
              <i aria-hidden="true"></i>
            </article>
          }
        </div>
      </section>

      <section class="goals-section" aria-labelledby="goals-heading">
        <div class="goals-heading">
          <p class="eyebrow">{{ ar ? 'أهدافنا' : 'OUR GOALS' }}</p>
          <h2 id="goals-heading">{{ ar ? 'أثر عملي يدعم ما تسعى إليه.' : 'Practical outcomes for what comes next.' }}</h2>
        </div>
        <div class="goals-grid">
          @for (goal of goals; track goal.id) {
            <article class="goal-card"><h3>{{ ar ? goal.titleAr : goal.titleEn }}</h3><p>{{ ar ? goal.copyAr : goal.copyEn }}</p></article>
          }
        </div>
      </section>

      <section class="commitment-section" aria-labelledby="commitment-heading">
        <div class="commitment-art"><img src="assets/brand/tadeed-law-logo-light.png" alt="" aria-hidden="true" /></div>
        <div class="commitment-copy">
          <p class="eyebrow">{{ ar ? 'التزامنا تجاهك' : 'OUR COMMITMENT' }}</p>
          <h2 id="commitment-heading">{{ ar ? 'نبدأ بالاستماع، ثم نرسم الطريق معك.' : 'We listen first, then find the way forward with you.' }}</h2>
          <p>{{ ar ? 'نحرص على فهم الوقائع والسياق والأهداف قبل تقديم الرأي، ثم نوضح الخيارات والاعتبارات والخطوة التالية بلغة مباشرة.' : 'We take time to understand the facts, context, and objectives before advising. Then we explain the available options, relevant considerations, and next steps in clear language.' }}</p>
          <a [routerLink]="['/', i18n.locale(), 'consultation']">{{ ar ? 'تعرّف على طريقة عملنا' : 'Discuss your matter with us' }} <span aria-hidden="true">↗</span></a>
        </div>
      </section>



      <section class="about-cta">
        <p class="eyebrow">{{ ar ? 'خطوتك التالية تبدأ بحوار' : 'YOUR NEXT STEP STARTS WITH A CONVERSATION' }}</p>
        <h2>{{ ar ? 'احجز استشارتك الأولى مجانًا' : 'Book your first consultation free' }}</h2>
        <a [routerLink]="['/', i18n.locale(), 'consultation']">{{ ar ? 'تواصل معنا' : 'Talk to our team' }} <span aria-hidden="true">↗</span></a>
      </section>
    </main>
    <app-site-footer />
  `,
  styles: [`.about-hero .hero-cta .button-icon{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#e3d0a8;color:#31291d;font-size:18px;line-height:1}
    .about-partners-section{display:flex;flex-direction:column;align-items:stretch;gap:clamp(16px,2vw,22px);padding:clamp(42px,5vw,68px) clamp(25px,9vw,140px);background:transparent;direction:ltr}
    .partners-copy{width:100%;max-width:none;text-align:center}
    .partners-copy .eyebrow{margin-bottom:10px}
    .partners-copy h2{margin:0 0 10px;color:#292929;font-size:clamp(44px,5.4vw,72px);font-weight:700}
    .partners-copy>p:not(.eyebrow){max-width:700px;margin:0 auto;color:#6d6a63;font-size:clamp(18px,1.7vw,22px);line-height:1.9}
    .partners-caption{display:inline-flex;align-items:center;justify-content:center;gap:12px;margin-top:12px;color:#8c7248;font-size:14px;font-weight:700}
    .partners-caption:before{content:'';width:35px;height:1px;background:#b0905d}
    .about-partners-section.is-ar .partners-copy{direction:rtl;text-align:center;margin-inline:auto}
    .about-partners-section.is-ar .partners-copy>p:not(.eyebrow){font-family:'SFMada',Georgia,serif;line-height:2}
    .partners-visual{position:relative;isolation:isolate;width:100%;height:230px;overflow:hidden;direction:ltr}
    .about-partners-track{display:flex;width:max-content;height:100%;gap:0;margin:0;padding:0;animation:partner-scroll-left 34s linear infinite;will-change:transform}
    .about-partners-sequence{display:flex;flex:0 0 auto;flex-direction:row;align-items:stretch;gap:0;height:100%;margin:0;padding:0}
    .about-partner-tile{display:grid;flex:0 0 clamp(230px,26vw,290px);place-items:center;height:100%;min-width:0;margin:0;padding:12px;background:transparent;border:0;overflow:hidden}
    .about-partner-tile img{display:block;width:min(94%,270px);height:168px;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;object-fit:contain}
    @keyframes partner-scroll-left{to{transform:translateX(-50%)}}
    @media(max-width:800px){.about-partners-section{gap:18px;padding:46px 24px}.partners-visual{height:205px}.about-partner-tile{flex-basis:235px}.about-partner-tile img{height:152px}}
    @media(max-width:480px){.about-partners-section{gap:16px;padding:42px 18px}.partners-copy h2{font-size:42px}.partners-copy>p:not(.eyebrow){font-size:16px;line-height:1.8}.partners-visual{height:176px}.about-partner-tile{flex-basis:185px;padding:8px}.about-partner-tile img{width:96%;height:140px}}
    @media(prefers-reduced-motion:reduce){.partners-visual{overflow-x:auto}.about-partners-track{animation:none!important;transform:none!important;will-change:auto}}
  `,
    `.about-hero{position:relative;isolation:isolate;min-height:clamp(520px,calc(100svh - 120px),680px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;overflow:hidden;padding:clamp(68px,8vw,110px) clamp(24px,10vw,150px);background:linear-gradient(90deg,#11110ff2 0%,#11110fe0 58%,#11110fb5 100%),url("/assets/brand/legal-office-hero-poster.jpg") center/cover;color:#fff}
    .about-hero:after{content:"";position:absolute;z-index:-1;inset:24px;border:1px solid #d7c29a36;pointer-events:none}
    .about-page[dir=rtl] .about-hero{background-image:linear-gradient(270deg,#11110ff2 0%,#11110fe0 58%,#11110fb5 100%),url("/assets/brand/legal-office-hero-poster.jpg")}
    .about-page .about-hero-mark{position:absolute;z-index:-1;top:15%;inset-inline-end:10%;width:min(28vw,320px);height:280px;opacity:.08}
    .about-page .about-hero-mark img{width:100%;height:100%;object-fit:contain;filter:none}
    .about-page .about-hero>:not(.about-hero-mark){width:min(760px,78%);margin-left:auto;margin-right:0;text-align:right}
    .about-page .about-hero .eyebrow{margin:0 0 18px;color:#d8bd8d;font-family:var(--font),var(--font-en),Georgia,serif;font-size:12px;font-weight:400;letter-spacing:.12em}
    .about-page .about-hero h1{max-width:850px;margin:0;color:#fff;font-family:var(--font),var(--font-en),Georgia,serif;font-size:clamp(48px,5.4vw,76px);font-weight:400;line-height:1.2;letter-spacing:0}
    .about-page.is-ar .about-hero h1{font-size:clamp(44px,5vw,70px);line-height:1.5}
    .about-page .about-hero .hero-lead{max-width:650px;margin:22px 0 26px;color:#e0ddd6;font-family:var(--font),var(--font-en),Georgia,serif;font-size:clamp(16px,1.45vw,19px);font-weight:400;line-height:1.9}
    .about-page .about-hero .hero-cta{display:inline-flex;align-items:center;justify-content:space-between;gap:20px;width:auto;min-width:205px;min-height:54px;padding:10px 14px 10px 19px;border:1px solid #f1dfbd;border-radius:7px;background:linear-gradient(135deg,#e6ca92,#c5a66b);color:#201b13;font-family:var(--font),var(--font-en),Georgia,serif;font-size:15px;font-weight:400;box-shadow:0 8px 22px #0003;transition:transform .2s ease,background .2s ease,box-shadow .2s ease}
    .about-page .about-hero .hero-cta:hover{transform:translateY(-2px);background:linear-gradient(135deg,#f4e3bf,#d8bc86);box-shadow:0 12px 28px #0004}
    .about-page .about-hero .hero-cta .button-icon{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#201b13;color:#e6ca92;font-size:17px;line-height:1}
    .about-page.is-ar .about-hero .hero-cta{align-self:auto}
    .about-page .overview-copy h2,.about-page .about-partners-section .partners-copy h2,.about-page .purpose-heading h2,.about-page .values-heading h2,.about-page .goals-heading h2,.about-page .commitment-copy h2,.about-page .about-cta h2{font-family:var(--font),var(--font-en),Georgia,serif;font-size:clamp(36px,4.5vw,58px);font-weight:400;line-height:1.35;letter-spacing:0}
    .about-page.is-ar .overview-copy h2,.about-page.is-ar .about-partners-section .partners-copy h2,.about-page.is-ar .purpose-heading h2,.about-page.is-ar .values-heading h2,.about-page.is-ar .goals-heading h2,.about-page.is-ar .commitment-copy h2,.about-page.is-ar .about-cta h2{font-family:var(--font),sans-serif;font-size:clamp(34px,4vw,52px);font-weight:400;line-height:1.55}
    @media(max-width:650px){.about-page .about-hero{min-height:520px;padding:74px 25px 82px}.about-page .about-hero:after{inset:13px}.about-page .about-hero>:not(.about-hero-mark){width:min(100%,560px)}.about-page .about-hero h1{font-size:clamp(44px,10vw,62px)}.about-page.is-ar .about-hero h1{font-size:clamp(40px,9vw,56px)}.about-page .about-hero .hero-lead{font-size:16px;margin:18px 0 22px}.about-page .about-hero-mark{inset-inline-end:-38px;top:auto;bottom:18px;width:230px;height:190px}.about-page .overview-copy h2,.about-page .about-partners-section .partners-copy h2,.about-page .purpose-heading h2,.about-page .values-heading h2,.about-page .goals-heading h2,.about-page .commitment-copy h2,.about-page .about-cta h2{font-size:clamp(34px,8vw,46px);line-height:1.4}.about-page.is-ar .overview-copy h2,.about-page.is-ar .about-partners-section .partners-copy h2,.about-page.is-ar .purpose-heading h2,.about-page.is-ar .values-heading h2,.about-page.is-ar .goals-heading h2,.about-page.is-ar .commitment-copy h2,.about-page.is-ar .about-cta h2{font-size:clamp(32px,7.5vw,44px);line-height:1.55}}
    @media(max-width:380px){.about-page .about-hero{padding-inline:20px}.about-page .about-hero h1{font-size:42px}.about-page.is-ar .about-hero h1{font-size:38px}.about-page .about-hero .hero-cta{min-width:190px}}
    @media(prefers-reduced-motion:reduce){.about-page .about-hero .hero-cta{transition:none}}`
    ,`
    .about-page .overview-copy>.eyebrow,.about-page .about-partners-section .partners-copy>.eyebrow,.about-page .purpose-heading>.eyebrow,.about-page .purpose-card>.eyebrow,.about-page .values-heading>.eyebrow,.about-page .goals-heading>.eyebrow,.about-page .commitment-copy>.eyebrow{display:block;margin:0 0 14px;color:#8b7047;font-family:var(--font),var(--font-en),Georgia,serif;font-size:clamp(29px,3.2vw,42px);font-weight:400;line-height:1.35;letter-spacing:0}
    .about-page .overview-copy h2,.about-page .about-partners-section .partners-copy h2,.about-page .purpose-heading h2,.about-page .values-heading h2,.about-page .goals-heading h2,.about-page .commitment-copy h2{margin:0 0 16px;font-family:var(--font),var(--font-en),Georgia,serif;font-size:clamp(19px,2vw,25px);font-weight:400;line-height:1.55;letter-spacing:0}
    .about-page .purpose-card>.eyebrow{margin-bottom:18px}
    .about-page .purpose-card h3{font-family:var(--font),var(--font-en),Georgia,serif;font-size:clamp(17px,1.6vw,20px);font-weight:400;line-height:1.6;letter-spacing:0}
    .about-page.is-ar .overview-copy>.eyebrow,.about-page.is-ar .about-partners-section .partners-copy>.eyebrow,.about-page.is-ar .purpose-heading>.eyebrow,.about-page.is-ar .purpose-card>.eyebrow,.about-page.is-ar .values-heading>.eyebrow,.about-page.is-ar .goals-heading>.eyebrow,.about-page.is-ar .commitment-copy>.eyebrow{font-size:clamp(28px,3vw,40px);line-height:1.5}
    @media(max-width:650px){.about-page .overview-copy>.eyebrow,.about-page .about-partners-section .partners-copy>.eyebrow,.about-page .purpose-heading>.eyebrow,.about-page .purpose-card>.eyebrow,.about-page .values-heading>.eyebrow,.about-page .goals-heading>.eyebrow,.about-page .commitment-copy>.eyebrow{font-size:clamp(28px,7vw,36px);line-height:1.45}.about-page .overview-copy h2,.about-page .about-partners-section .partners-copy h2,.about-page .purpose-heading h2,.about-page .values-heading h2,.about-page .goals-heading h2,.about-page .commitment-copy h2{font-size:clamp(18px,4.5vw,22px);line-height:1.6}.about-page .purpose-card>.eyebrow{margin-bottom:14px}.about-page .purpose-card h3{font-size:18px;line-height:1.65}}
    `
    ,`
    .about-page .commitment-art{display:grid;place-items:center;min-height:340px;padding:34px;background:#25231f;border:0;overflow:hidden}
    .about-page .commitment-art:before,.about-page .commitment-art:after,.about-page .commitment-art>i,.about-page .commitment-art>small{display:none!important;content:none!important}
    .about-page .commitment-art>img{position:relative;z-index:1;display:block;width:min(88%,440px);height:auto;max-height:none;object-fit:contain;opacity:1}
    @media(max-width:900px){.about-page .commitment-art{min-height:300px;padding:28px}}
    @media(max-width:650px){.about-page .commitment-art{min-height:230px;padding:24px}.about-page .commitment-art>img{width:min(92%,390px)}}
    `
  ],
})


export class AboutPageComponent {
  readonly i18n = inject(LanguageService);
  readonly partners = [
    { nameEn: 'Jadwa Investment', nameAr: 'جدوى للاستثمار', logo: 'assets/profile/partners/jadwa-investment.jpg' },
    { nameEn: 'National Franchises', nameAr: 'الامتيازات الوطنية', logo: 'assets/profile/partners/national-franchises.jpg' },
    { nameEn: 'National Center for Non-Profit Sector', nameAr: 'المركز الوطني لتنمية القطاع غير الربحي', logo: 'assets/profile/partners/nonprofit-center.jpg' },
    { nameEn: 'Hawsabah', nameAr: 'حوسبة', logo: 'assets/profile/partners/hawsabah.jpg' },
    { nameEn: 'SURE Global Tech', nameAr: 'شور العالمية للتقنية', logo: 'assets/profile/partners/sure-global-tech.jpg' },
    { nameEn: 'ZOOD', nameAr: 'زود', logo: 'assets/profile/partners/zood.jpg' },
  ];
  readonly values = [
    { id: 1, titleEn: 'Precision', titleAr: 'الدقة', copyEn: 'We examine the detail and the wider context before recommending a course of action.', copyAr: 'نراجع التفاصيل والسياق الأوسع قبل تقديم الرأي أو التوصية بالخطوة المناسبة.' },
    { id: 2, titleEn: 'Transparency', titleAr: 'الشفافية', copyEn: 'We explain options, considerations, and next steps in direct, understandable language.', copyAr: 'نوضح الخيارات والاعتبارات والخطوات التالية بلغة مباشرة ومفهومة.' },
    { id: 3, titleEn: 'Responsiveness', titleAr: 'سرعة الاستجابة', copyEn: 'We value timely communication and focused support throughout each matter.', copyAr: 'نحرص على التواصل في الوقت المناسب وتقديم دعم مركز في مختلف مراحل المسألة.' },
    { id: 4, titleEn: 'Confidentiality', titleAr: 'السرية', copyEn: 'We treat client information and interests with professional care and discretion.', copyAr: 'نتعامل مع معلومات العملاء ومصالحهم بعناية مهنية وسرية.' },
    { id: 5, titleEn: 'Practical counsel', titleAr: 'الرأي العملي', copyEn: 'We tailor our advice to the client’s objectives, sector, and operating environment.', copyAr: 'نصمم الرأي القانوني بما يلائم أهداف العميل وقطاعه وبيئة عمله.' },
    { id: 6, titleEn: 'Professional excellence', titleAr: 'التميز المهني', copyEn: 'We are committed to high standards and continued attention to a changing market.', copyAr: 'نلتزم بمعايير مهنية عالية ومواكبة مستمرة لتغيرات السوق.' },
  ];
  readonly goals = [
    { id: 1, titleEn: 'Protect client interests', titleAr: 'حماية مصالح العملاء', copyEn: 'Understand each matter fully and safeguard the legal and commercial interests at stake.', copyAr: 'فهم المسألة من جميع جوانبها وصون المصالح القانونية والتجارية المرتبطة بها.' },
    { id: 2, titleEn: 'Make decisions clearer', titleAr: 'دعم القرار الواضح', copyEn: 'Turn complex requirements into clear options and practical next steps.', copyAr: 'تحويل المتطلبات المعقدة إلى خيارات واضحة وخطوات عملية قابلة للتنفيذ.' },
    { id: 3, titleEn: 'Support sustainable growth', titleAr: 'مساندة النمو المستدام', copyEn: 'Help clients move forward with sound legal foundations and considered guidance.', copyAr: 'مساعدة العملاء على التقدم بأسس قانونية سليمة ورأي مهني مدروس.' },
  ];
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
}
