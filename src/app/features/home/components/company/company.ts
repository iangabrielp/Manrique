import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  COMPANY_IMAGE_ALT,
  COMPANY_IMAGE_SRC,
  COMPANY_PILLARS,
  type CompanyPillar,
} from './company.data';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [],
  templateUrl: './company.html',
  styleUrl: './company.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Company {
  protected readonly imageSrc = COMPANY_IMAGE_SRC;
  protected readonly imageAlt = COMPANY_IMAGE_ALT;
  protected readonly pillars: readonly CompanyPillar[] = COMPANY_PILLARS;
  protected readonly imageFailed = signal(false);

  protected onImageError(): void {
    this.imageFailed.set(true);
  }
}
