import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

interface Tech {
  name: string;
  logo: string;
  description: string;
  color: string;
}

@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, RevealDirective, TranslatePipe],
  templateUrl: './technologies.component.html',
  styleUrl: './technologies.component.scss'
})
export class TechnologiesComponent {
  private language = inject(LanguageService);

  techs = computed<Tech[]>(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      {
        name: 'Angular',
        logo: 'assets/logos/angular.svg',
        description: t('tech.angular'),
        color: '#DD0031'
      },
      {
        name: 'Node.js',
        logo: 'assets/logos/nodejs.svg',
        description: t('tech.node'),
        color: '#339933'
      },
      {
        name: 'MongoDB',
        logo: 'assets/logos/mongodb.svg',
        description: t('tech.mongo'),
        color: '#47A248'
      },
      {
        name: 'Google Maps',
        logo: 'assets/logos/googlemaps.svg',
        description: t('tech.maps'),
        color: '#4285F4'
      }
    ];
  });
}
