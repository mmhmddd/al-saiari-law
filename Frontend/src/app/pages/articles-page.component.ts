import { RevealDirective } from './shared/reveal.directive';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/services/api.service';
import { LanguageService } from '../core/services/language.service';
import { SeoService } from '../core/services/seo.service';
import { SiteFooterComponent } from './shared/site-footer.component';
import { SiteNavbarComponent } from './shared/site-navbar.component';
import { consultationLink } from '../core/public-routes';

interface PublicArticle {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  featuredImage?: { url?: string | null };
  imageAlt?: string;
  publishedAt?: string;
}

@Component({
  standalone: true,
  imports: [RevealDirective, CommonModule, RouterLink, SiteNavbarComponent, SiteFooterComponent],
  template: `
    <main class="articles-page" [attr.dir]="i18n.direction()" [class.is-ar]="ar">
      <app-site-navbar />

      <header class="page-head">
        <div class="wrap">
          <p class="tw-label"><span>{{ ar ? 'المدونات' : 'Blog' }}</span><span class="lat">BLOG</span><i aria-hidden="true"></i></p>
          <h1 appReveal="up">{{ ar ? 'معرفة عملية لقراراتك القادمة.' : 'Practical insight for your next decision.' }}</h1>
          <p class="page-lead">{{ ar ? 'مقالات حول مسائل الأعمال والقانون في المملكة العربية السعودية.' : 'Perspectives on business and legal matters in Saudi Arabia.' }}</p>
          <div class="page-rule"></div>
        </div>
      </header>

      <section appReveal="up" class="page-section" aria-label="Articles">
        <div class="wrap">
          @if (loading) { <p class="articles-state" role="status">{{ ar ? 'جارٍ تحميل المقالات…' : 'Loading articles…' }}</p> }
          @else if (!articles.length) { <p class="articles-state">{{ ar ? 'لا توجد مقالات منشورة حالياً.' : 'No articles are published yet.' }}</p> }
          @else {
            <ul class="page-list">
              @for (article of articles; track article.slug; let i = $index) {
                <li appReveal="up" [revealDelay]="(i % 4) * 90">
                  <a [routerLink]="['/', i18n.locale(), 'articles', article.slug]">
                    <span>
                      <span class="name">{{ article.title }}</span>
                      @if (article.excerpt) { <span class="desc">{{ article.excerpt }}</span> }
                    </span>
                    <span class="more">{{ ar ? 'اقرأ المقال' : 'Read article' }}<span aria-hidden="true"> ↗</span></span>
                  </a>
                </li>
              }
            </ul>
          }
        </div>
      </section>

      <section appReveal="up" class="page-cta">
        <div class="wrap">
          <p class="tw-label on-dark"><span>{{ ar ? 'خطوتك القادمة' : 'Next step' }}</span><span class="lat">CONSULTATION</span><i aria-hidden="true"></i></p>
          <h2 appReveal="up">{{ ar ? 'احجز استشارتك الأولى مجانًا.' : 'Book your first consultation free.' }}</h2>
          <p>{{ ar ? 'أخبرنا بما تحتاجه، وسنوضح لك الخطوة القانونية التالية.' : 'Tell us what you need and our legal team will point you to the right next step.' }}</p>
          <a class="btn" [routerLink]="consultationRoute">{{ ar ? 'احجز استشارة' : 'Book a consultation' }}</a>
        </div>
      </section>

      <app-site-footer />
    </main>
  `,
  styles: [`
    :host{display:block;background:var(--sand)}
    .wrap{width:100%;max-width:var(--container);margin:0 auto;padding:0 var(--gutter)}
    .articles-state{margin:0;color:var(--muted);font-size:17px;line-height:1.9}
    .tw-label.on-dark,.tw-label.on-dark .lat{color:var(--on-dark-muted)}
    @media(max-width:700px){.wrap{padding:0 20px}}
  `],
})
export class ArticlesPageComponent {
  /** Router link to the consultation page, built from the shared route constant. */
  get consultationRoute(): string[] { return consultationLink(this.i18n.locale()); }

  readonly i18n = inject(LanguageService);
  private readonly api = inject(ApiService);
  private readonly seo = inject(SeoService);
  readonly fallbackImage = 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80';
  articles: PublicArticle[] = [];
  loading = true;
  constructor() {
    this.seo.setPageMetadata(
      this.ar ? 'المقالات والرؤى القانونية | Tadeed Law' : 'Legal Articles & Insights | Tadeed Law',
      this.ar ? 'اقرأ مقالات قانونية عملية للأفراد والمنشآت في المملكة العربية السعودية.' : 'Read practical legal insights for individuals and businesses in Saudi Arabia.',
      `/${this.i18n.locale()}/articles`,
    );
    this.api.get<{ items: PublicArticle[] }>('/articles', { lang: this.i18n.locale(), limit: 100 }).subscribe({
      next: (response) => { this.articles = response.data.items || []; this.loading = false; },
      error: () => { this.articles = []; this.loading = false; },
    });
  }
  get ar(): boolean { return this.i18n.locale() === 'ar'; }
}
