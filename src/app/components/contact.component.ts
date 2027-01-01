import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

const CONTACT_ENDPOINT = 'https://mohanad-production-039b.up.railway.app/api/send';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, TranslateModule],
  template: `
    <section id="contact" class="panel">
      <div class="container layout">
        <div class="details">
          <h2>{{ 'contact.title' | translate }}</h2>
          <p class="intro">{{ 'contact.text' | translate }}</p>
          <dl>
            <dt>{{ 'contact.email' | translate }}</dt>
            <dd><a href="mailto:eng.mohanadmohammedmm&#64;gmail.com">eng.mohanadmohammedmm&#64;gmail.com</a></dd>
            <dt>{{ 'contact.phone' | translate }}</dt>
            <dd><a href="tel:+201273908886" dir="ltr">0127 390 8886</a></dd>
          </dl>
          <p class="social">
            <a href="https://www.linkedin.com/in/mohanad-mohammed-7622311b8/" target="_blank" rel="noopener">LinkedIn</a>
            <a href="https://github.com/mohand003" target="_blank" rel="noopener">GitHub</a>
            <a href="https://wa.me/qr/SVSAXEPZ3UMKH1" target="_blank" rel="noopener">{{ 'contact.whatsapp' | translate }}</a>
          </p>
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          @for (field of fields; track field.control) {
            <div [class.wide]="field.control === 'Subject' || field.control === 'Message'">
              <label [for]="field.control">{{ 'contact.' + field.key | translate }}</label>
              @if (field.control === 'Message') {
                <textarea rows="5" [id]="field.control" [formControlName]="field.control" [attr.aria-invalid]="invalid(field.control)" [attr.aria-describedby]="field.control + '-error'"></textarea>
              } @else {
                <input [id]="field.control" [type]="field.type" [attr.autocomplete]="field.autocomplete" [formControlName]="field.control" [attr.aria-invalid]="invalid(field.control)" [attr.aria-describedby]="field.control + '-error'" />
              }
              <p class="error" [id]="field.control + '-error'">
                @if (invalid(field.control)) { {{ 'contact.' + field.key + 'Required' | translate }} }
              </p>
            </div>
          }
          <div class="wide">
            <button class="button primary" type="submit" [disabled]="status() === 'sending'">
              {{ (status() === 'sending' ? 'contact.sending' : 'contact.send') | translate }}
            </button>
            <p class="status" role="status" [class.error]="status() === 'error'">
              @if (status() === 'success' || status() === 'error') { {{ 'contact.' + status() | translate }} }
            </p>
          </div>
        </form>
      </div>
    </section>
  `,
  styles: `
    .panel { margin-inline: clamp(0px, 1.4vw, 20px); border-radius: clamp(0px, 3vw, 40px); background: var(--primary); color: var(--on-primary); }
    .layout { padding-block: clamp(56px, 7vw, 96px); display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 6fr); gap: 48px 64px; }
    h2 { font-size: clamp(2.25rem, 1.6rem + 2.4vw, 3.5rem); }
    .details a { color: inherit; }
    .details :focus-visible { outline-color: var(--on-primary); }
    .intro { margin-block: 16px 28px; max-width: 44ch; }
    dl { margin: 0; font-size: 1.0625rem; }
    dt { font-size: 0.9375rem; }
    dd { margin: 0 0 16px; overflow-wrap: anywhere; }
    dd a { display: inline-block; padding-block: 4px; font-weight: 500; }
    .social { display: flex; flex-wrap: wrap; gap: 24px; }
    .social a { padding-block: 8px; font-weight: 500; }
    form { padding: clamp(20px, 3vw, 40px); border-radius: 32px; background: var(--bg); color: var(--text); display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 20px; align-content: start; }
    .wide { grid-column: 1 / -1; }
    label { display: block; margin-block-end: 6px; font-weight: 500; }
    input, textarea { width: 100%; padding: 12px 14px; border: 1px solid var(--field-line); border-radius: 14px; background: var(--surface); color: var(--text); }
    textarea { resize: vertical; }
    [aria-invalid='true'] { border-color: var(--danger); }
    .error { min-height: 1.6em; color: var(--danger); font-size: 0.9375rem; }
    .status { margin-block-start: 16px; }
    button:disabled { opacity: 0.65; cursor: progress; }
    @media (max-width: 860px) { .layout { grid-template-columns: 1fr; } }
    @media (max-width: 520px) { form { grid-template-columns: 1fr; } }
  `,
})
export class ContactComponent {
  private readonly http = inject(HttpClient);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly status = signal<'idle' | 'sending' | 'success' | 'error'>('idle');

  // The mail service expects these capitalized names.
  readonly form = inject(NonNullableFormBuilder).group({
    Name: ['', Validators.required],
    Email: ['', [Validators.required, Validators.email]],
    Subject: ['', Validators.required],
    Message: ['', Validators.required],
  });

  readonly fields = [
    { control: 'Name', key: 'name', type: 'text', autocomplete: 'name' },
    { control: 'Email', key: 'email', type: 'email', autocomplete: 'email' },
    { control: 'Subject', key: 'subject', type: 'text', autocomplete: 'off' },
    { control: 'Message', key: 'message', type: 'text', autocomplete: 'off' },
  ];

  invalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && control.touched;
  }

  submit(): void {
    if (this.status() === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.host.nativeElement.querySelector<HTMLElement>('input.ng-invalid, textarea.ng-invalid')?.focus();
      return;
    }
    this.status.set('sending');
    this.http.post(CONTACT_ENDPOINT, this.form.getRawValue()).subscribe({
      next: () => {
        this.status.set('success');
        this.form.reset();
      },
      error: () => this.status.set('error'),
    });
  }
}
