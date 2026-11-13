import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  SEASONAL_FEATURE,
  SEASONAL_FEATURE_TEXT,
  SEASONAL_SUPPORTING,
  type SeasonalCategory,
} from './seasonal.data';

@Component({
  selector: 'app-seasonal',
  standalone: true,
  imports: [],
  templateUrl: './seasonal.html',
  styleUrl: './seasonal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Seasonal {
  protected readonly feature = SEASONAL_FEATURE;
  protected readonly featureText = SEASONAL_FEATURE_TEXT;
  protected readonly supportingCategories: readonly SeasonalCategory[] = SEASONAL_SUPPORTING;
  protected readonly failedImages = signal<ReadonlySet<string>>(new Set<string>());

  protected onImageError(categoryId: string): void {
    this.failedImages.update((current) => new Set(current).add(categoryId));
  }
}
