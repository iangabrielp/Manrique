import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT_CONFIG } from '../../config/contact.config';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

@Component({
  selector: 'app-whatsapp-fab',
  standalone: true,
  template: `
    <a
      class="whatsapp-fab"
      [href]="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
    >
      <svg class="whatsapp-fab__icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M19.11 17.2c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.95.93-.95 2.27 0 1.34.98 2.64 1.11 2.82.14.18 1.93 2.95 4.67 4.14.65.28 1.16.45 1.55.58.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32zM16.03 5.33c-5.87 0-10.64 4.76-10.64 10.63 0 1.87.49 3.7 1.43 5.31l-1.52 5.56 5.7-1.5c1.55.85 3.29 1.29 5.03 1.29h.01c5.86 0 10.63-4.77 10.63-10.64 0-2.84-1.11-5.51-3.12-7.52a10.56 10.56 0 0 0-7.52-3.13zm0 19.44h-.01a8.8 8.8 0 0 1-4.49-1.23l-.32-.19-3.38.89.9-3.3-.21-.34a8.8 8.8 0 0 1-1.35-4.64c0-4.86 3.96-8.82 8.83-8.82 2.36 0 4.58.92 6.25 2.59a8.76 8.76 0 0 1 2.58 6.24c0 4.86-3.96 8.8-8.8 8.8z"
        />
      </svg>
    </a>
  `,
  styles: [
    `
      :host {
        display: contents;
      }
      .whatsapp-fab {
        position: fixed;
        right: clamp(1rem, 3vw, 1.5rem);
        bottom: clamp(1rem, 3vw, 1.5rem);
        z-index: var(--z-overlay);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 3.5rem;
        height: 3.5rem;
        border-radius: 50%;
        background: #25d366;
        color: #fff;
        border: 1px solid rgba(255, 255, 255, 0.18);
        box-shadow: 0 8px 22px rgba(37, 211, 102, 0.22);
        transition:
          transform var(--duration-base) var(--ease-out),
          box-shadow var(--duration-base) var(--ease-out),
          background-color var(--duration-base) var(--ease-out);
      }
      .whatsapp-fab:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: 3px;
      }
      .whatsapp-fab__icon {
        width: 1.55rem;
        height: 1.55rem;
      }
      .whatsapp-fab:active {
        transform: scale(0.97);
        transition-duration: var(--duration-fast);
      }
      @media (hover: hover) and (pointer: fine) {
        .whatsapp-fab:hover {
          background: #20bd5c;
          box-shadow: 0 10px 26px rgba(37, 211, 102, 0.28);
          transform: translateY(-2px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .whatsapp-fab {
          transition: none;
        }
        .whatsapp-fab:hover,
        .whatsapp-fab:active {
          transform: none;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappFab {
  protected readonly whatsappUrl = buildWhatsAppUrl(
    CONTACT_CONFIG.whatsapp.number,
    CONTACT_CONFIG.whatsapp.directMessage,
  );
}
