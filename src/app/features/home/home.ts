import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Company } from './components/company/company';
import { Hero } from './components/hero/hero';
import { ProductCategories } from './components/product-categories/product-categories';
import { Seasonal } from './components/seasonal/seasonal';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Hero, Company, ProductCategories, Seasonal],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
