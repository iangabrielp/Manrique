import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from './components/hero/hero';
import { ProductCategories } from './components/product-categories/product-categories';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Hero, ProductCategories],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
