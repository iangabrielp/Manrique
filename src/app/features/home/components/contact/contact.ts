import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_CONFIG } from '../../../../shared/config/contact.config';
import { buildContactMessage, buildWhatsAppUrl } from '../../../../shared/utils/whatsapp';
import { phoneValidator, trimmedRequired } from './contact.validators';
import { CONTACT_LOCATIONS, CONTACT_MAP_CONFIG, type ContactLocation } from './contact-locations.data';

type ContactFieldName = 'name' | 'phone' | 'email' | 'message';
type ContactStatus = 'idle' | 'invalid' | 'prepared';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly contactForm = this.formBuilder.group({
    name: ['', trimmedRequired],
    phone: ['', [trimmedRequired, phoneValidator]],
    email: ['', Validators.email],
    message: ['', trimmedRequired],
  });

  protected readonly locations: readonly ContactLocation[] = CONTACT_LOCATIONS;
  protected readonly mapConfig = CONTACT_MAP_CONFIG;
  protected readonly mapEmbedUrl: SafeResourceUrl | null = CONTACT_MAP_CONFIG.embedUrl
    ? this.sanitizer.bypassSecurityTrustResourceUrl(CONTACT_MAP_CONFIG.embedUrl)
    : null;
  protected readonly whatsappDisplayNumber = CONTACT_CONFIG.whatsapp.displayNumber;
  protected readonly whatsappUrl = buildWhatsAppUrl(
    CONTACT_CONFIG.whatsapp.number,
    CONTACT_CONFIG.whatsapp.directMessage,
  );

  protected readonly submitted = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly status = signal<ContactStatus>('idle');

  protected showError(field: ContactFieldName): boolean {
    const control = this.contactForm.controls[field];
    return control.invalid && (control.touched || this.submitted());
  }

  protected isInvalid(field: ContactFieldName): boolean {
    return this.showError(field);
  }

  protected clearStatus(): void {
    if (!this.isSubmitting() && this.status() !== 'idle') {
      this.status.set('idle');
    }
  }

  protected onSubmit(): void {
    if (this.isSubmitting()) {
      return;
    }

    this.submitted.set(true);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.status.set('invalid');
      this.focusFirstInvalidField();
      return;
    }

    const message = buildContactMessage(this.contactForm.getRawValue());
    const whatsappUrl = buildWhatsAppUrl(CONTACT_CONFIG.whatsapp.number, message);

    this.isSubmitting.set(true);
    this.status.set('prepared');
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    window.setTimeout(() => this.isSubmitting.set(false), 1200);
  }

  private focusFirstInvalidField(): void {
    if (typeof document === 'undefined') {
      return;
    }

    window.setTimeout(() => {
      document.querySelector<HTMLElement>('.contact-form [aria-invalid="true"]')?.focus();
    }, 0);
  }
}
