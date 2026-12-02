import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SEASONAL_INTRO, SEASONAL_SECTIONS, type SeasonalSection } from './seasonal.data';

@Component({
  selector: 'app-seasonal',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './seasonal.html',
  styleUrl: './seasonal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Seasonal {
  protected readonly intro = SEASONAL_INTRO;
  protected readonly sections: readonly SeasonalSection[] = SEASONAL_SECTIONS;
  protected readonly failedImages = signal<ReadonlySet<string>>(new Set<string>());

  protected onImageError(productId: string): void {
    this.failedImages.update((current) => new Set(current).add(productId));
  }
}
