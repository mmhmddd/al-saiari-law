import { RevealDirective } from './shared/reveal.directive';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../core/services/language.service';
import { SiteNavbarComponent } from './shared/site-navbar.component';
import { SiteFooterComponent } from './shared/site-footer.component';
import { consultationLink } from '../core/public-routes';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RevealDirective, RouterLink, SiteNavbarComponent, SiteFooterComponent],
  template: `
    <app-site-navbar />
    <main class="about-page" [attr.dir]="i18n.direction()" [class.is-ar]="ar">
      <section appReveal="up" class="about-hero">
        
        <h1 appReveal="up">@if (ar) { <span>رؤية قانونية واضحة،</span><span>وشراكة تبني الثقة.</span> } @else { <span>Clear legal vision.</span><span>Partnership built on trust.</span> }</h1>
        <p class="hero-lead">{{ ar ? 'نرافق الشركات والأفراد في قراراتهم القانونية برؤية عملية، وعناية مهنية، وفهم دقيق لما يهمهم.' : 'We guide businesses and individuals through important legal decisions with practical insight, professional care, and a clear understanding of what matters to them.' }}</p>
        <a class="hero-cta hero-primary" [routerLink]="['/', i18n.locale(), 'contact']">{{ ar ? '\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627' : 'Contact us' }} <span class="button-icon" aria-hidden="true">&#8599;</span></a>
      </section>

      
      

      <section appReveal="up" class="crown-section" aria-labelledby="crown-heading">
        <p class="crown-label">{{ ar ? 'تمكين القانون' : 'Enabling the Law' }}</p><span class="crown-mark" aria-hidden="true">\u201D</span>
        <h2 appReveal="up" id="crown-heading">@if (ar) { <span>ما يمكننا فعله هو</span><span>تشجيع قوة</span><span>القانون.</span> } @else { <span>What we can do is</span><span>encourage the power</span><span>of the law.</span> }</h2>
        <figure class="crown-portrait">
          <img src="assets/brand/crown-prince-dal.png" [alt]="ar ? 'صاحب السمو الملكي الأمير محمد بن سلمان' : 'His Royal Highness Prince Mohammed bin Salman'" width="750" height="750" loading="lazy" />
        </figure>
      </section>

      <section class="firm-overview" aria-labelledby="firm-heading">
        <div class="section-marker"><i></i><small>{{ ar ? 'من نحن' : 'WHO WE ARE' }}</small></div>
        <div class="overview-copy">
          <p class="eyebrow">{{ ar ? 'نبذة عن الشركة' : 'ABOUT THE FIRM' }}</p>
          <h2 appReveal="up" id="firm-heading">{{ ar ? 'قانون يفهم أعمالك، ويصون مصالحك.' : 'Legal counsel shaped around your business.' }}</h2>
          <p>{{ ar ? 'Tadeed Law شركة سعودية مرخصة تقدم خدمات قانونية متكاملة للشركات والمؤسسات والأفراد. يجمع فريقنا خبرة في القانون التجاري، وحوكمة الشركات، والعقود، وتسوية المنازعات، والامتثال التنظيمي.' : 'Tadeed Law is a licensed Saudi law firm providing integrated legal services to businesses, organizations, and individuals. Our team advises on commercial law, corporate governance, contracts, disputes, and regulatory compliance.' }}</p>
          <p>{{ ar ? 'نعمل بفهم عميق لبيئة الأعمال المحلية والدولية، وبمنهج يقوم على الدقة والشفافية وسرعة الاستجابة، لحماية مصالح عملائنا ومساندتهم في تحقيق أهدافهم.' : 'With a grounded understanding of local and international business environments, we work with precision, transparency, and responsiveness to protect our clients’ interests and help them achieve their objectives.' }}</p>
        </div>
      
      </section>

      <section appReveal="up" class="about-partners-section" [class.is-ar]="ar" aria-labelledby="partners-heading">
        <div class="partners-copy">
          <p class="eyebrow">{{ ar ? 'شراكات تدعم الثقة' : 'COLLABORATION & TRUST' }}</p>
          <h2 appReveal="up" id="partners-heading">{{ ar ? 'شركاء النجاح' : 'Our partners' }}</h2>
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

      <section appReveal="up" class="purpose-section" aria-labelledby="purpose-heading">
        <div class="purpose-heading">
          <p class="eyebrow">{{ ar ? 'رؤيتنا ورسالتنا' : 'OUR PURPOSE' }}</p>
          <h2 appReveal="up" id="purpose-heading">{{ ar ? 'نؤمن أن الوضوح يصنع فارقاً.' : 'Clarity makes a difference.' }}</h2>
          <p>{{ ar ? 'هوية مهنية تجمع المعرفة القانونية بالاهتمام الحقيقي بأهداف العميل.' : 'A professional identity that brings legal knowledge together with a genuine commitment to our clients’ goals.' }}</p>
        </div>
        <div class="purpose-grid">
          <article appReveal="up" class="purpose-card vision-card">
            <p class="eyebrow">{{ ar ? 'رؤيتنا' : 'OUR VISION' }}</p>
            <h3>{{ ar ? 'أن نكون المستشار القانوني الموثوق لرواد الأعمال والشركات.' : 'To be a trusted legal adviser to entrepreneurs and companies.' }}</h3>
            <p>{{ ar ? 'مستشار يفهم الطموحات ويقدم رؤية قانونية تسند خطوات النمو بثقة.' : 'A trusted adviser who understands ambition and helps businesses move forward with confidence.' }}</p>
          </article>
          <article appReveal="up" class="purpose-card mission-card">
            <p class="eyebrow">{{ ar ? 'رسالتنا' : 'OUR MISSION' }}</p>
            <h3>{{ ar ? 'تقديم خدمات قانونية متكاملة بمعايير مهنية رفيعة.' : 'Deliver integrated legal services to the highest professional standards.' }}</h3>
            <p>{{ ar ? 'نقدم حلولاً عملية ومخصصة تساعد العملاء على صون مصالحهم وتحقيق أهدافهم في بيئة أعمال متغيرة.' : 'We provide tailored, practical solutions that protect client interests and support their objectives in a changing business environment.' }}</p>
          </article>
        </div>
      </section>

      <section appReveal="up" class="values-section" aria-labelledby="values-heading">
        <div class="values-heading">
          <p class="eyebrow">{{ ar ? 'ما يميز عملنا' : 'THE WAY WE WORK' }}</p>
          <h2 appReveal="up" id="values-heading">{{ ar ? 'قيم نلتزم بها في كل خطوة.' : 'Principles behind every step.' }}</h2>
          <p>{{ ar ? 'هذه القيم توجه أسلوبنا في الاستشارة والتمثيل والتواصل.' : 'These principles shape how we advise, represent, and communicate.' }}</p>
        </div>
        <div class="values-grid">
          @for (value of values; track value.id) {
            <article appReveal="up" class="value-card">
              <h3>{{ ar ? value.titleAr : value.titleEn }}</h3>
              <p>{{ ar ? value.copyAr : value.copyEn }}</p>
              <i aria-hidden="true"></i>
            </article>
          }
        </div>
      </section>

      <section appReveal="up" class="goals-section" aria-labelledby="goals-heading">
        <div class="goals-heading">
          <p class="eyebrow">{{ ar ? 'أهدافنا' : 'OUR GOALS' }}</p>
          <h2 appReveal="up" id="goals-heading">{{ ar ? 'أثر عملي يدعم ما تسعى إليه.' : 'Practical outcomes for what comes next.' }}</h2>
        </div>
        <div class="goals-grid">
          @for (goal of goals; track goal.id) {
            <article appReveal="up" class="goal-card"><h3>{{ ar ? goal.titleAr : goal.titleEn }}</h3><p>{{ ar ? goal.copyAr : goal.copyEn }}</p></article>
          }
        </div>
      </section>

      <section appReveal="up" class="commitment-section" aria-labelledby="commitment-heading">
        
        <div class="commitment-copy">
          <p class="eyebrow">{{ ar ? 'التزامنا تجاهك' : 'OUR COMMITMENT' }}</p>
          <h2 appReveal="up" id="commitment-heading">{{ ar ? 'نبدأ بالاستماع، ثم نرسم الطريق معك.' : 'We listen first, then find the way forward with you.' }}</h2>
          <p>{{ ar ? 'نحرص على فهم الوقائع والسياق والأهداف قبل تقديم الرأي، ثم نوضح الخيارات والاعتبارات والخطوة التالية بلغة مباشرة.' : 'We take time to understand the facts, context, and objectives before advising. Then we explain the available options, relevant considerations, and next steps in clear language.' }}</p>
          <a [routerLink]="consultationRoute">{{ ar ? 'تعرّف على طريقة عملنا' : 'Discuss your matter with us' }} <span aria-hidden="true">↗</span></a>
        </div>
      </section>



      <section appReveal="up" class="about-cta">
        <p class="eyebrow">{{ ar ? 'خطوتك التالية تبدأ بحوار' : 'YOUR NEXT STEP STARTS WITH A CONVERSATION' }}</p>
        <h2 appReveal="up">{{ ar ? 'احجز استشارتك الأولى مجانًا' : 'Book your first consultation free' }}</h2>
        <a [routerLink]="consultationRoute">{{ ar ? 'تواصل معنا' : 'Talk to our team' }} <span aria-hidden="true">↗</span></a>
      </section>
    </main>
    <app-site-footer />
  `,
  styles: [`
    :host{display:block;background:var(--sand)}
    /* crown prince, enabling the law: centred quote over a cut-out portrait */
    .crown-section{width:100%;max-width:var(--container);margin:64px auto 0;padding:0 var(--gutter);display:flex;flex-direction:column;align-items:center;text-align:center}
    .crown-mark{display:block;color:var(--gold);opacity:.6;font-size:104px;line-height:.55;margin-bottom:22px}
    .crown-section h2{margin:0;color:var(--ink);font-size:clamp(40px,4.8vw,66px);line-height:1.32;font-weight:700;max-width:20ch}
    .crown-section h2 span{display:block}
    .crown-caption{margin:20px auto 0;color:var(--muted);font-size:17px;line-height:1.85;max-width:32ch}
    .crown-portrait{position:relative;display:block;margin:44px auto 0;max-width:440px}
    .crown-portrait img{filter:grayscale(1);-webkit-mask-image:linear-gradient(180deg,#000 72%,transparent 99%);mask-image:linear-gradient(180deg,#000 72%,transparent 99%)}
    .crown-portrait img{display:block;width:100%;height:auto}
    @media(min-width:901px){
      .crown-section{width:100%;max-width:none;margin:80px 0 0;padding:56px 24px 48px;background:var(--paper);border-block:1px solid var(--rule);align-items:center}
      .crown-mark{font-size:104px;margin-bottom:4px}
      .crown-section h2{font-size:clamp(48px,4.6vw,68px);line-height:1.3;max-width:26ch}
      .crown-caption{font-size:18px;margin-top:18px;max-width:42ch}
      .crown-portrait{max-width:450px;margin-top:26px}
    }
    @media(max-width:900px){
      .crown-section{margin-top:44px}
      .crown-mark{font-size:76px;margin-bottom:16px}
      .crown-caption{font-size:15px}
      .crown-portrait{max-width:310px;margin-top:30px}
    }
    /* overview */
    .firm-overview{width:100%;max-width:var(--container);margin:88px auto 0;padding:0 var(--gutter);display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start}
    .section-marker{grid-column:1/span 12;display:flex;align-items:center;gap:12px;color:var(--muted);font-size:13px;letter-spacing:.1em;margin-bottom:26px}
    .section-marker i{display:block;width:34px;height:1px;background:var(--gold)}
    .overview-copy{grid-column:1/span 12;border-top:1px solid var(--rule);padding-top:32px;margin-top:6px}
    .overview-copy h2{margin:16px 0 0;color:var(--ink);font-size:clamp(34px,3.9vw,50px);line-height:1.4}
    .overview-copy p{margin:18px 0 0;color:var(--body);font-size:18px;line-height:1.95;max-width:70ch}
            
    /* partners */
    .about-partners-section{width:100%;max-width:var(--container);margin:88px auto 0;padding:0 var(--gutter)}
    .partners-copy h2{margin:16px 0 0;color:var(--ink);font-size:clamp(30px,3.4vw,44px);line-height:1.4}
    .partners-copy p{margin:16px 0 0;color:var(--muted);font-size:16px;line-height:1.9;max-width:56ch}
    .partners-caption{display:block;margin-top:10px;color:var(--muted);font-size:14px}
    .partners-visual{overflow:hidden;margin-top:32px;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
    .about-partners-track{display:flex;width:max-content;animation:partner-slide 42s linear infinite}
    .partners-visual:hover .about-partners-track{animation-play-state:paused}
    .about-partners-sequence{display:flex;align-items:center;gap:72px;padding:32px 36px}
    .about-partner-tile{display:grid;place-items:center;min-width:140px;margin:0}
    .about-partner-tile img{display:block;max-width:160px;min-height:42px;max-height:60px;object-fit:contain;transition:opacity .2s ease}
    .about-partner-tile img:hover{opacity:.75}
    @keyframes partner-slide{from{transform:translateX(0)}to{transform:translateX(-50%)}}

    /* purpose */
    .purpose-section{width:100%;max-width:var(--container);margin:88px auto 0;padding:0 var(--gutter)}
    .purpose-heading h2{margin:16px 0 0;color:var(--ink);font-size:clamp(30px,3.4vw,44px);line-height:1.4;max-width:24ch}
    .purpose-heading p:last-child{margin:16px 0 0;color:var(--muted);font-size:16px;line-height:1.9;max-width:56ch}
    .purpose-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:56px;margin-top:40px;padding-top:32px;border-top:1px solid var(--rule)}
    .purpose-card h3{margin:12px 0 0;color:var(--ink);font-size:24px;line-height:1.6}
    .purpose-card p{margin:12px 0 0;color:var(--muted);font-size:16px;line-height:1.9}

    /* values and goals */
    .values-section,.goals-section{width:100%;max-width:var(--container);margin:88px auto 0;padding:0 var(--gutter)}
    .values-heading h2,.goals-heading h2{margin:16px 0 0;color:var(--ink);font-size:clamp(30px,3.4vw,44px);line-height:1.4;max-width:24ch}
    .values-heading p:last-child{margin:16px 0 0;color:var(--muted);font-size:16px;line-height:1.9;max-width:56ch}
    .values-grid,.goals-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:56px;margin-top:40px;border-top:1px solid var(--rule)}
    .value-card,.goal-card{padding:24px 0;border-bottom:1px solid var(--rule)}
    .value-card h3,.goal-card h3{margin:0;color:var(--ink);font-size:20px;line-height:1.6}
    .value-card p,.goal-card p{margin:8px 0 0;color:var(--muted);font-size:15px;line-height:1.85}
    .value-card i{display:none}

    /* commitment */
    .commitment-section{width:100%;max-width:var(--container);margin:88px auto 0;padding:0 var(--gutter)}
    .commitment-copy h2{margin:16px 0 0;color:var(--ink);font-size:clamp(30px,3.4vw,44px);line-height:1.4;max-width:24ch}
    .commitment-copy p{margin:16px 0 0;color:var(--body);font-size:17px;line-height:1.9;max-width:60ch}
    .commitment-copy a{display:inline-flex;align-items:center;gap:10px;margin-top:24px;padding-bottom:4px;border-bottom:1px solid var(--rule-strong);color:var(--ink);font-size:17px;text-decoration:none}
    .commitment-copy a:hover{border-color:var(--ink)}

    /* closing band */
    .about-cta{margin-top:88px;padding:72px 0;background:var(--charcoal);color:var(--on-dark)}
    .about-cta{padding-inline:max(var(--gutter),calc((100% - var(--container))/2 + var(--gutter)))}
    .about-cta h2{margin:16px 0 0;color:var(--on-dark);font-size:clamp(30px,3.4vw,42px);line-height:1.4;max-width:24ch}
    .about-cta .eyebrow{color:var(--on-dark-muted)}
    .about-cta a{display:inline-flex;align-items:center;gap:10px;margin-top:28px;min-height:52px;padding:0 28px;background:var(--sand);border:1px solid var(--sand);color:var(--charcoal);font-size:var(--size-5);text-decoration:none}
    .about-cta a:hover{background:#F6EFE2;border-color:#F6EFE2}

    @media(max-width:900px){
      .overview-copy{grid-column:1/span 12}
      .purpose-grid,.values-grid,.goals-grid{grid-template-columns:minmax(0,1fr);gap:0}
      .purpose-card{padding-bottom:24px;border-bottom:1px solid var(--rule)}
    }
    @media(max-width:700px){
      .about-hero{padding:44px 20px 0}
      .about-hero h1{font-size:34px;line-height:1.5}
      .hero-lead{font-size:17px;line-height:1.9}
      .firm-overview,.about-partners-section,.purpose-section,.values-section,.goals-section,.commitment-section{margin-top:64px;padding-inline:20px}
      .about-cta{margin-top:64px;padding:48px 20px}
      .about-cta a{width:100%;justify-content:center}
      .about-partners-sequence{gap:44px;padding:26px 24px}
      .about-partner-tile{min-width:104px}
      .about-partner-tile img{max-width:118px;min-height:36px;max-height:48px}
    }
    @media(prefers-reduced-motion:reduce){.about-partners-track{animation:none}.partners-visual{-webkit-mask-image:none;mask-image:none}}
  `],
})
export class AboutPageComponent {
  /** Router link to the consultation page, built from the shared route constant. */
  get consultationRoute(): string[] { return consultationLink(this.i18n.locale()); }

  readonly i18n = inject(LanguageService);
  readonly partners = [
    { nameEn: 'Jadwa Investment', nameAr: 'جدوى للاستثمار', logo: 'assets/profile/partners/jadwa-investment.png' },
    { nameEn: 'National Franchises', nameAr: 'الامتيازات الوطنية', logo: 'assets/profile/partners/national-franchises.png' },
    { nameEn: 'National Center for Non-Profit Sector', nameAr: 'المركز الوطني لتنمية القطاع غير الربحي', logo: 'assets/profile/partners/nonprofit-center.png' },
    { nameEn: 'Hawsabah', nameAr: 'حوسبة', logo: 'assets/profile/partners/hawsabah.png' },
    { nameEn: 'SURE Global Tech', nameAr: 'شور العالمية للتقنية', logo: 'assets/profile/partners/sure-global-tech.png' },
    { nameEn: 'ZOOD', nameAr: 'زود', logo: 'assets/profile/partners/zood.png' },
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
