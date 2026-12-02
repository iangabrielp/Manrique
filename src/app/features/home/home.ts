import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Hero } from './components/hero/hero';
import { Benefits } from './components/benefits/benefits';
import { ProductCategories } from './components/product-categories/product-categories';
import { FeaturedShowcase } from './components/featured-showcase/featured-showcase';
import { AboutPreview } from './components/about-preview/about-preview';
import { HomeBrands } from './components/home-brands/home-brands';
import { HomeAbout } from './components/home-about/home-about';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Hero, Benefits, ProductCategories, FeaturedShowcase, AboutPreview, HomeBrands, HomeAbout],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {}
