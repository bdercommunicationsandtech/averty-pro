import { Component, signal } from '@angular/core';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { LucideAngularModule, CarFront, Zap, ShieldAlert, ShieldCheck, MapPin, Bell } from 'lucide-angular';

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [RevealDirective, LucideAngularModule],
  templateUrl: './how-it-works.component.html',
  styleUrl: './how-it-works.component.scss'
})
export class HowItWorksComponent {
  readonly carIcon = CarFront;
  readonly bellIcon = Bell;
  readonly mapPinIcon = MapPin;
  readonly shieldIcon = ShieldCheck;

  steps = signal([
    {
      number: '01',
      title: 'Vehicle Data',
      description: 'Collects real-time vehicle information from sensors and GPS.',
      bubble: 'Vehicle traveling at 75 mph',
      bubbleIcon: 'pin',
      colorClass: 'color-blue',
      iconObj: CarFront,
      delayClass: ''
    },
    {
      number: '02',
      title: 'Detection',
      description: 'AI detects sudden traffic slowdowns and potential hazards ahead.',
      bubble: 'Traffic slowdown detected',
      bubbleIcon: 'cars',
      colorClass: 'color-yellow',
      iconObj: Zap,
      delayClass: 'delay-1'
    },
    {
      number: '03',
      title: 'Alert',
      description: 'Instant warning pushed to all nearby drivers within 1.2 miles.',
      bubble: 'Warnings issued instantly',
      bubbleIcon: 'bell',
      colorClass: 'color-orange',
      iconObj: ShieldAlert,
      delayClass: 'delay-15'
    },
    {
      number: '04',
      title: 'Prevention',
      description: 'Drivers reduce speed in time. Collision avoided.',
      bubble: 'Collision avoided',
      bubbleIcon: 'shield',
      colorClass: 'color-green',
      iconObj: ShieldCheck,
      delayClass: 'delay-2'
    }
  ]);
}
