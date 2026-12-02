import { Component, ElementRef, QueryList, ViewChild, ViewChildren, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CONTACT_CONFIG } from '../../config/contact.config';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface NavItem {
  label: string;
  href?: string;
  route?: string;
  available: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class Navbar {
  @ViewChild('menuButton') private menuButton?: ElementRef<HTMLButtonElement>;
  @ViewChildren('navLink') private navLinks?: QueryList<ElementRef<HTMLAnchorElement>>;

  private focusTimer?: ReturnType<typeof setTimeout>;

  protected readonly menuOpen = signal(false);

  protected readonly navigationItems: NavItem[] = [
    { label: 'Inicio', href: '/#inicio', available: true },
    { label: 'Empresa', route: '/empresa', available: true },
    { label: 'Productos', route: '/productos', available: true },
    { label: 'Temporada', route: '/temporada', available: true },
    { label: 'Contacto', route: '/contacto', available: true },
  ];

  protected readonly whatsappUrl = buildWhatsAppUrl(
    CONTACT_CONFIG.whatsapp.number,
    CONTACT_CONFIG.whatsapp.directMessage,
  );
  protected readonly whatsappAriaLabel = `Contactar por WhatsApp al ${CONTACT_CONFIG.whatsapp.displayNumber}`;

  protected closeMenu(restoreFocus = false): void {
    if (!this.menuOpen()) return;

    this.clearFocusTimer();
    this.menuOpen.set(false);

    if (restoreFocus) {
      this.focusTimer = setTimeout(() => this.menuButton?.nativeElement.focus());
    }
  }

  protected toggleMenu(): void {
    this.clearFocusTimer();
    const isOpening = !this.menuOpen();
    this.menuOpen.set(isOpening);

    if (isOpening) {
      this.focusTimer = setTimeout(() => this.navLinks?.first?.nativeElement.focus());
    }
  }

  protected onEscape(): void {
    this.closeMenu(true);
  }

  protected onMenuKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || event.shiftKey) return;

    const lastLink = this.navLinks?.last?.nativeElement;
    if (lastLink && document.activeElement === lastLink) {
      event.preventDefault();
      this.menuButton?.nativeElement.focus();
    }
  }

  private clearFocusTimer(): void {
    if (this.focusTimer) {
      clearTimeout(this.focusTimer);
      this.focusTimer = undefined;
    }
  }
}
