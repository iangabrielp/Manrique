import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BENEFITS, type BenefitItem } from './benefits.data';

@Component({
  selector: 'app-benefits',
  standalone: true,
  templateUrl: './benefits.html',
  styleUrl: './benefits.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Benefits {
  protected readonly benefits: readonly BenefitItem[] = BENEFITS;
}
