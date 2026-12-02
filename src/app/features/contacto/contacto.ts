import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contact } from '../home/components/contact/contact';

@Component({
  selector: 'app-contacto-page',
  standalone: true,
  imports: [Contact],
  template: `<app-contact />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactoPage {}
