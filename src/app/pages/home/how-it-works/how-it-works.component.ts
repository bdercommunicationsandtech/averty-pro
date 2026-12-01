import { Component, computed, inject } from '@angular/core';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { LucideAngularModule, CarFront, Zap, ShieldAlert, ShieldCheck, MapPin, Bell } from 'lucide-angular';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [RevealDirective, LucideAngularModule, TranslatePipe],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.scss'
})
export class HowItWorksComponent {
  private language = inject(LanguageService);

  readonly carIcon = CarFront;
  readonly bellIcon = Bell;
  readonly mapPinIcon = MapPin;
  readonly shieldIcon = ShieldCheck;

  steps = computed(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      {
        number: '01',
        title: t('hiw.s1.title'),
        description: t('hiw.s1.desc'),
        bubble: t('hiw.s1.bubble'),
        bubbleIcon: 'pin',
        colorClass: 'color-blue',
        iconObj: CarFront,
        delayClass: ''
      },
      {
        number: '02',
        title: t('hiw.s2.title'),
        description: t('hiw.s2.desc'),
        bubble: t('hiw.s2.bubble'),
        bubbleIcon: 'cars',
        colorClass: 'color-yellow',
        iconObj: Zap,
        delayClass: 'delay-1'
      },
      {
        number: '03',
        title: t('hiw.s3.title'),
        description: t('hiw.s3.desc'),
        bubble: t('hiw.s3.bubble'),
        bubbleIcon: 'bell',
        colorClass: 'color-orange',
        iconObj: ShieldAlert,
        delayClass: 'delay-15'
      },
      {
        number: '04',
        title: t('hiw.s4.title'),
        description: t('hiw.s4.desc'),
        bubble: t('hiw.s4.bubble'),
        bubbleIcon: 'shield',
        colorClass: 'color-green',
        iconObj: ShieldCheck,
        delayClass: 'delay-2'
      }
    ];
  });
}
