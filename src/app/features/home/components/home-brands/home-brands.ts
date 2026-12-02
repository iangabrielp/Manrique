import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-home-brands',
  standalone: true,
  template: `
    <section class="home-brands" aria-labelledby="home-brands-title">
      <div class="home-brands__container container">
        <header class="home-brands__header">
          <h2 class="home-brands__title" id="home-brands-title">Nuestras Marcas</h2>
          <p class="home-brands__subtitle">Trabajamos con las mejores marcas del mercado</p>
        </header>
        <ul class="home-brands__list" aria-label="Marcas">
          @for (brand of brands; track brand) {
            <li class="home-brands__item">
              <span class="home-brands__name">{{ brand }}</span>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styleUrl: './home-brands.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeBrands {
  protected readonly brands = [
    'MAYBELLINE NEW YORK',
    "L'ORÉAL PARIS",
    'ésika',
    'cyzone',
    'RISQUÉ',
  ];
}
