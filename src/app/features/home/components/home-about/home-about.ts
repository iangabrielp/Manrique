import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-home-about',
  standalone: true,
  imports: [RouterLink, Reveal],
  templateUrl: './home-about.html',
  styleUrl: './home-about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeAbout {}
