import { RevealDirective } from './shared/reveal.directive';
import { Component, Input, OnDestroy, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { ApiService } from '../core/services/api.service';
import { ConsultationService } from '../core/services/consultation.service';
import { LanguageService } from '../core/services/language.service';
import { SiteFooterComponent } from './shared/site-footer.component';
import { SiteNavbarComponent } from './shared/site-navbar.component';
import { SERVICE_OFFERINGS } from './service-catalog';

interface PublicServiceOption { _id: string; title: string; slug: string; }
interface ServiceApiOption { _id?: string; id?: string; title?: string | { en?: string; ar?: string; zh?: string }; slug?: string | { en?: string; ar?: string; zh?: string }; }
interface CreatedConsultation { _id?: string; }
interface CalendarDay { value: string; number: number; label: string; disabled: boolean; selected: boolean; }

@Component({
  selector: 'app-consultation-booking-page',
  standalone: true,
  imports: [RevealDirective, ReactiveFormsModule, SiteNavbarComponent, SiteFooterComponent],
  template: `
    <div class="booking-page" [attr.dir]="i18n.direction()" [class.is-ar]="ar" [class.embedded]="embedded" [class.form-only]="formOnly">
      @if (!embedded) { <app-site-navbar /> }
      <section class="booking-shell" [class.form-only-shell]="formOnly">
        @if (!formOnly) {
        <div class="booking-intro">
          <p class="eyebrow">{{ ar ? 'استشارة قانونية' : 'LEGAL CONSULTATION' }}</p>
          <h1 appReveal="up">{{ ar ? 'ابدأ بخطوة واضحة.' : 'Start with a clear next step.' }}</h1>
          <p class="booking-lead">{{ ar ? '\u0627\u062E\u062A\u0631 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064A\u0629 \u0623\u0648\u0644\u0627\u064B\u060C \u062B\u0645 \u062D\u062F\u062F \u0627\u0644\u064A\u0648\u0645 \u0648\u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u0646\u0627\u0633\u0628\u064A\u0646 \u0648\u0623\u062E\u0628\u0631\u0646\u0627 \u0628\u0628\u064A\u0627\u0646\u0627\u062A\u0643.' : (i18n.locale() === 'zh' ? '\u8bf7\u5148\u9009\u62e9\u6cd5\u5f8b\u670d\u52a1\uff0c\u7136\u540e\u9009\u62e9\u65e5\u671f\u548c\u65f6\u95f4\u5e76\u586b\u5199\u60a8\u7684\u8054\u7cfb\u65b9\u5f0f\u3002' : 'Choose a legal service first, then select a date and time and share your details.') }}</p>
          <div class="booking-points">
            <div><p>{{ ar ? 'اختر اليوم والوقت المناسبين' : 'Choose a day and time that works for you' }}</p></div>
            <div><p>{{ ar ? 'أخبرنا ببيانات التواصل والخدمة' : 'Share your contact details and legal service' }}</p></div>
            <div><p>{{ ar ? 'نتواصل معك لتأكيد الموعد' : 'We will contact you to confirm' }}</p></div>
          </div>
          <div class="booking-contact">
            <span>{{ ar ? 'تفضل التواصل مباشرة؟' : 'Prefer to speak with us?' }}</span>
            <a href="https://wa.me/966538477786" target="_blank" rel="noopener noreferrer">{{ ar ? 'تواصل عبر واتساب' : 'Message us on WhatsApp' }} <span aria-hidden="true">↗</span></a>
          </div>
          
        </div>
        }

        <section appReveal="up" class="booking-panel" aria-labelledby="booking-form-title">
          @if (submitted) {
            <div class="booking-success" role="status" aria-live="polite">
              <span class="success-icon" aria-hidden="true">✓</span>
              <p class="eyebrow">{{ ar ? 'تم استلام طلبك' : 'REQUEST RECEIVED' }}</p>
              <h2 appReveal="up">{{ ar ? 'شكراً لثقتك بنا.' : 'Thank you for reaching out.' }}</h2>
              <p>{{ ar ? 'وصل طلبك بنجاح. سيتواصل معك فريقنا قريباً لتأكيد الموعد والخطوات التالية.' : 'Your request has been sent. Our team will be in touch shortly to confirm your appointment and next steps.' }}</p>
              @if (audioUploadFailed) { <p class="upload-warning" role="status">{{ ar ? 'تم استلام طلبك، لكن تعذر حفظ التسجيل الصوتي. يمكنك التواصل معنا لإرسال التفاصيل الصوتية.' : 'Your request was received, but the voice recording could not be saved. Please contact us to share those details.' }}</p> }
              @if (confirmationNumber) { <small>{{ ar ? 'رقم الطلب' : 'Request reference' }} · {{ confirmationNumber }}</small> }
              <button type="button" class="submit-button" (click)="startAnother()">{{ ar ? 'إرسال طلب آخر' : 'Send another request' }} <span aria-hidden="true">↗</span></button>
            </div>
          } @else {
            @if (!serviceStepComplete) {
              <section class="service-step" aria-labelledby="booking-form-title">
                <span class="step-label">{{ ar ? '\u0627\u0644\u062E\u0637\u0648\u0629 \u0627\u0644\u0623\u0648\u0644\u0649 \u0645\u0646 \u062E\u0637\u0648\u062A\u064A\u0646' : (i18n.locale() === 'zh' ? '\u7b2c\u4e00\u6b65' : 'STEP 1 OF 2') }}</span>
                <h2 appReveal="up" id="booking-form-title">{{ ar ? '\u0627\u062E\u062A\u0631 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064A\u0629' : (i18n.locale() === 'zh' ? '\u9009\u62e9\u6cd5\u5f8b\u670d\u52a1' : 'Choose a legal service') }}</h2>
                <p>{{ ar ? '\u0627\u062E\u062A\u0631 \u0645\u062C\u0627\u0644 \u0627\u0644\u062F\u0639\u0645 \u0627\u0644\u0630\u064A \u062A\u062D\u062A\u0627\u062C\u0647 \u0644\u0644\u0645\u062A\u0627\u0628\u0639\u0629.' : (i18n.locale() === 'zh' ? '\u8bf7\u9009\u62e9\u60a8\u9700\u8981\u7684\u6cd5\u5f8b\u670d\u52a1\u3002' : 'Select the area of legal support you need to continue.') }}</p>
                <label class="service-step-field" for="booking-service-choice">{{ ar ? '\u0646\u0648\u0639 \u0627\u0644\u062E\u062F\u0645\u0629' : (i18n.locale() === 'zh' ? '\u670d\u52a1\u7c7b\u578b' : 'Legal service type') }}</label>
                <select id="booking-service-choice" class="service-step-select" [value]="form.controls.service.value" [disabled]="loadingServices" (change)="selectService($any($event.target).value)">
                  <option value="">{{ loadingServices ? (ar ? '\u062C\u0627\u0631\u064D \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062E\u062F\u0645\u0627\u062A...' : (i18n.locale() === 'zh' ? '\u52a0\u8f7d\u670d\u52a1...' : 'Loading services...')) : (ar ? '\u0627\u062E\u062A\u0631 \u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064A\u0629' : (i18n.locale() === 'zh' ? '\u8bf7\u9009\u62e9\u670d\u52a1' : 'Select a legal service')) }}</option>
                  @for (service of services; track service._id) { <option [value]="service._id">{{ service.title }}</option> }
                </select>
                @if (serviceLoadError) { <small class="field-hint">{{ serviceLoadMessage }}</small> }
                <button type="button" class="submit-button continue-button" [disabled]="loadingServices || !form.controls.service.value" (click)="continueToForm()">{{ ar ? '\u0627\u0644\u062A\u0627\u0644\u064A' : (i18n.locale() === 'zh' ? '\u7ee7\u7eed' : 'Continue') }} <span aria-hidden="true">&#8599;</span></button>
              </section>
            } @else {
            <div class="panel-heading">
              <h2 appReveal="up" id="booking-form-title">{{ ar ? 'احجز موعد استشارتك' : 'Book your consultation' }}</h2>
            </div>
            <div class="selected-service-summary"><span>{{ ar ? '\u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0645\u062E\u062A\u0627\u0631\u0629' : (i18n.locale() === 'zh' ? '\u5df2\u9009\u670d\u52a1' : 'Selected service') }}</span><strong>{{ selectedServiceTitle }}</strong><button type="button" (click)="serviceStepComplete = false">{{ ar ? '\u062A\u063A\u064A\u064A\u0631' : (i18n.locale() === 'zh' ? '\u66f4\u6539' : 'Change') }}</button></div>

            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <section class="appointment-picker" [attr.aria-label]="ar ? 'اختيار الموعد' : 'Choose an appointment'">
                <div class="picker-step"><div><strong>{{ ar ? 'اختر اليوم' : 'Choose a day' }}</strong><small>{{ ar ? 'حدد التاريخ المناسب لك' : 'Select a date that works for you' }}</small></div></div>
                <button type="button" class="picker-trigger" (click)="calendarOpen = true" [attr.aria-expanded]="calendarOpen">
                  <span class="picker-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg></span>
                  <span class="picker-value" [class.placeholder]="!form.controls.preferredDate.value">{{ form.controls.preferredDate.value ? formatDate(form.controls.preferredDate.value) : (ar ? 'اختر التاريخ' : 'Select a date') }}</span>
                  <span class="picker-chevron" aria-hidden="true">⌄</span>
                </button>

                @if (calendarOpen) {
                  <div class="dialog-backdrop" (click)="calendarOpen = false" (keydown.escape)="calendarOpen = false">
                    <section class="picker-dialog calendar-dialog" role="dialog" aria-modal="true" [attr.aria-label]="ar ? 'اختر التاريخ' : 'Choose a date'" (click)="$event.stopPropagation()">
                      <div class="dialog-heading"><div><small>{{ ar ? 'موعد الاستشارة' : 'CONSULTATION DATE' }}</small><h3>{{ ar ? 'اختر اليوم المناسب' : 'Choose your day' }}</h3></div><button type="button" class="dialog-close" (click)="calendarOpen = false" [attr.aria-label]="ar ? 'إغلاق' : 'Close'">×</button></div>
                      <div class="calendar-nav"><button type="button" (click)="changeMonth(-1)" [disabled]="isCurrentMonth" [attr.aria-label]="ar ? 'الشهر السابق' : 'Previous month'">‹</button><strong>{{ monthLabel }}</strong><button type="button" (click)="changeMonth(1)" [attr.aria-label]="ar ? 'الشهر التالي' : 'Next month'">›</button></div>
                      <div class="calendar-grid" role="grid">
                        @for (weekday of weekdayLabels; track weekday) { <span class="weekday" role="columnheader">{{ weekday }}</span> }
                        @for (day of calendarDays; track $index) {
                          @if (day) { <button type="button" class="calendar-day" [class.selected]="day.selected" [disabled]="day.disabled" (click)="selectDate(day.value)" [attr.aria-label]="day.label" [attr.aria-pressed]="day.selected">{{ day.number }}</button> }
                          @else { <span class="calendar-empty" aria-hidden="true"></span> }
                        }
                      </div>
                      <p class="dialog-hint">{{ ar ? 'الموعد النهائي يخضع لتأكيد المكتب.' : 'Your preferred date will be confirmed by our team.' }}</p>
                    </section>
                  </div>
                }

                <div class="picker-step time-step"><div><strong>{{ ar ? 'اختر الوقت' : 'Choose a time' }}</strong><small>{{ ar ? 'حدد الوقت المفضل لك' : 'Pick a preferred time' }}</small></div></div>
                <button type="button" class="picker-trigger" [class.picker-disabled]="!form.controls.preferredDate.value" [disabled]="!form.controls.preferredDate.value" (click)="timeOpen = true" [attr.aria-expanded]="timeOpen">
                  <span class="picker-icon clock-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></span>
                  <span class="picker-value" [class.placeholder]="!form.controls.preferredTime.value">{{ form.controls.preferredTime.value ? formatTime(form.controls.preferredTime.value) : (ar ? 'اختر الوقت' : 'Select a time') }}</span>
                  <span class="picker-chevron" aria-hidden="true">⌄</span>
                </button>

                @if (timeOpen) {
                  <div class="dialog-backdrop" (click)="timeOpen = false" (keydown.escape)="timeOpen = false">
                    <section class="picker-dialog time-dialog" role="dialog" aria-modal="true" [attr.aria-label]="ar ? 'اختر الوقت' : 'Choose a time'" (click)="$event.stopPropagation()">
                      <div class="dialog-heading"><div><small>{{ selectedDateLabel }}</small><h3>{{ ar ? 'اختر الوقت المناسب' : 'Choose a time' }}</h3></div><button type="button" class="dialog-close" (click)="timeOpen = false" [attr.aria-label]="ar ? 'إغلاق' : 'Close'">×</button></div>
                      <div class="time-options">@for (slot of timeSlots; track slot) { <button type="button" [class.selected]="form.controls.preferredTime.value === slot" (click)="selectTime(slot)">{{ formatTime(slot) }}</button> }</div>
                      <p class="dialog-hint">{{ ar ? 'سيتم تأكيد توفر الوقت من فريقنا.' : 'Our team will confirm your preferred time.' }}</p>
                    </section>
                  </div>
                }
              </section>

              <div class="details-divider"><strong>{{ ar ? 'بيانات التواصل والخدمة القانونية' : 'Your details and legal service' }}</strong></div>
                <label class="field">
                  <span>{{ ar ? 'الاسم الكامل' : 'Full name' }} <b>*</b></span>
                  <input formControlName="name" autocomplete="name" [attr.placeholder]="ar ? 'اكتب اسمك الكامل' : 'Enter your full name'" [attr.aria-invalid]="showError('name')" />
                  @if (showError('name')) { <small class="field-error">{{ ar ? 'يرجى إدخال الاسم.' : 'Please enter your name.' }}</small> }
                </label>
                <label class="field">
                  <span>{{ ar ? 'رقم الجوال' : 'Phone number' }} <b>*</b></span>
                  <input formControlName="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+966 5X XXX XXXX" [attr.aria-invalid]="showError('phone')" />
                  @if (showError('phone')) { <small class="field-error">{{ ar ? 'أدخل رقم جوال صحيحاً مع رمز الدولة.' : 'Enter a valid phone number with country code.' }}</small> }
                </label>
                <section class="dispute-fields" aria-labelledby="dispute-heading">
                  <div class="dispute-heading"><strong id="dispute-heading">{{ ar ? 'معلومات النزاع' : 'Dispute details' }}</strong><small>{{ ar ? 'اختياري' : 'Optional' }}</small></div>
                  <fieldset class="dispute-question">
                    <legend>{{ ar ? 'هل يوجد نزاع قائم؟' : 'Is there an active dispute?' }}</legend>
                    <label><input type="radio" formControlName="hasDispute" value="no" (change)="onDisputeChange()">{{ ar ? 'لا' : 'No' }}</label>
                    <label><input type="radio" formControlName="hasDispute" value="yes" (change)="onDisputeChange()">{{ ar ? 'نعم' : 'Yes' }}</label>
                  </fieldset>
                  @if (form.controls.hasDispute.value === 'yes') {
                    <label class="field">
                      <span>{{ ar ? 'ما نوع النزاع؟' : 'What type of dispute is it?' }} <b>*</b></span>
                      <select formControlName="disputeType" [attr.aria-invalid]="showError('disputeType')">
                        <option value="">{{ ar ? 'اختر نوع النزاع' : 'Choose a dispute type' }}</option>
                        <option value="commercial">{{ ar ? 'تجاري' : 'Commercial' }}</option>
                        <option value="labor">{{ ar ? 'عمالي' : 'Employment' }}</option>
                        <option value="real-estate">{{ ar ? 'عقاري' : 'Real estate' }}</option>
                        <option value="family">{{ ar ? 'أحوال شخصية' : 'Family' }}</option>
                        <option value="administrative">{{ ar ? 'إداري' : 'Administrative' }}</option>
                        <option value="other">{{ ar ? 'أخرى' : 'Other' }}</option>
                      </select>
                      @if (showError('disputeType')) { <small class="field-error">{{ ar ? 'اختر نوع النزاع.' : 'Please choose a dispute type.' }}</small> }
                    </label>
                    <div class="voice-field">
                      <div><strong>{{ ar ? 'صف النزاع بصوتك' : 'Describe the dispute by voice' }}</strong><small>{{ ar ? 'سجّل رسالة صوتية قصيرة ليتمكن فريقنا من فهم التفاصيل.' : 'Record a short voice note to help our team understand the details.' }}</small></div>
                      @if (supportsVoiceRecording) {
                        <button type="button" class="record-button" [class.is-recording]="isRecording" [disabled]="submitting" (click)="isRecording ? stopRecording() : startRecording()"><span class="record-dot" aria-hidden="true"></span>{{ isRecording ? (ar ? 'إيقاف التسجيل' : 'Stop recording') : (ar ? 'بدء التسجيل' : 'Start recording') }}</button>
                      } @else { <small class="field-hint">{{ ar ? 'التسجيل الصوتي غير متاح في هذا المتصفح.' : 'Voice recording is not available in this browser.' }}</small> }
                      @if (isRecording) { <p class="recording-status" role="status">{{ ar ? 'جارٍ التسجيل… اضغط إيقاف عند الانتهاء.' : 'Recording… Select stop when you are done.' }}</p> }
                      @if (voiceError) { <p class="field-error" role="alert">{{ voiceError }}</p> }
                      @if (recordingUrl) { <div class="recording-preview"><audio controls preload="metadata" [src]="recordingUrl"></audio><button type="button" class="remove-recording" [disabled]="submitting" (click)="clearRecording()">{{ ar ? 'حذف التسجيل' : 'Remove recording' }}</button></div> }
                    </div>
                  }
                </section>
                @if (form.touched && form.controls.preferredDate.invalid) { <p class="field-error" role="alert">{{ ar ? 'اختر تاريخاً للموعد.' : 'Select an appointment date.' }}</p> }
                @if (form.touched && form.controls.preferredTime.invalid) { <p class="field-error" role="alert">{{ ar ? 'اختر وقتاً للموعد.' : 'Select an appointment time.' }}</p> }
                @if (submitError) { <p class="submit-error" role="alert">{{ submitError }}</p> }
                <button class="submit-button" type="submit" [disabled]="submitting">
                  <span>{{ submitting ? (ar ? 'جارٍ إرسال الطلب…' : 'Sending your request…') : (ar ? 'احجز استشارتك الآن' : 'Book your consultation') }}</span><span aria-hidden="true">↗</span>
                </button>
                <p class="privacy-note">{{ ar ? 'ستُستخدم بياناتك للتواصل معك بشأن هذا الطلب فقط.' : 'Your details will only be used to follow up on this request.' }}</p>
            </form>
            }
          }
        </section>
      </section>
      @if (!embedded) { <app-site-footer /> }
    </div>
  `,
  styles: [`:host{display:block;--ink:#171717;--muted:#747474;--line:#e5e5e5;--gold:#a77d50;color:var(--ink)}
    .booking-page{min-height:100vh;background:#f5f5f4;font-family:var(--font)}.booking-page.embedded{min-height:0}.booking-page.form-only{min-height:0;background:transparent}
    .booking-shell{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(420px,.9fr);gap:clamp(42px,7vw,100px);align-items:center;max-width:1380px;min-height:calc(100vh - 88px);margin:auto;padding:clamp(48px,7vw,96px) clamp(24px,7vw,100px);overflow:hidden}
    .booking-page.embedded .booking-shell{min-height:0;padding-block:clamp(44px,6vw,76px)}.booking-shell.form-only-shell{display:block;min-height:0;max-width:none;padding:0;overflow:visible}.booking-page.embedded.form-only .booking-shell.form-only-shell{padding:0}.form-only .booking-panel{padding:0;border:0;border-radius:0;background:transparent;box-shadow:none}.form-only .booking-success{min-height:280px}
    .booking-intro{position:relative;isolation:isolate;max-width:650px}.eyebrow{margin:0 0 20px;color:var(--gold);font-size:13px;font-weight:700;letter-spacing:.14em}.booking-intro h1{max-width:650px;margin:0;font-size:clamp(48px,5.5vw,74px);line-height:1.24;letter-spacing:-.035em}.is-ar .booking-intro h1{font-size:clamp(44px,5vw,66px);line-height:1.45;letter-spacing:0}.booking-lead{max-width:560px;margin:20px 0 36px;color:var(--muted);font-size:18px;line-height:1.9}.is-ar .booking-lead{font-size:20px;line-height:1.95}
    .booking-points{display:grid;border-top:1px solid var(--line)}.booking-points>div{display:flex;align-items:center;gap:18px;min-height:62px;border-bottom:1px solid var(--line)}.booking-points span{color:var(--gold);font-size:12px;letter-spacing:.08em}.booking-points p{margin:0;color:#494949;font-size:15px;line-height:1.7}.booking-contact{display:flex;flex-wrap:wrap;align-items:center;gap:8px 18px;margin-top:26px;color:var(--muted);font-size:14px}.booking-contact a{display:inline-flex;gap:10px;color:#80683f;font-weight:700}.booking-contact a:hover{text-decoration:underline}.booking-watermark{position:absolute;z-index:-1;inset-inline-end:-35px;bottom:-30px;width:clamp(190px,22vw,300px);opacity:.035;pointer-events:none}
    .booking-panel{padding:clamp(26px,3.5vw,42px);background:#fff;border:1px solid #e6e6e4;border-radius:14px;box-shadow:0 25px 70px #0000000b}.panel-heading{margin-bottom:28px}.service-step{display:grid;gap:14px}.service-step h2{margin:0;font-size:clamp(29px,3vw,38px);line-height:1.4}.service-step>p{margin:0 0 6px;color:var(--muted);font-size:15px;line-height:1.8}.service-step-field{margin-top:7px;font-size:13px;font-weight:700;color:#393630}.service-step-select{width:100%;min-height:54px;padding:0 14px;border:1px solid #d8d5ce;border-radius:8px;background:#fff;color:#292722;font:inherit;font-size:15px}.service-step-select:focus-visible{outline:3px solid #a77d5033;border-color:#a77d50}.service-step-select:disabled{background:#f7f6f3;color:#777}.continue-button{margin-top:9px}.selected-service-summary{display:flex;align-items:center;flex-wrap:wrap;gap:5px 12px;margin:-12px 0 23px;padding:12px 14px;border:1px solid #e8e1d4;border-radius:8px;background:#faf8f3}.selected-service-summary>span{color:#777168;font-size:12px}.selected-service-summary strong{flex:1;font-size:14px}.selected-service-summary button{padding:4px 0;border:0;background:transparent;color:#80683f;font:inherit;font-size:12px;font-weight:700;text-decoration:underline;cursor:pointer}.step-label{display:inline-flex;align-items:center;gap:10px;color:#8a7047;font-size:12px;font-weight:700;letter-spacing:.12em}.step-label i{width:28px;height:1px;background:#c8b48e}.panel-heading h2,.booking-success h2{margin:14px 0 7px;font-size:clamp(29px,3vw,38px);line-height:1.4}.panel-heading>p,.booking-success>p:not(.eyebrow){margin:0;color:var(--muted);font-size:16px;line-height:1.8}.is-ar .panel-heading h2,.is-ar .booking-success h2{line-height:1.55}
    form{display:grid;gap:17px}.appointment-picker{display:grid;gap:12px}.picker-step{display:flex;align-items:center;gap:13px;margin-top:3px}.picker-step>span,.details-divider>span{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#f3f0e9;color:#8a7047;font-size:12px;font-weight:700}.picker-step>div{display:grid;gap:1px}.picker-step strong{font-size:15px}.picker-step small{color:#898989;font-size:12px}.time-step{margin-top:9px}.picker-trigger{display:flex;align-items:center;gap:13px;width:100%;min-height:55px;padding:0 13px;border:1px solid #dedede;border-radius:7px;background:#fff;color:#222;text-align:start;cursor:pointer;transition:border-color .18s ease,box-shadow .18s ease}.picker-trigger:hover:not(:disabled){border-color:#b79d70;box-shadow:0 0 0 3px #a77d5014}.picker-icon{display:grid;place-items:center;width:36px;height:36px;border-radius:5px;background:#f3f0e9;color:#8a7047}.picker-icon svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.picker-value{flex:1;font-size:15px;font-weight:600}.picker-value.placeholder{color:#999;font-weight:400}.picker-chevron{color:#8c8c8c;font-size:20px}.picker-disabled{opacity:.55;cursor:not-allowed}.details-divider{display:flex;align-items:center;gap:11px;margin:7px 0 0;padding-top:17px;border-top:1px solid #ececec}.details-divider strong{font-size:14px}
    .field{display:grid;gap:7px;min-width:0}.field>span{display:flex;align-items:center;gap:7px;color:#333;font-size:14px;font-weight:700}.field>span b{color:#9c574d}.field>span small{margin-inline-start:auto;color:#999;font-size:11px;font-weight:400}input,select{width:100%;height:51px;padding:0 13px;border:1px solid #dedede;border-radius:7px;background:#fcfcfc;color:#252525;font:inherit;font-size:15px;transition:border-color .2s ease,box-shadow .2s ease,background .2s ease}input::placeholder{color:#aaa}input:focus,select:focus{outline:0;border-color:var(--gold);background:#fff;box-shadow:0 0 0 4px #a77d501c}input[aria-invalid=true]{border-color:#a04436}.field-hint{color:#8b857a;font-size:12px}.field-error,.submit-error{color:#a04436;font-size:13px}.submit-error{margin:0;padding:11px 13px;background:#faf2f0;border-inline-start:2px solid #a04436;line-height:1.6}.submit-button{display:flex;justify-content:space-between;align-items:center;gap:20px;width:100%;min-height:55px;margin-top:3px;padding:0 17px;border:1px solid #171717;border-radius:7px;background:#171717;color:#fff;font:inherit;font-size:15px;font-weight:700;cursor:pointer;transition:background .2s ease,border-color .2s ease,transform .2s ease}.submit-button:hover:not(:disabled){transform:translateY(-2px);background:#343434;border-color:#343434}.submit-button:disabled{opacity:.48;cursor:not-allowed}.submit-button>span:last-child{color:#d6bf96;font-size:19px}.privacy-note{margin:0;color:#898989;font-size:12px;line-height:1.65;text-align:center}
    .dialog-backdrop{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;padding:18px;background:#11111175;backdrop-filter:blur(4px);animation:fade-in .18s ease}.picker-dialog{width:min(430px,100%);padding:25px;background:#fff;border:1px solid #e7e4dd;border-radius:14px;box-shadow:0 28px 90px #0003;animation:dialog-in .2s ease}.dialog-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}.dialog-heading small{color:#947749;font-size:10px;font-weight:700;letter-spacing:.13em}.dialog-heading h3{margin:5px 0 0;font-size:22px}.dialog-close{display:grid;place-items:center;width:34px;height:34px;border:1px solid #e8e8e8;border-radius:50%;background:#fff;color:#555;font-size:23px;line-height:1}.dialog-close:hover{background:#f2f2f2}.calendar-nav{display:grid;grid-template-columns:38px 1fr 38px;align-items:center;margin:23px 0 13px}.calendar-nav strong{text-align:center;font-size:15px}.calendar-nav button{width:36px;height:36px;border:1px solid #e7e7e7;border-radius:6px;background:#fff;color:#252525;font-size:22px}.calendar-nav button:hover:not(:disabled){border-color:var(--gold);color:#8a7047}.calendar-nav button:disabled{opacity:.35;cursor:not-allowed}.calendar-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;text-align:center}.weekday{display:grid;place-items:center;height:34px;color:#888;font-size:11px;font-weight:700}.calendar-day,.calendar-empty{display:grid;place-items:center;aspect-ratio:1;border:0;border-radius:8px;background:transparent;color:#292929;font:inherit;font-size:14px}.calendar-day:not(:disabled):hover{background:#f2eee6;color:#715a35}.calendar-day.selected{background:#1d1d1d;color:#fff;font-weight:700}.calendar-day:disabled{color:#c7c7c7;cursor:not-allowed}.dialog-hint{margin:18px 0 0;padding-top:14px;border-top:1px solid #ededed;color:#838383;font-size:12px;line-height:1.7}.time-dialog{max-width:390px}.time-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:22px}.time-options button{min-height:43px;border:1px solid #e4e4e4;border-radius:7px;background:#fff;color:#333;font:inherit;font-size:14px}.time-options button:hover{border-color:var(--gold);background:#faf8f3}.time-options button.selected{border-color:#171717;background:#171717;color:#fff}
    .booking-success{display:flex;flex-direction:column;align-items:flex-start;min-height:400px;justify-content:center}.success-icon{display:grid;place-items:center;width:54px;height:54px;margin-bottom:23px;border-radius:50%;background:#f2efe8;color:#8a7047;font-size:25px}.booking-success .eyebrow{margin-bottom:3px}.booking-success>p:not(.eyebrow){max-width:440px}.booking-success>small{margin-top:20px;color:#827b6e;font-size:12px;overflow-wrap:anywhere}.booking-success .submit-button{margin-top:28px}
    @keyframes fade-in{from{opacity:0}to{opacity:1}}@keyframes dialog-in{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:translateY(0) scale(1)}}
    @media(max-width:960px){.booking-shell{grid-template-columns:minmax(0,1fr) minmax(370px,.95fr);gap:34px;padding-inline:30px}.booking-intro h1{font-size:clamp(43px,5.5vw,60px)}}
    @media(max-width:740px){.booking-shell{grid-template-columns:1fr;gap:34px;min-height:0;padding:46px 20px 64px}.booking-page.embedded .booking-shell{padding:42px 20px}.booking-shell.form-only-shell{padding:0}.booking-intro{max-width:none}.booking-intro h1{font-size:48px}.booking-page.is-ar .booking-intro h1{font-size:43px}.booking-lead{margin:15px 0 23px;font-size:16px}.booking-points>div{min-height:54px}.booking-watermark{width:145px;inset-inline-end:-25px;bottom:0}.booking-panel{padding:25px 20px;box-shadow:0 15px 45px #0000000a}.form-only .booking-panel{padding:0;box-shadow:none}.panel-heading h2{font-size:30px}.picker-dialog{padding:21px}.booking-success{min-height:320px}}
    @media(max-width:380px){.booking-shell{padding-inline:15px}.booking-panel{padding:22px 16px}.booking-intro h1{font-size:41px}.time-options{grid-template-columns:repeat(2,minmax(0,1fr))}.picker-dialog{padding:17px}}
    @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
  `,
  `.dispute-fields{display:grid;gap:14px;padding:17px;border:1px solid #e8e4dc;border-radius:10px;background:#faf9f6}.dispute-heading{display:flex;align-items:center;justify-content:space-between;gap:12px}.dispute-heading strong,.voice-field>div>strong{font-size:14px;color:#25231f}.dispute-heading small{color:#8a8377;font-size:12px}.dispute-question{display:flex;align-items:center;flex-wrap:wrap;gap:10px 20px;margin:0;padding:0;border:0}.dispute-question legend{width:100%;margin-bottom:7px;color:#48443d;font-size:13px;font-weight:650}.dispute-question label{display:inline-flex;align-items:center;gap:8px;color:#34322e;font-size:14px;cursor:pointer}.dispute-question input{width:16px;height:16px;min-height:0;margin:0;accent-color:#8d7046}.voice-field{display:grid;gap:12px;padding-top:13px;border-top:1px solid #e8e4dc}.voice-field>div:first-child{display:grid;gap:4px}.voice-field>div>small{color:#777168;font-size:12px;line-height:1.6}.record-button{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:43px;width:max-content;padding:0 15px;border:1px solid #a04436;border-radius:7px;background:#fff;color:#7d3128;font:inherit;font-size:14px;font-weight:650;cursor:pointer}.record-button.is-recording{background:#a04436;color:#fff}.record-dot{width:10px;height:10px;border-radius:50%;background:#a04436}.record-button.is-recording .record-dot{background:#fff;animation:record-pulse 1s infinite alternate}.recording-status{margin:0;color:#9a3b31;font-size:13px}.recording-preview{display:grid;gap:9px}.recording-preview audio{width:100%;height:42px}.remove-recording{justify-self:start;padding:5px 0;border:0;background:none;color:#8a3d33;font:inherit;font-size:12px;text-decoration:underline;cursor:pointer}@keyframes record-pulse{to{opacity:.35;transform:scale(.75)}}@media(max-width:450px){.dispute-fields{padding:14px}.record-button{width:100%}}@media(prefers-reduced-motion:reduce){.record-dot{animation:none!important}}
  `,
    `.booking-page:not(.embedded):not(.form-only){background:#f1eee8}
    .booking-page:not(.embedded):not(.form-only) .booking-shell{position:relative;isolation:isolate;background:#f1eee8;border-bottom:1px solid #ddd5c7}
    .booking-page:not(.embedded):not(.form-only) .booking-intro{max-width:720px;padding:clamp(32px,4vw,54px);border:1px solid #39362f;border-radius:16px;background:#1d1c19;box-shadow:0 22px 58px #17161420;color:#fff}
    .booking-page:not(.embedded):not(.form-only) .booking-intro>.eyebrow{color:#d8bc86}
    .booking-page:not(.embedded):not(.form-only) .booking-intro h1{color:#fbf8f1}
    .booking-page:not(.embedded):not(.form-only) .booking-lead{color:#d0ccc4}
    .booking-page:not(.embedded):not(.form-only) .booking-points{border-top-color:#ffffff26}
    .booking-page:not(.embedded):not(.form-only) .booking-points>div{border-bottom-color:#ffffff26}
    .booking-page:not(.embedded):not(.form-only) .booking-points p{color:#e4e0d8}
    .booking-page:not(.embedded):not(.form-only) .booking-contact{color:#cbc6bc}
    .booking-page:not(.embedded):not(.form-only) .booking-contact a{color:#e2c68d}
    .booking-page:not(.embedded):not(.form-only) .booking-watermark{filter:brightness(0) invert(1);opacity:.055}
    .booking-page:not(.embedded):not(.form-only) .booking-panel{border:1px solid #e1d9cb;border-radius:16px;background:#fffdf8;box-shadow:0 18px 48px #231d1010}
    .booking-page:not(.embedded):not(.form-only) .service-step-select,.booking-page:not(.embedded):not(.form-only) input,.booking-page:not(.embedded):not(.form-only) select{border-color:#d9d2c6;background:#fff;color:#25231f}
    .booking-page:not(.embedded):not(.form-only) .selected-service-summary{border-color:#e5ddcf;background:#f7f3eb}
    .booking-page:not(.embedded):not(.form-only) .details-divider{border-top-color:#e5ded2}
    @media(max-width:900px){.booking-page:not(.embedded):not(.form-only) .booking-shell{grid-template-columns:1fr;gap:28px;max-width:820px;min-height:0;padding:46px 28px 58px}.booking-page:not(.embedded):not(.form-only) .booking-intro{max-width:none}}
    @media(max-width:740px){.booking-page:not(.embedded):not(.form-only) .booking-shell{gap:20px;padding:30px 18px 42px}.booking-page:not(.embedded):not(.form-only) .booking-intro{padding:27px 22px;border-radius:12px}.booking-page:not(.embedded):not(.form-only) .booking-panel{padding:24px 19px;border-radius:12px}}
    @media(max-width:380px){.booking-page:not(.embedded):not(.form-only) .booking-shell{padding-inline:14px}.booking-page:not(.embedded):not(.form-only) .booking-intro{padding:23px 18px}.booking-page:not(.embedded):not(.form-only) .booking-panel{padding:21px 15px}}
    /* ---------- identity layer ---------- */
    :host{--ink:#2D2922;--muted:#6E6A60;--line:#DED4C0;--gold:#A77D50;color:var(--body)}
    .booking-page,.booking-page.embedded,.booking-page:not(.embedded):not(.form-only){background:var(--sand);color:var(--body)}
    .booking-page:not(.embedded):not(.form-only) .booking-shell{background:var(--sand)}
    .booking-page:not(.embedded):not(.form-only) .booking-shell{background:var(--sand);border-bottom:1px solid var(--rule);max-width:var(--container);padding-inline:var(--gutter)}
    .booking-page.embedded .booking-shell{max-width:var(--container);padding:88px var(--gutter);gap:56px;align-items:start}
    .booking-intro h1{font-size:clamp(34px,3.9vw,50px);line-height:1.4;color:var(--ink);margin:14px 0 0}
    .booking-intro .eyebrow{color:var(--muted);font-size:14px;letter-spacing:.04em}
    .booking-lead{margin:16px 0 0;color:var(--muted);font-size:17px;line-height:1.9;max-width:44ch}
    .booking-points{border-top:1px solid var(--rule);margin-top:32px}
    .booking-points>div{border-bottom:1px solid var(--rule);padding:16px 0;background:none}
    .booking-points p{margin:0;color:var(--body);font-size:16px;line-height:1.8}
    .booking-contact{margin-top:24px}
    .booking-contact span{color:var(--muted);font-size:15px}
    .booking-contact a{color:var(--ink);border-bottom:1px solid var(--gold);text-decoration:none}
    .booking-panel,.booking-page:not(.embedded):not(.form-only) .booking-panel{background:transparent;border:1px solid var(--rule);border-radius:0;box-shadow:none;padding:clamp(24px,3vw,40px)}
    /* the page is on the identity system too: square corners, one weight */
    .booking-page:not(.embedded):not(.form-only) .booking-intro,.booking-page:not(.embedded):not(.form-only) .booking-panel{border-radius:0;box-shadow:none}
    .booking-page .booking-intro,.booking-page .booking-panel,.booking-page .picker-dialog,.booking-page .submit-button,.booking-page .picker-trigger,.booking-page .time-options button,.booking-page .dialog-close,.booking-page .calendar-day,.booking-page .picker-icon,.booking-page .success-icon,.booking-page .picker-step>span,.booking-page .details-divider>span{border-radius:0}
    .booking-page input,.booking-page select,.booking-page textarea{border-radius:0}
    .booking-page .eyebrow,.booking-page .step-label,.booking-page .field>span,.booking-page .picker-step strong,.booking-page .dispute-question legend,.booking-page .booking-panel h2,.booking-page .booking-success h2{font-weight:400}
    .booking-panel input,.booking-panel select,.booking-panel textarea{border-radius:0;border-color:var(--rule-strong);background:#fff;min-height:48px}
    /* fields sit on the page, not on white boxes: sand fill, one hairline under
       the text, no box. Matches the dashboard inputs. */
    .booking-page:not(.embedded):not(.form-only) .booking-panel input:not([type=radio]):not([type=checkbox]):not([type=file]),
    .booking-page:not(.embedded):not(.form-only) .booking-panel select,
    .booking-page:not(.embedded):not(.form-only) .booking-panel textarea,
    .booking-page.embedded .booking-panel input:not([type=radio]):not([type=checkbox]):not([type=file]),
    .booking-page.embedded .booking-panel select,
    .booking-page.embedded .booking-panel textarea,
    .booking-panel input:not([type=radio]):not([type=checkbox]):not([type=file]),
    .booking-panel select,.booking-panel textarea{border:0;border-bottom:1px solid var(--rule-strong);border-radius:0;background:transparent;box-shadow:none;min-height:46px;padding:8px 0 10px;color:var(--ink)}
    .booking-page:not(.embedded):not(.form-only) .booking-panel input:not([type=radio]):not([type=checkbox]):not([type=file]):focus,
    .booking-page:not(.embedded):not(.form-only) .booking-panel select:focus,
    .booking-page:not(.embedded):not(.form-only) .booking-panel textarea:focus,
    .booking-page.embedded .booking-panel input:not([type=radio]):not([type=checkbox]):not([type=file]):focus,
    .booking-page.embedded .booking-panel select:focus,
    .booking-page.embedded .booking-panel textarea:focus,
    .booking-panel input:not([type=radio]):not([type=checkbox]):not([type=file]):focus,
    .booking-panel select:focus,.booking-panel textarea:focus{outline:0;border-bottom-color:var(--gold);box-shadow:none;background:transparent}
    .booking-panel input::placeholder,.booking-panel textarea::placeholder{color:#8E8779}
    .booking-page:not(.embedded):not(.form-only) .booking-panel input[aria-invalid=true]:not([type=radio]):not([type=checkbox]),
    .booking-panel input[aria-invalid=true]:not([type=radio]):not([type=checkbox]){border-bottom-color:#A04436}
    /* select: native arrow replaced with the same hairline chevron the site uses */
    .booking-page:not(.embedded):not(.form-only) .booking-panel select,
    .booking-page.embedded .booking-panel select,
    .booking-panel select{-webkit-appearance:none;appearance:none;padding-inline-end:26px;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5 11 1.5' stroke='%236E6A60' stroke-width='1.1'/%3E%3C/svg%3E");background-repeat:no-repeat;background-size:12px 8px;background-position:right 2px center}
    .booking-page[dir=rtl] .booking-panel select,.booking-page.is-ar .booking-panel select,
    .booking-page[dir=rtl]:not(.embedded):not(.form-only) .booking-panel select,
    .booking-page.is-ar:not(.embedded):not(.form-only) .booking-panel select,
    .booking-page[dir=rtl].embedded .booking-panel select,
    .booking-page.is-ar.embedded .booking-panel select{background-position:left 2px center}
    .booking-panel select:disabled{background-color:transparent;color:#8E8779}
    .booking-panel select option{background:var(--sand);color:var(--ink)}
    .booking-panel input:focus,.booking-panel select:focus,.booking-panel textarea:focus{border-color:var(--gold);box-shadow:none}
    .booking-panel .primary-button,.booking-panel button[type=submit]{border-radius:0;background:var(--charcoal);border-color:var(--charcoal);color:var(--on-dark)}
    .panel-heading h2,.panel-heading h3{color:var(--ink)}
    /* the legacy admin stylesheet lays .panel-heading out as a flex row with
       padding and a rule; the public booking panel's heading stacks */
    .booking-panel .panel-heading{display:block;padding:0;border-bottom:0;margin-bottom:28px}
    .booking-panel .panel-heading h2{margin:14px 0 7px;font-size:clamp(29px,3vw,38px);line-height:1.45}
    .booking-panel .panel-heading p{margin:0;font-size:16px;line-height:1.85;color:var(--muted)}
    .booking-panel .panel-heading>a{font-size:14px}
    .calendar-day,.time-option,.picker-dialog{border-radius:0}
    @media(max-width:740px){.booking-page.embedded .booking-shell{padding:56px 20px}}
    /* on a phone the form comes first: nobody should scroll past a full-height
       charcoal panel to reach the service picker */
    @media(max-width:900px){
      .booking-page:not(.embedded):not(.form-only) .booking-panel{order:1}
      .booking-page:not(.embedded):not(.form-only) .booking-intro{order:2}
    }
`
  ],
})
export class ConsultationBookingPageComponent implements OnDestroy {
  @Input() embedded = false;
  @Input() formOnly = false;
  readonly i18n = inject(LanguageService);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(ApiService);
  private readonly consultations = inject(ConsultationService);
  readonly today = this.localDate(new Date());
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(100)]],
    phone: ['', [Validators.required, Validators.maxLength(30), Validators.pattern(/^[0-9+\-\s()]{6,30}$/)]],
    service: ['', Validators.required],
    hasDispute: ['no', Validators.required],
    disputeType: [''],
    preferredDate: ['', Validators.required],
    preferredTime: ['', Validators.required],
  });
  calendarOpen = false;
  timeOpen = false;
  serviceStepComplete = false;
  private displayedMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  services: PublicServiceOption[] = [];
  loadingServices = true;
  serviceLoadError = false;
  serviceLoadMessage = '';
  submitting = false;
  submitted = false;
  audioUploadFailed = false;
  submitError = '';
  voiceError = '';
  isRecording = false;
  recordingUrl = '';
  private disputeAudio: File | null = null;
  private recordingDurationSeconds: number | null = null;
  private mediaRecorder?: MediaRecorder;
  private mediaStream?: MediaStream;
  private recordedChunks: BlobPart[] = [];
  private recordingStartedAt = 0;
  confirmationNumber = '';
  readonly timeSlots = Array.from({ length: 16 }, (_, index) => {
    const minutes = 9 * 60 + index * 30;
    return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
  });

  constructor() {
    const requestedService = this.route.snapshot.queryParamMap.get('service');
    this.api.get<{ items?: ServiceApiOption[] } | ServiceApiOption[]>('/services').subscribe({
      next: (response) => {
        // Public API versions may return localized strings or bilingual
        // title objects. Normalize both shapes before rendering native options.
        const items = Array.isArray(response.data) ? response.data : response.data?.items ?? [];
        this.services = items.flatMap((item) => {
          const id = item._id ?? item.id;
          const title = typeof item.title === 'string'
            ? item.title
            : item.title?.[this.i18n.locale()] ?? item.title?.en ?? item.title?.ar ?? '';
          const label = title.trim() || this.catalogTitle(item.slug);
          const slug = typeof item.slug === 'string' ? item.slug : item.slug?.en ?? item.slug?.ar ?? item.slug?.zh ?? '';
          return id && label ? [{ _id: id, title: label, slug }] : [];
        });
        if (!this.services.length) this.services = this.catalogFallbackServices();
        this.preselectRequestedService(requestedService);
        this.loadingServices = false;
        this.serviceLoadError = false;
        if (this.serviceLoadError) this.serviceLoadMessage = this.ar
          ? 'لا توجد خدمات متاحة للاختيار حالياً.'
          : 'No legal services are available to select right now.';
      },
      error: () => {
        this.services = this.catalogFallbackServices();
        this.preselectRequestedService(requestedService);
        this.loadingServices = false;
        this.serviceLoadError = false;
      },
    });
  }

  private preselectRequestedService(slug: string | null): void {
    if (!slug) return;
    const selected = this.services.find((service) => service.slug === slug || service._id === slug);
    if (selected) this.form.controls.service.setValue(selected._id);
  }

  private catalogFallbackServices(): PublicServiceOption[] {
    return SERVICE_OFFERINGS.map((offering) => ({
      _id: offering.id,
      title: this.ar ? offering.ar : offering.en,
      slug: offering.id,
    }));
  }

  private catalogTitle(slug: ServiceApiOption['slug']): string {
    const localizedSlug = typeof slug === 'string' ? slug : slug?.en ?? slug?.ar ?? '';
    const offering = SERVICE_OFFERINGS.find((item) => item.id === localizedSlug);
    return offering ? (this.ar ? offering.ar : offering.en) : '';
  }

  get ar(): boolean { return this.i18n.locale() === 'ar'; }
  get selectedServiceTitle(): string { return this.services.find((service) => service._id === this.form.controls.service.value)?.title ?? ''; }
  selectService(id: string): void { this.form.controls.service.setValue(id); }
  continueToForm(): void { if (this.form.controls.service.value) this.serviceStepComplete = true; }
  get monthLabel(): string { return new Intl.DateTimeFormat(this.i18n.locale() === 'ar' ? 'ar' : this.i18n.locale() === 'zh' ? 'zh-CN' : 'en', { month: 'long', year: 'numeric' }).format(this.displayedMonth); }
  get weekdayLabels(): string[] {
    const base = new Date(2026, 7, 2);
    return Array.from({ length: 7 }, (_, index) => new Intl.DateTimeFormat(this.i18n.locale() === 'ar' ? 'ar' : this.i18n.locale() === 'zh' ? 'zh-CN' : 'en', { weekday: 'short' }).format(new Date(base.getFullYear(), base.getMonth(), base.getDate() + index)));
  }
  get calendarDays(): Array<CalendarDay | null> {
    const year = this.displayedMonth.getFullYear();
    const month = this.displayedMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const count = new Date(year, month + 1, 0).getDate();
    const chosen = this.form.controls.preferredDate.value;
    const days: Array<CalendarDay | null> = Array.from({ length: firstWeekday }, () => null);
    for (let number = 1; number <= count; number++) {
      const value = this.localDate(new Date(year, month, number));
      const date = new Date(year, month, number);
      days.push({ value, number, label: new Intl.DateTimeFormat(this.i18n.locale() === 'ar' ? 'ar' : this.i18n.locale() === 'zh' ? 'zh-CN' : 'en', { dateStyle: 'full' }).format(date), disabled: value < this.today, selected: value === chosen });
    }
    return days;
  }
  get isCurrentMonth(): boolean {
    const now = new Date();
    return this.displayedMonth.getFullYear() === now.getFullYear() && this.displayedMonth.getMonth() === now.getMonth();
  }
  get selectedDateLabel(): string {
    const value = this.form.controls.preferredDate.value;
    return value ? this.formatDate(value) : '';
  }
  get supportsVoiceRecording(): boolean {
    return typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';
  }
  showError(field: 'name' | 'phone' | 'disputeType'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || control.dirty);
  }
  onDisputeChange(): void {
    if (this.form.controls.hasDispute.value === 'yes') {
      this.form.controls.disputeType.setValidators([Validators.required]);
      this.form.controls.disputeType.updateValueAndValidity();
    } else {
      this.form.controls.disputeType.clearValidators();
      this.form.controls.disputeType.reset('');
      this.form.controls.disputeType.markAsUntouched();
      this.form.controls.disputeType.updateValueAndValidity();
      this.clearRecording();
    }
  }
  async startRecording(): Promise<void> {
    if (!this.supportsVoiceRecording || this.isRecording) return;
    this.voiceError = '';
    try {
      const supportedMime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus']
        .find((type) => MediaRecorder.isTypeSupported(type));
      this.mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.recordedChunks = [];
      this.mediaRecorder = new MediaRecorder(this.mediaStream, supportedMime ? { mimeType: supportedMime } : undefined);
      this.mediaRecorder.ondataavailable = (event) => {
        if (event.data.size) this.recordedChunks.push(event.data);
      };
      this.mediaRecorder.onstop = () => {
        this.finishRecording();
        this.stopMediaTracks();
      };
      this.recordingStartedAt = Date.now();
      this.mediaRecorder.start();
      this.isRecording = true;
    } catch {
      this.stopMediaTracks();
      this.voiceError = this.ar
        ? 'تعذر بدء التسجيل. اسمح للمتصفح باستخدام الميكروفون ثم حاول مرة أخرى.'
        : 'Recording could not start. Allow microphone access and try again.';
    }
  }
  stopRecording(): void {
    if (this.mediaRecorder?.state === 'recording') this.mediaRecorder.stop();
    this.isRecording = false;
  }
  clearRecording(): void {
    if (this.mediaRecorder) {
      this.mediaRecorder.onstop = null;
      this.mediaRecorder.ondataavailable = null;
      if (this.mediaRecorder.state === 'recording') this.mediaRecorder.stop();
      this.mediaRecorder = undefined;
    }
    this.isRecording = false;
    this.stopMediaTracks();
    if (this.recordingUrl) URL.revokeObjectURL(this.recordingUrl);
    this.recordingUrl = '';
    this.disputeAudio = null;
    this.recordingDurationSeconds = null;
    this.recordedChunks = [];
    this.voiceError = '';
  }
  private finishRecording(): void {
    const mimeType = this.mediaRecorder?.mimeType || 'audio/webm';
    const blob = new Blob(this.recordedChunks, { type: mimeType });
    if (!blob.size) {
      this.voiceError = this.ar ? 'لم يتم التقاط صوت. حاول التسجيل مرة أخرى.' : 'No audio was captured. Please record again.';
      return;
    }
    if (blob.size > 10 * 1024 * 1024) {
      this.voiceError = this.ar ? 'التسجيل أكبر من الحد المسموح (10 ميجابايت). أعد التسجيل لمدة أقصر.' : 'The recording exceeds 10MB. Please make a shorter recording.';
      return;
    }
    const extension = mimeType.includes('mp4') ? 'mp4' : mimeType.includes('ogg') ? 'ogg' : 'webm';
    this.disputeAudio = new File([blob], `dispute-recording-${Date.now()}.${extension}`, { type: mimeType.split(';')[0] });
    this.recordingDurationSeconds = Math.max(1, Math.round((Date.now() - this.recordingStartedAt) / 1000));
    if (this.recordingUrl) URL.revokeObjectURL(this.recordingUrl);
    this.recordingUrl = URL.createObjectURL(blob);
    this.recordedChunks = [];
  }
  private stopMediaTracks(): void {
    this.mediaStream?.getTracks().forEach((track) => track.stop());
    this.mediaStream = undefined;
  }
  ngOnDestroy(): void {
    this.clearRecording();
  }
  changeMonth(amount: number): void {
    this.displayedMonth = new Date(this.displayedMonth.getFullYear(), this.displayedMonth.getMonth() + amount, 1);
  }
  selectDate(value: string): void {
    this.form.controls.preferredDate.setValue(value);
    this.form.controls.preferredTime.reset('');
    this.calendarOpen = false;
    this.timeOpen = true;
  }
  selectTime(value: string): void {
    this.form.controls.preferredTime.setValue(value);
    this.timeOpen = false;
  }
  formatDate(value: string): string {
    const [year, month, day] = value.split('-').map(Number);
    return new Intl.DateTimeFormat(this.i18n.locale() === 'ar' ? 'ar' : this.i18n.locale() === 'zh' ? 'zh-CN' : 'en', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(year, month - 1, day));
  }
  formatTime(value: string): string {
    const [hour, minute] = value.split(':').map(Number);
    return new Intl.DateTimeFormat(this.i18n.locale() === 'ar' ? 'ar' : this.i18n.locale() === 'zh' ? 'zh-CN' : 'en', { hour: 'numeric', minute: '2-digit' }).format(new Date(2026, 0, 1, hour, minute));
  }
  submit(): void {
    this.submitError = '';
    if (this.isRecording) {
      this.submitError = this.ar ? 'أوقف التسجيل الصوتي قبل إرسال الطلب.' : 'Stop the voice recording before submitting.';
      return;
    }
    if (this.form.invalid || this.submitting) {
      this.form.markAllAsTouched();
      this.submitError = this.ar
        ? 'راجع الحقول المطلوبة بالأعلى، واختر تاريخ ووقت الموعد قبل الإرسال.'
        : 'Please complete the required fields above, including an appointment date and time.';
      if (typeof document !== 'undefined') {
        setTimeout(() => {
          document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus({ preventScroll: true });
        });
      }
      return;
    }
    this.submitting = true;
    const value = this.form.getRawValue();
    this.consultations.create({
      name: value.name.trim(),
      phone: value.phone.trim(),
      service: value.service || null,
      preferredDate: value.preferredDate,
      preferredTime: value.preferredTime,
      hasDispute: value.hasDispute as 'yes' | 'no',
      disputeType: value.hasDispute === 'yes' ? value.disputeType : '',
      disputeAudio: value.hasDispute === 'yes' ? this.disputeAudio : null,
      audioDurationSeconds: value.hasDispute === 'yes' ? this.recordingDurationSeconds : null,
    }).pipe(finalize(() => this.submitting = false)).subscribe({
      next: (response) => {
        this.confirmationNumber = (response.data.consultation as CreatedConsultation | undefined)?._id ?? '';
        this.audioUploadFailed = !!this.disputeAudio && response.data.audioSaved === false;
        this.submitted = true;
        this.form.reset();
        this.clearRecording();
      },
      error: (error: { error?: { message?: string } }) => {
        this.submitError = error.error?.message || (this.ar
          ? 'تعذر إرسال الطلب الآن. تحقق من اتصالك وحاول مرة أخرى.'
          : 'We could not send your request. Please check your connection and try again.');
      },
    });
  }
  startAnother(): void {
    this.submitted = false;
    this.serviceStepComplete = false;
    this.audioUploadFailed = false;
    this.confirmationNumber = '';
    this.form.reset({ name: '', phone: '', service: '', hasDispute: 'no', disputeType: '', preferredDate: '', preferredTime: '' });
    this.clearRecording();
    this.displayedMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  }
  private localDate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
}
