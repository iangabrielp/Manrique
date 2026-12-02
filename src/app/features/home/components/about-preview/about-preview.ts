import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-about-preview',
  standalone: true,
  imports: [RouterLink, Reveal],
  templateUrl: './about-preview.html',
  styleUrl: './about-preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPreview {}
