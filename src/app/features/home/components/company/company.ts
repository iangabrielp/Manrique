import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  COMPANY_ABOUT,
  COMPANY_IMAGE_ALT,
  COMPANY_IMAGE_SRC,
  COMPANY_INTRO,
  COMPANY_MISSION,
  COMPANY_OBJECTIVES,
  COMPANY_VISION,
  type CompanyObjective,
} from './company.data';

@Component({
  selector: 'app-company',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './company.html',
  styleUrl: './company.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Company {
  protected readonly intro = COMPANY_INTRO;
  protected readonly about = COMPANY_ABOUT;
  protected readonly mission = COMPANY_MISSION;
  protected readonly vision = COMPANY_VISION;
  protected readonly objectives: readonly CompanyObjective[] = COMPANY_OBJECTIVES;
  protected readonly imageSrc = COMPANY_IMAGE_SRC;
  protected readonly imageAlt = COMPANY_IMAGE_ALT;
  protected readonly imageFailed = signal(false);

  protected onImageError(): void {
    this.imageFailed.set(true);
  }
}
