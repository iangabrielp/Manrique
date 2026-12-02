import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Seasonal } from '../home/components/seasonal/seasonal';

@Component({
  selector: 'app-temporada-page',
  standalone: true,
  imports: [Seasonal],
  template: `<app-seasonal />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TemporadaPage {}
