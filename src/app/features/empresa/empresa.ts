import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Company } from '../home/components/company/company';

@Component({
  selector: 'app-empresa-page',
  standalone: true,
  imports: [Company],
  template: `<app-company />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmpresaPage {}
