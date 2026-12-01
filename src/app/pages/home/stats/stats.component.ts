import { Component, AfterViewInit, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import {
  LucideAngularModule,
  TriangleAlert,
  Zap,
  CarFront,
  Crosshair,
  Activity
} from 'lucide-angular';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule, TranslatePipe],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss'
})
export class StatsComponent implements AfterViewInit {
  private el = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);

  readonly activityIcon = Activity;
  readonly alertIcon = TriangleAlert;
  readonly carFrontIcon = CarFront;
  readonly crosshairIcon = Crosshair;
  readonly zapIcon = Zap;

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const counters = this.el.nativeElement.querySelectorAll('.stat-counter');
    counters.forEach((counter: HTMLElement) => {
      const target = parseFloat(counter.getAttribute('data-target') || '0');
      const suffix = counter.getAttribute('data-suffix') || '';
      const decimals = parseInt(counter.getAttribute('data-decimals') || '0', 10);
      const obj = { val: 0 };

      gsap.to(obj, {
        val: target,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        onUpdate: () => {
          counter.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
        }
      });
    });
  }
}
