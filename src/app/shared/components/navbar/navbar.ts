import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class Navbar {
  protected readonly menuOpen = signal(false);

  protected readonly navigationItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Empresa', href: '#empresa' },
    { label: 'Productos', href: '#productos' },
    { label: 'Temporada', href: '#temporada' },
    { label: 'Contacto', href: '#contacto' },
  ];

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((isOpen) => !isOpen);
  }
}
