import { Component, inject } from "@angular/core";
import { LanguageService } from "../core/services/language.service";
import { ConsultationBookingPageComponent } from "./consultation-booking-page.component";
import { HomeHeroComponent } from "./shared/home-hero.component";
import { SiteNavbarComponent } from "./shared/site-navbar.component";
import { SiteFooterComponent } from "./shared/site-footer.component";
import { RouterLink } from "@angular/router";
import { SERVICE_OFFERINGS } from "./service-catalog";
import { consultationLink } from '../core/public-routes';
import { RevealDirective } from "./shared/reveal.directive";

@Component({
  standalone: true,
  imports: [
    HomeHeroComponent,
    SiteNavbarComponent,
    SiteFooterComponent,
    ConsultationBookingPageComponent,
    RouterLink,
    RevealDirective,
  ],
  template: `
    <main class="site" [attr.dir]="i18n.direction()" [class.is-ar]="i18n.locale() === 'ar'">
      <app-site-navbar [overlay]="true" />

      <app-home-hero />
      <section class="crown-quote" aria-labelledby="crown-quote-heading">
        <div class="wrap crown-grid">
          <figure class="crown-portrait" appReveal="right">
            <span class="crown-mark-big" aria-hidden="true">\u201D</span>
            <img src="assets/brand/crown-prince-dal.png" [alt]="ar ? 'صاحب السمو الملكي الأمير محمد بن سلمان' : 'His Royal Highness Prince Mohammed bin Salman'" width="750" height="750" loading="lazy" />
          </figure>
          <div class="crown-copy" appReveal="left" [revealDelay]="120">
            <span class="crown-mark" aria-hidden="true">\u201D</span>
            <h2 id="crown-quote-heading">
              @if (ar) { <span>ما يمكننا فعله هو</span><span>تشجيع قوة</span><span>القانون.</span> }
              @else { <span>What we can do is</span><span>encourage the power</span><span>of the law.</span> }
            </h2>
            <p class="crown-attribution">{{ ar ? 'صاحب السمو الملكي الأمير محمد بن سلمان، ولي عهد ورئيس مجلس الوزراء في المملكة العربية السعودية' : 'HRH Prince Mohammed bin Salman, Crown Prince and Prime Minister of the Kingdom of Saudi Arabia' }}</p>
          </div>
        </div>
      </section>


      <section class="about" id="about">
        <div class="wrap about-grid">
          <div class="about-copy" appReveal="right">
            <p class="tw-label"><span>{{ ar ? 'من نحن' : 'About' }}</span><span class="lat">ABOUT</span><i aria-hidden="true"></i></p>
            <h2>{{ ar ? 'شريك قانوني استراتيجي للأعمال.' : 'A strategic legal partner in business.' }}</h2>
            <div class="about-body">
              <p>
                {{ ar ? 'نقدّم للشركات والمؤسسات مشورة قانونية عملية تواكب دورة أعمالها؛ من تأسيس الكيانات وتنظيم الحوكمة وصياغة العقود، إلى إدارة المنازعات والامتثال للأنظمة السعودية. نعمل كشريك قانوني يوازن بين حماية المصالح وتمكين القرار، برؤية تواكب تطورات السوق ومستهدفات رؤية السعودية 2030.' : 'A licensed Saudi law firm delivering integrated legal services to businesses and organizations. Our experienced team supports clients across commercial law, corporate governance, contracts, disputes and regulatory compliance. We work with precision, transparency and responsiveness to protect client interests and support their goals in a changing Saudi market.' }}
              </p>
              <p>
                {{ ar ? 'نغطي تأسيس الشركات، والحوكمة، والعقود، والمنازعات، والامتثال، ضمن فريق واحد يتابع الملف من أوله لآخره.' : 'We cover incorporation, governance, contracts, disputes and compliance within one team that follows a matter from beginning to end.' }}
              </p>
              <p>
                {{ ar ? 'ونبقى مع العميل بعد التنفيذ: متابعة دورية، وتحديث لما يتغيّر من الأنظمة، ومراجعة لما تم بناؤه.' : 'We stay with the client after execution: periodic follow-up, updates as regulations change, and a review of what has been built.' }}
              </p>
            </div>
            <a class="text-link" [routerLink]="['/', i18n.locale(), 'about']">{{ ar ? 'تعرف علينا أكثر' : 'More about us' }}<span aria-hidden="true">↗</span></a>
          </div>

          <aside class="about-aside" appReveal="left" [revealDelay]="150">
            <img class="about-aside-lockup" src="assets/brand/tadeed-lockup-dark.png" [alt]="ar ? 'تعضيد، مكتب محاماة واستشارات قانونية' : 'Tadeed Law Firm'" width="1071" height="176" loading="lazy" />
            <ul class="about-values">
              <li><span class="icon-disc" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg></span><span>{{ ar ? 'سرية مهنية كاملة' : 'Full professional confidentiality' }}</span></li>
              <li><span class="icon-disc alt" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M5 21h14"/><path d="M12 6H5m7 0h7"/><path d="M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6Zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 6Z"/></svg></span><span>{{ ar ? 'وضوح في كل خطوة' : 'Clarity at every step' }}</span></li>
              <li><span class="icon-disc" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><path d="M16 5.5a3.5 3.5 0 0 1 0 6.4M18.5 15.4c1.4.7 2.3 2.2 2.6 4.6"/></svg></span><span>{{ ar ? 'فريق واحد من البداية للنهاية' : 'One team, start to finish' }}</span></li>
            </ul>
            <a class="about-aside-dl" [href]="profileUrl" [attr.download]="profileFileName">
              {{ ar ? 'تحميل البروفايل' : 'Download profile' }}
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v10.5" /><path d="M7.5 10 12 14.5 16.5 10" /><path d="M5 19.5h14" /></svg>
            </a>
            <a class="about-aside-vision" href="https://www.vision2030.gov.sa" target="_blank" rel="noopener">{{ ar ? 'رؤية ٢٠٣٠' : 'Vision 2030' }}<span aria-hidden="true">↗</span></a>
          </aside>

        </div>
      </section>

      <section class="services" id="services">
        <div class="wrap" appReveal="down">
          <p class="tw-label"><span>{{ ar ? 'خدماتنا' : 'Services' }}</span><span class="lat">SERVICES</span><i aria-hidden="true"></i></p>
          <h2>{{ ar ? 'ما نعمله، من أول سؤال حتى التنفيذ.' : 'What we do, from first question to delivery.' }}</h2>
          <hr class="tw-rule" />
          <ol class="service-list">
            @for (service of services; track service.id; let i = $index) {
              <li>
                <div class="service-row" appReveal="up" [revealDelay]="(i % 4) * 90">
                  <span class="service-icon">
                    <span class="icon-disc" [class.alt]="i % 2 === 1" aria-hidden="true">
                      @switch (service.id) {
                      @case ('litigation-advocacy') { <svg viewBox="0 0 24 24"><path d="M12 3v18"/><path d="M5 21h14"/><path d="M12 6H5m7 0h7"/><path d="M5 6l-2.5 6a3.5 3.5 0 0 0 5 0L5 6Zm14 0l-2.5 6a3.5 3.5 0 0 0 5 0L19 6Z"/></svg> }
                      @case ('legal-advisory') { <svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg> }
                      @case ('company-formation') { <svg viewBox="0 0 24 24"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h3a1 1 0 0 1 1 1v11"/><path d="M2 21h20"/><path d="M8 7h2m-2 4h2m-2 4h2m4-8h0m0 4h0m0 4h0"/></svg> }
                      @case ('foreign-investment') { <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z"/></svg> }
                      @case ('franchising') { <svg viewBox="0 0 24 24"><path d="M4 10.5 5.5 4h13L20 10.5a3.2 3.2 0 0 1-6.4 0 3.2 3.2 0 0 1-6.4 0A3.2 3.2 0 0 1 4 10.5Z"/><path d="M5 13.5V20h14v-6.5"/><path d="M9.5 20v-5h5v5"/></svg> }
                      @case ('intellectual-property') { <svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/></svg> }
                      @case ('contracts-transactions') { <svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M10 12h5m-5 4h5"/></svg> }
                        @default { <svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v2"/></svg> }
                      }
                    </span>
                    <span class="num" aria-hidden="true">{{ i + 1 < 10 ? '0' + (i + 1) : (i + 1) }}</span>
                  </span>
                  <div class="service-text">
                    <a class="service-name" [routerLink]="['/', i18n.locale(), 'services', service.id]">{{ ar ? service.ar : service.en }}</a>
                    <span class="service-desc">{{ ar ? service.descAr : service.descEn }}</span>
                    <div class="service-actions">
                      <a class="btn btn--sm" [routerLink]="consultationRoute">{{ ar ? 'احجز الخدمة' : 'Book this service' }}</a>
                      <a class="more" [routerLink]="['/', i18n.locale(), 'services', service.id]">{{ ar ? 'اعرف المزيد' : 'Learn more' }}<span aria-hidden="true">↗</span></a>
                    </div>
                  </div>
                </div>
              </li>
            }
          </ol>
          <a class="btn btn--ghost services-all" [routerLink]="['/', i18n.locale(), 'services']">{{ ar ? 'جميع الخدمات' : 'All services' }}</a>
        </div>
      </section>

      <section class="partners" aria-labelledby="home-partners-heading" appReveal="up">
        <div class="wrap">
          <p class="tw-label"><span id="home-partners-heading">{{ ar ? 'شركاء' : 'Partners' }}</span><span class="lat">PARTNERS</span><i aria-hidden="true"></i></p>
          <div class="partner-viewport">
            <ul class="partner-track">
              @for (partner of partnerLoop; track $index) {
                <li><img [src]="partner.logo" [alt]="$index < partners.length ? (ar ? partner.nameAr : partner.nameEn) : ''" loading="lazy" /></li>
              }
            </ul>
          </div>
        </div>
      </section>

      <section class="vision" aria-labelledby="vision-heading">
        <div class="wrap">
          <div class="vision-head" appReveal="right">
            <p class="tw-label on-dark"><span>{{ ar ? 'رؤية ٢٠٣٠' : 'Vision 2030' }}</span><span class="lat">VISION 2030</span><i aria-hidden="true"></i></p>
            <h2 id="vision-heading">{{ ar ? 'اقتصاد منظّم، يبدأ بقانون واضح.' : 'A structured economy starts with clear law.' }}</h2>
            <hr />
          </div>
          <div class="vision-grid">
            <div class="vision-copy">
              <p class="lead">{{ ar ? 'نواكب ما تتطلبه رؤية المملكة ٢٠٣٠ من بيئة أعمال واضحة ومنظّمة.' : 'We keep pace with what Vision 2030 asks of a clear, well-ordered business environment.' }}</p>
              <p class="body">{{ ar ? 'ندعم عملاءنا في تأسيس أعمالهم ونموّها، وحماية حقوقهم، وإدارة مخاطرهم القانونية. نقرأ المشروع قبل أن يُبنى، ونضع العقود والحوكمة في مكانها الصحيح من البداية، ونتابع التنفيذ مع الجهات النظامية خطوة بخطوة. عملنا أن تنتقل الفكرة إلى كيان قائم، وأن يبقى القرار التجاري قراراً قانونياً سليماً في الوقت نفسه.' : 'We support our clients as they establish and grow, protect their rights and manage legal risk. We read a project before it is built, put contracts and governance in the right place from the start, and follow each step with the regulatory authorities. Our work is to move an idea into a standing entity while keeping every commercial decision legally sound.' }}</p>
              <p class="body">{{ ar ? 'هذا ما تعنيه رؤية ٢٠٣٠ على مستوى المكتب: بيئة أعمال تعرف قواعدها، وتنمو داخل إطار واضح.' : 'That is what Vision 2030 means at the level of a practice: a business environment that knows its rules and grows inside a clear frame.' }}</p>
              <img class="vision-lockup" src="assets/brand/tadeed-lockup-light.png" [alt]="ar ? 'تعضيد، مكتب محاماة واستشارات قانونية' : 'Tadeed Law Firm'" loading="lazy" width="1071" height="176" />
            </div>

            <figure class="vision-plate" appReveal="left">
              <img src="assets/brand/riyadh-skyline.jpg" [alt]="ar ? 'أفق مدينة الرياض عند الغروب' : 'The Riyadh skyline at sunset'" width="1200" height="899" loading="lazy" />
            </figure>
          </div>
          <div class="vision-cta">
            <a class="btn" [routerLink]="consultationRoute">{{ ar ? 'احجز استشارة' : 'Book a consultation' }}</a>
          </div>
        </div>
      </section>

      <section class="articles" id="insights">
        <div class="wrap" appReveal="left">
          <p class="tw-label"><span>{{ ar ? 'المدونات' : 'Blog' }}</span><span class="lat">BLOG</span><i aria-hidden="true"></i></p>
          <h2>{{ ar ? 'ما نكتبه عن القانون في السعودية.' : 'What we write about Saudi law.' }}</h2>
          <hr class="tw-rule" />
          <ul class="article-list">
            @for (article of mockArticles; track article.id) {
              <li>
                <button type="button" (click)="selectedArticle = article">
                  <span class="article-title">{{ ar ? article.titleAr : article.titleEn }}</span>
                  <span class="article-meta">{{ ar ? article.categoryAr : article.categoryEn }}<span aria-hidden="true"> · </span>{{ article.date }}</span>
                  <span class="article-more">{{ ar ? 'اقرأ المقال' : 'Read article' }}<span aria-hidden="true">↗</span></span>
                </button>
              </li>
            }
          </ul>
          <a class="btn btn--ghost" [routerLink]="['/', i18n.locale(), 'articles']">{{ ar ? 'جميع المدونات' : 'All articles' }}</a>
        </div>
        @if (selectedArticle; as article) {
          <div class="article-modal-backdrop" (click)="selectedArticle = null">
            <section
              class="article-modal"
              role="dialog"
              aria-modal="true"
              [attr.aria-label]="ar ? article.titleAr : article.titleEn"
              (click)="$event.stopPropagation()"
            >
              <button
                class="article-modal-close"
                type="button"
                (click)="selectedArticle = null"
                [attr.aria-label]="ar ? 'إغلاق المقال' : 'Close article'"
              >
                ×
              </button>
              <span class="article-modal-category"
                >{{ ar ? article.categoryAr : article.categoryEn }} ·
                {{ ar ? "مقال تجريبي" : "SAMPLE ARTICLE" }}</span
              >
              <h2>{{ ar ? article.titleAr : article.titleEn }}</h2>
              <p>{{ ar ? article.excerptAr : article.excerptEn }}</p>
              <p>{{ ar ? article.bodyAr : article.bodyEn }}</p>
            </section>
          </div>
        }
      </section>

      <section class="faq-section" id="faq" appReveal="up">
        <div>
          <p class="eyebrow">
            {{ ar ? "قبل أن تبدأ." : "A FEW FIRST ANSWERS" }}
          </p>
          <h2>{{ ar ? "الأسئلة الشائعة" : "Frequently asked questions" }}</h2>
        </div>
        <div class="faq-list">
          <details>
            <summary>{{ ar ? "كيف أبدأ بطلب استشارة؟" : "How do I request a consultation?" }}<span>+</span></summary>
            <p>{{ ar ? "ابدأ بمشاركة نبذة واضحة عن المسألة والنتيجة التي تسعى إليها، مع أي مواعيد أو مستندات أساسية ذات صلة. يساعدنا ذلك على فهم احتياجك وتوجيهك إلى الخطوة التالية، ثم يمكن ترتيب موعد لمناقشة التفاصيل ونطاق العمل المتوقع." : "Start by sharing a clear outline of the matter, the outcome you are seeking, and any relevant deadlines or key documents. This helps us understand what you need and guide you to the next step. You can then arrange a consultation to discuss the details and the proposed scope of work." }} <a [routerLink]="consultationRoute">{{ ar ? "اطلب استشارة" : "Request a consultation" }}</a>.</p>
          </details>
          <details>
            <summary>{{ ar ? "هل يمكنني معرفة الخيارات المتاحة قبل اتخاذ قرار؟" : "Can I understand my options before deciding?" }}<span>+</span></summary>
            <p>{{ ar ? "نعم. نبدأ بفهم الوقائع والأهداف، ثم نوضح المسارات القانونية الممكنة وما يرتبط بها من خطوات واعتبارات ومخاطر عملية. يتيح لك ذلك مقارنة الخيارات وطرح أسئلتك قبل اختيار المسار المناسب، مع تحديد ما يحتاج إلى مراجعة مستندات أو معلومات إضافية." : "Yes. We begin by understanding the facts and your goals, then explain the available legal paths and their practical steps, considerations and risks. This gives you room to compare options and ask questions before choosing a direction, while identifying anything that needs further documents or information." }}</p>
          </details>
          <details>
            <summary>{{ ar ? "كيف تتعاملون مع سرية المعلومات؟" : "How is confidential information handled?" }}<span>+</span></summary>
            <p>{{ ar ? "نتعامل مع المعلومات التي تشاركها بعناية وسرية مهنية، ونطلب فقط ما يلزم لفهم المسألة وتقييمها. قبل بدء أي عمل، نوضح نطاق التكليف وآلية التواصل والمستندات المطلوبة، حتى تكون الخطوات والتوقعات واضحة من البداية." : "We handle information you share with care and professional discretion, and request only what is needed to understand and assess the matter. Before work begins, we clarify the engagement scope, communication process and documents required so the steps and expectations are clear from the start." }}</p>
          </details>
          <details>
            <summary>{{ ar ? "ما هي الخدمات القانونية التي تقدمها الشركة؟" : "What legal services does the firm provide?" }}<span>+</span></summary>
            <p>{{ ar ? "تشمل خدماتنا التقاضي والترافع، والاستشارات القانونية، وتأسيس الشركات والخدمات التجارية، والاستثمار الأجنبي، والامتياز التجاري، والملكية الفكرية، والعقود والصفقات التجارية. تختلف الخطوات بحسب طبيعة كل مسألة، ويمكنك الاطلاع على تفاصيل الخدمات أو التواصل معنا لتوضيح ما يناسب احتياجك." : "Our services include litigation and advocacy, legal advisory, company formation and commercial services, foreign investment, franchising, intellectual property, and contracts and commercial transactions. The right approach depends on the matter, so explore the service details or contact us to discuss what fits your needs." }} <a [routerLink]="['/', i18n.locale(), 'services']">{{ ar ? "استعرض الخدمات القانونية" : "Explore legal services" }}</a>.</p>
          </details>
          <details>
            <summary>{{ ar ? "هل تتعاملون مع القضايا الفردية والشركات؟" : "Do you work with individuals and companies?" }}<span>+</span></summary>
            <p>{{ ar ? "نعم، نستقبل استفسارات الأفراد والشركات، ونعمل على فهم ظروف كل عميل وأهدافه قبل اقتراح الخطوات المناسبة. قد تشمل المسائل الفردية استشارة أو تمثيلاً قانونياً، بينما قد تحتاج الشركات إلى دعم مستمر في العقود والحوكمة والمعاملات التجارية أو النزاعات. تواصل معنا لشرح حالتك وتحديد نطاق المساعدة الممكنة." : "Yes. We hear from both individuals and businesses, and take time to understand each client's circumstances and goals before discussing suitable next steps. Individual matters may call for advice or representation, while businesses may need ongoing support with contracts, governance, transactions or disputes. Contact us to describe your situation and discuss the support that may be appropriate." }} <a [routerLink]="['/', i18n.locale(), 'contact']">{{ ar ? "تواصل معنا" : "Contact us" }}</a>.</p>
          </details>
        </div>
      </section>

      <app-consultation-booking-page [embedded]="true" />

      <app-site-footer />
      <a
        class="whatsapp-float"
        href="https://wa.me/966538477786"
        target="_blank"
        rel="noopener noreferrer"
        [attr.aria-label]="
          ar
            ? 'تواصل معنا عبر واتساب على الرقم +966 53 847 7786'
            : 'Chat with us on WhatsApp at +966 53 847 7786'
        "
        title="+966 53 847 7786"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M16.04 3C8.88 3 3.05 8.82 3.05 15.98c0 2.28.6 4.5 1.73 6.47L3 29l6.72-1.76a12.94 12.94 0 0 0 6.31 1.61h.01c7.16 0 12.98-5.82 12.99-12.98A12.9 12.9 0 0 0 25.22 6.7 12.9 12.9 0 0 0 16.04 3Zm0 23.66h-.01c-1.96 0-3.88-.53-5.55-1.53l-.4-.24-3.99 1.05 1.06-3.89-.26-.4a10.68 10.68 0 0 1-1.64-5.67c0-5.96 4.85-10.81 10.82-10.81 2.89 0 5.61 1.13 7.65 3.17a10.75 10.75 0 0 1 3.16 7.66c0 5.97-4.85 10.82-10.82 10.82Zm5.94-8.1c-.33-.16-1.96-.97-2.26-1.08-.3-.11-.52-.16-.74.16-.22.33-.85 1.08-1.04 1.3-.19.22-.38.25-.71.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.95-1.83-2.28-.19-.33-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.79-1.01-2.45-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.3 3.51 5.57 4.92.78.34 1.39.55 1.87.7.79.25 1.5.21 2.06.13.63-.09 1.96-.8 2.24-1.57.27-.77.27-1.43.19-1.57-.08-.14-.3-.22-.63-.38Z"
          />
        </svg>
      </a>
    </main>
  `,
  styles: [`
    :host{display:block}
    .site{background:var(--sand);color:var(--body)}
    .wrap{width:100%;max-width:var(--container);margin:0 auto;padding:0 var(--gutter)}
    .site h2{font-size:clamp(34px,3.9vw,50px);line-height:1.4;color:var(--ink);margin:18px 0 0;max-width:22ch}


    /* ---------- crown quote (Daal-style) ---------- */
    .crown-quote{background:var(--surface);overflow:hidden}
    .crown-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.35fr);gap:24px;align-items:center;padding-top:72px;padding-bottom:0}
    .crown-portrait{position:relative;margin:0;justify-self:start;max-width:400px;width:100%}
    .crown-portrait img{display:block;width:100%;height:auto;filter:grayscale(1);-webkit-mask-image:linear-gradient(180deg,#000 72%,transparent 99%);mask-image:linear-gradient(180deg,#000 72%,transparent 99%)}
    .crown-mark-big{position:absolute;inset-inline-start:-6px;top:6%;z-index:0;color:var(--gold);opacity:.28;font-size:220px;line-height:.5;pointer-events:none}
    .crown-copy{position:relative;padding-bottom:72px}
    .crown-mark{display:block;color:var(--gold);font-size:64px;line-height:.55;margin-bottom:26px}
    .crown-copy h2{margin:0;font-size:clamp(42px,5.2vw,72px);line-height:1.3;font-weight:700;color:var(--ink);max-width:none}
    .crown-copy h2 span{display:block}
    .crown-attribution{margin:28px 0 0;color:var(--muted);font-size:17px;line-height:1.9;max-width:44ch}
    .site:not(.is-ar) .crown-portrait{justify-self:end}

    /* ---------- icon discs (Alhulafa-style) ---------- */
    .icon-disc{display:grid;place-items:center;flex:none;width:64px;height:64px;border-radius:50%;background:var(--gold);color:#fff;box-shadow:0 8px 20px rgba(167,125,80,.30);transition:transform .25s ease}
    .icon-disc.alt{background:#E7E0D2;color:var(--gold);box-shadow:none}
    .icon-disc svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
    .service-row:hover .icon-disc{transform:translateY(-3px) scale(1.04)}
    .service-icon{display:flex;flex-direction:column;align-items:center;gap:8px}
    .service-icon .num{padding-top:0}

    /* ---------- about aside ---------- */
    .about-aside{grid-column:8/span 5;margin-top:6px;border-top:1px solid var(--rule);padding-top:32px;display:flex;flex-direction:column;align-items:flex-start}
    .about-aside-lockup{display:block;width:190px;max-width:70%;height:auto}
    .about-values{list-style:none;margin:30px 0 0;padding:0;display:grid;gap:18px}
    .about-values li{display:flex;align-items:center;gap:16px;color:var(--ink);font-size:17px;line-height:1.7}
    .about-values .icon-disc{width:52px;height:52px}
    .about-values .icon-disc svg{width:25px;height:25px}
    .about-aside-dl{display:inline-flex;align-items:center;justify-content:center;gap:10px;margin-top:34px;min-height:48px;padding:0 22px;background:var(--charcoal);border:1px solid var(--charcoal);color:var(--sand);font-size:15px;text-decoration:none;transition:background .18s ease}
    .about-aside-dl:hover{background:var(--gold);border-color:var(--gold);color:#fff}
    .about-aside-vision{display:inline-flex;align-items:center;gap:8px;margin-top:16px;padding-bottom:3px;border-bottom:1px solid var(--rule-strong);color:var(--ink);font-size:15px;text-decoration:none}
    .about-aside-vision:hover{border-color:var(--gold);color:var(--gold)}

    /* ---------- about ---------- */
    .about{padding:96px 0 0}
    .about-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px;align-items:start}
    .about-copy{grid-column:1/span 6;border-top:1px solid var(--rule);padding-top:32px;margin-top:6px}
    .about-body{margin:26px 0 0;max-width:70ch}
    .about-body p{font-size:20px;line-height:1.9;color:var(--body)}
    .about-body p+p{margin-top:16px}
    .text-link{display:inline-flex;align-items:center;gap:10px;margin-top:26px;padding-bottom:4px;border-bottom:1px solid var(--rule-strong);color:var(--ink);font-size:17px;text-decoration:none;transition:border-color .18s ease,color .18s ease}
    .text-link:hover{border-color:var(--ink);color:var(--charcoal)}

    /* ---------- services ---------- */
    .services{padding:96px 0 0}
    .services .tw-rule{margin-top:40px}
    .service-list{list-style:none;margin:0;padding:0;columns:2;column-gap:64px}
    .service-list li{break-inside:avoid}
    .service-row{display:grid;grid-template-columns:auto minmax(0,1fr);gap:18px;align-items:start;padding:24px 0;border-bottom:1px solid var(--rule)}
    .num{color:var(--muted);font-size:14px;line-height:1.9;letter-spacing:.06em;padding-top:3px}
    .service-text{display:block;min-width:0}
    .service-name{display:inline-block;color:var(--ink);font-size:24px;line-height:1.6;text-decoration:none;transition:color .18s ease}
    .service-name:hover{color:var(--gold)}
    .service-desc{display:block;margin-top:6px;color:var(--muted);font-size:15px;line-height:1.85}
    .service-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px 20px;margin-top:18px}
    .service-actions .btn{min-height:42px;padding:0 18px;font-size:14px}
    .more{display:inline-flex;align-items:center;gap:8px;padding-bottom:3px;border-bottom:1px solid var(--ink);color:var(--ink);font-size:15px;line-height:1.6;text-decoration:none;transition:border-color .18s ease,color .18s ease}
    .more:hover{color:var(--gold);border-color:var(--gold)}
    .services-all{margin-top:40px}

    /* ---------- partners ---------- */
    .partners{padding:96px 0 0}
    .partner-viewport{overflow:hidden;direction:ltr;margin-top:32px;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
    .partner-track{list-style:none;display:flex;align-items:center;width:max-content;margin:0;padding:38px 0;direction:ltr;animation:partner-slide 64s linear infinite}
    .partner-viewport:hover .partner-track{animation-play-state:paused}
    .partner-track li{display:flex;flex:0 0 240px;align-items:center;justify-content:center}
    .partner-track img{display:block;width:auto;height:40px;max-width:186px;object-fit:contain;opacity:.92;transition:opacity .2s ease}
    .partner-track img:hover{opacity:1}
    @keyframes partner-slide{from{transform:translateX(0)}to{transform:translateX(-50%)}}
    @media(prefers-reduced-motion:reduce){
      .partner-track{animation:none;width:100%;justify-content:space-between}
      .partner-track li{flex:0 0 auto}
      .partner-track li:nth-child(n+7){display:none}
    }

    /* ---------- vision band ---------- */
    .vision{margin-top:96px;background:var(--charcoal);color:var(--on-dark);padding:38px 0 34px}
    .tw-label.on-dark,.tw-label.on-dark .lat{color:var(--on-dark-muted)}
    .vision-head h2{color:var(--on-dark)}
    .vision-head hr{margin:20px 0 0;height:1px;border:0;background:var(--rule-inv)}
    .vision-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:64px;align-items:stretch;margin-top:20px;max-width:none}
    .vision-copy{grid-column:1;grid-row:1;align-self:start}
    .vision-copy .lead{margin:0;color:#F2EADC;font-size:24px;line-height:1.7;max-width:none}
    .vision-copy .body{margin:18px 0 0;color:var(--on-dark-muted);font-size:16px;line-height:1.9;max-width:none}
    .vision-copy .btn{margin-top:32px}
    .vision-lockup{display:block;height:34px;width:auto;margin-top:34px;opacity:.92}
    /* the skyline is a plate beside the copy, not a background: it fills its
       column edge to edge, no frame, cropped to hold the tower cluster */
    .vision-plate{grid-column:2;grid-row:1;position:relative;margin:0;overflow:hidden;background:#1D1C19;min-height:0}
    .vision-plate img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:44% 50%}
    .vision-cta{margin-top:24px;padding-top:18px;border-top:1px solid var(--rule-inv);display:flex;justify-content:flex-start}
    .vision-cta .btn{background:var(--sand);border-color:var(--sand);color:var(--charcoal)}
    .vision-cta .btn:hover{background:#F6EFE2;border-color:#F6EFE2;color:var(--charcoal)}

    /* ---------- articles ---------- */
    .articles{padding:96px 0 0}
    .articles .tw-rule{margin-top:40px}
    .article-list{list-style:none;margin:0;padding:0}
    .article-list li{border-bottom:1px solid var(--rule)}
    .article-list button{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:baseline;gap:32px;width:100%;padding:26px 0;border:0;background:none;font-family:inherit;text-align:start;cursor:pointer}
    .article-more{display:inline-flex;align-items:center;gap:8px;flex:none;padding-bottom:3px;border-bottom:1px solid var(--ink);color:var(--ink);font-size:15px;line-height:1.6;transition:color .18s ease,border-color .18s ease}
    .article-list button:hover .article-more{color:var(--gold);border-color:var(--gold)}
    .article-title{color:var(--ink);font-size:24px;line-height:1.6;transition:color .18s ease}
    .article-list button:hover .article-title{color:var(--gold)}
    .article-meta{flex:none;color:var(--muted);font-size:14px;line-height:1.8;white-space:nowrap}
    .articles .btn{margin-top:40px}

    /* ---------- faq ---------- */
    .faq-section{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1fr);gap:64px;width:100%;max-width:var(--container);margin:0 auto;padding:96px var(--gutter) 0}
    .faq-section h2{font-size:clamp(28px,2.9vw,36px);margin:18px 0 0;color:var(--ink)}
    .faq-list details{border-bottom:1px solid var(--rule);padding:4px 0}
    .faq-list details:first-child{border-top:1px solid var(--rule)}
    .faq-list summary{display:flex;align-items:center;justify-content:space-between;gap:18px;padding:18px 0;color:var(--ink);font-size:19px;line-height:1.7;cursor:pointer;list-style:none}
    .faq-list summary::-webkit-details-marker{display:none}
    .faq-list summary span{color:var(--gold);font-size:22px;line-height:1;transition:transform .18s ease}
    .faq-list details[open] summary span{transform:rotate(45deg)}
    .faq-list p{margin:0 0 20px;color:var(--body);font-size:16px;line-height:1.9;max-width:64ch}
    .faq-list p a{color:var(--ink);border-bottom:1px solid var(--gold);text-decoration:none}

    /* ---------- article modal ---------- */
    .article-modal-backdrop{position:fixed;inset:0;z-index:200;display:grid;place-items:center;padding:24px;background:rgba(29,26,21,.55)}
    .article-modal{position:relative;width:min(720px,100%);max-height:86vh;overflow-y:auto;background:var(--surface);border:1px solid var(--rule);padding:48px}
    .article-modal h2{font-size:clamp(24px,2.6vw,32px);line-height:1.5;margin:14px 0 18px;color:var(--ink)}
    .article-modal p{font-size:17px;line-height:1.9;color:var(--body);margin:0 0 14px}
    .article-modal-category{color:var(--muted);font-size:12px;letter-spacing:.12em;text-transform:uppercase}
    .article-modal-close{position:absolute;inset-inline-end:16px;top:12px;width:40px;height:40px;border:1px solid var(--rule);background:transparent;color:var(--ink);font-size:22px;line-height:1;cursor:pointer}

    /* ---------- floating whatsapp ---------- */
    .whatsapp-float{position:fixed;inset-inline-end:24px;bottom:24px;z-index:150;display:grid;place-items:center;width:52px;height:52px;background:var(--charcoal);color:var(--sand);border-radius:50%;box-shadow:0 10px 26px rgba(45,41,34,.22);transition:background .18s ease}
    .whatsapp-float svg{width:26px;height:26px}
    .whatsapp-float:hover{background:var(--gold)}

    @media(max-width:900px){
      .about-copy{grid-column:1/span 12}
      .about-aside{grid-column:1/span 12;margin-top:40px}
      .service-list{columns:1}
      .faq-section{grid-template-columns:minmax(0,1fr);gap:32px}
      .partner-strip{grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}
    }
    @media(max-width:700px){
      .crown-grid{grid-template-columns:minmax(0,1fr);gap:8px;padding-top:48px}
      .crown-portrait{max-width:280px;justify-self:center}
      .crown-mark-big{font-size:140px}
      .crown-copy{padding-bottom:52px;text-align:center}
      .crown-copy h2{font-size:38px}
      .crown-attribution{margin-inline:auto;font-size:15px}
      .icon-disc{width:54px;height:54px}
      .icon-disc svg{width:26px;height:26px}
      .wrap{padding:0 20px}
      .about,.services,.partners,.articles{padding-top:64px}
      .vision{margin-top:64px;padding:32px 0 36px}
      .vision-grid{grid-template-columns:minmax(0,1fr);gap:30px;margin-top:32px}
      .vision-plate{grid-column:1;grid-row:1;aspect-ratio:16/10;min-height:0}
      .vision-copy{grid-column:1;grid-row:2}
      .vision-lockup{margin-top:28px}
      .faq-section{padding:64px 20px 0}
      .band img{height:220px}
      .band figcaption{padding:10px 20px 0;font-size:12px}
      .site h2{max-width:none}
      .about-body p{font-size:17px}
      .service-name{font-size:21px}
      .service-desc{font-size:15px}
      .article-list button{grid-template-columns:minmax(0,1fr);gap:8px;padding:20px 0}
      .article-more{justify-self:start}
      .about-copy,.about-portrait{grid-column:1/-1}
      .vision-cta{margin-top:40px;padding-top:28px}
      .vision-cta .btn{width:100%}
      .partner-viewport{overflow-x:auto;direction:rtl;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;-webkit-mask-image:linear-gradient(to left,transparent 0,#000 32px);mask-image:linear-gradient(to left,transparent 0,#000 32px)}
      .partner-viewport::-webkit-scrollbar{display:none}
      .partner-track{width:max-content;justify-content:flex-start;padding:26px 0;direction:rtl;animation:none}
      .partner-track li{flex:0 0 auto;padding-inline:16px;scroll-snap-align:start}
      .partner-track li:first-child{padding-inline-start:0}
      .partner-track li:nth-child(n+7){display:none}
      .partner-track img{height:34px;max-width:140px;opacity:.95}
      .article-title{font-size:20px}
      .article-meta{white-space:normal}
      .vision-copy .lead{font-size:20px}
      .partner-strip{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;padding:26px 0}
      .partner-strip img{max-height:42px}
      .faq-list summary{font-size:17px;padding:16px 0}
      .article-modal{padding:28px 22px}
      .whatsapp-float{width:46px;height:46px;inset-inline-end:16px;bottom:16px}
    }
  `],
})
export class PublicPageComponent {
  /** Router link to the consultation page, built from the shared route constant. */
  get consultationRoute(): string[] { return consultationLink(this.i18n.locale()); }

  readonly i18n = inject(LanguageService);
  get ar(): boolean {
    return this.i18n.locale() === "ar";
  }
  readonly services = SERVICE_OFFERINGS;
  readonly partners = [
    { nameEn: 'Jadwa Investment', nameAr: 'جدوى للاستثمار', logo: 'assets/profile/partners/jadwa-investment.png' },
    { nameEn: 'National Franchises', nameAr: 'الامتيازات الوطنية', logo: 'assets/profile/partners/national-franchises.png' },
    { nameEn: 'National Center for Non-Profit Sector', nameAr: 'المركز الوطني لتنمية القطاع غير الربحي', logo: 'assets/profile/partners/nonprofit-center.png' },
    { nameEn: 'Hawsabah', nameAr: 'حوسبة', logo: 'assets/profile/partners/hawsabah.png' },
    { nameEn: 'SURE Global Tech', nameAr: 'شور العالمية للتقنية', logo: 'assets/profile/partners/sure-global-tech.png' },
    { nameEn: 'ZOOD', nameAr: 'زود', logo: 'assets/profile/partners/zood.png' },
  ];
  readonly mockArticles = [
    {
      id: "contract-review",
      date: "2026-09-12",
      categoryAr: "العقود التجارية",
      categoryEn: "COMMERCIAL CONTRACTS",
      titleAr: "كيف تساعد مراجعة العقود على حماية مصالح شركتك؟",
      titleEn: "How can contract review protect your business interests?",
      excerptAr:
        "تعرّف على البنود الأساسية التي تستحق مراجعة دقيقة قبل توقيع أي اتفاق تجاري.",
      excerptEn:
        "A look at the clauses worth reviewing carefully before signing a commercial agreement.",
      bodyAr:
        "مراجعة العقد تساعد على تحديد الالتزامات، وآلية الدفع، وشروط الإنهاء، والمسؤولية عند الإخلال. اطلب توضيح البنود التي قد تؤثر في سير العمل قبل التوقيع.",
      bodyEn:
        "A careful review can clarify obligations, payment terms, termination conditions and liability. Make sure clauses that could affect day-to-day operations are understood before signing.",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1000&q=85",
    },
    {
      id: "company-formation",
      date: "2026-08-28",
      categoryAr: "تأسيس الشركات",
      categoryEn: "COMPANY FORMATION",
      titleAr: "اختيار الكيان القانوني المناسب لمشروعك",
      titleEn: "Choosing the right legal structure for your business",
      excerptAr:
        "فهم الفروقات بين الكيانات القانونية يساعدك على تأسيس أعمالك على أساس أوضح.",
      excerptEn:
        "Understanding the differences between legal entities helps you build on a clearer foundation.",
      bodyAr:
        "يعتمد اختيار الشكل القانوني على طبيعة النشاط، وعدد الشركاء، وخطط النمو والتمويل. تساعد مراجعة هذه العوامل مبكراً على تأسيس الكيان بما يلائم احتياجات المشروع.",
      bodyEn:
        "The right structure depends on your activity, partners, growth plans and funding needs. Reviewing these factors early can help you establish an entity that fits the business.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
    },
    {
      id: "intellectual-property",
      date: "2026-08-05",
      categoryAr: "الملكية الفكرية",
      categoryEn: "INTELLECTUAL PROPERTY",
      titleAr: "خطوات أولية لحماية علامتك التجارية",
      titleEn: "First steps to protecting your brand",
      excerptAr:
        "نظرة مبسطة على تسجيل العلامة التجارية ومتابعة استخدامها ضمن السوق.",
      excerptEn:
        "A practical introduction to registering your trademark and protecting its use in the market.",
      bodyAr:
        "ابدأ بتحديد الأصول التي تميز نشاطك، مثل الاسم والشعار والابتكارات. ثم تحقق من متطلبات التسجيل والمتابعة المناسبة لحماية هذه الحقوق في الأسواق ذات الصلة.",
      bodyEn:
        "Start by identifying the assets that distinguish your business, such as its name, logo and innovations. Then consider the relevant registration and monitoring steps for the markets where you operate.",
      image:
        "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1000&q=85",
    },
  ];
  /** The logo set twice: the marquee shifts by exactly one set for a seamless loop. */
  get partnerLoop(): (typeof this.partners) {
    return [...this.partners, ...this.partners];
  }

  /** Firm profile PDF, served from the frontend's static assets. */
  readonly profileUrl = 'assets/pdf/company-profile.pdf';
  readonly profileFileName = 'Tadeed-Company-Profile.pdf';
  selectedArticle: (typeof this.mockArticles)[number] | null = null;
}
