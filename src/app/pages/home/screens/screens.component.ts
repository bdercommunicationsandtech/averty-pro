import { Component, signal, computed, AfterViewInit, OnDestroy, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Screen } from '../../../core/interfaces/screen.interface';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { LucideAngularModule, Heart, TriangleAlert, Activity, CarFront, Eye, Zap, Shield } from 'lucide-angular';
import Swiper from 'swiper';
import { Pagination, EffectCoverflow } from 'swiper/modules';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  selector: 'app-screens',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule],
  templateUrl: './screens.component.html',
  styleUrl: './screens.component.scss'
})
export class ScreensComponent implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);
  private swiperInstance: Swiper | null = null;
  private themeService = inject(ThemeService);

  carIcon = CarFront;
  activeScreenIndex = signal<number>(0);

  pillars = [
    { icon: Eye, text: 'Identifica el riesgo' },
    { icon: Zap, text: 'Te alerta a tiempo' },
    { icon: Shield, text: 'Te ayuda a prevenir accidentes' }
  ];

  setScreenIndex(index: number) {
    this.activeScreenIndex.set(index);
  }

  screens = computed<(Screen & { number: string })[]>(() => {
    const isDark = this.themeService.isDark();
    return [
      {
        number: '01',
        label: 'DEFAULT',
        colorClass: 'color-green',
        icon: Heart,
        mockup: isDark ? 'assets/mockups/default oscuro.png' : 'assets/mockups/default.png',
        desc: 'Route Selection — Navigation screen at 0 mph showing target destination options on map.',
        delayClass: 'delay-1'
      },
      {
        number: '02',
        label: 'WARNING',
        colorClass: 'color-caution',
        icon: TriangleAlert,
        mockup: isDark ? 'assets/mockups/warning oscuro.png' : 'assets/mockups/Warning.png',
        desc: 'Slow Down Warning — Orange caution banner alerting you to reduce speed from 85 mph.',
        delayClass: 'delay-1'
      },
      {
        number: '03',
        label: 'DANGER',
        colorClass: 'color-red',
        icon: TriangleAlert,
        mockup: isDark ? 'assets/mockups/Danger oscuro.png' : 'assets/mockups/Danger.png',
        desc: 'Danger Alert — Red high-speed alert warning of vehicles traveling over 90 mph.',
        delayClass: 'delay-2'
      },
      {
        number: '04',
        label: 'ACCIDENT',
        colorClass: 'color-blue',
        icon: Activity,
        mockup: isDark ? 'assets/mockups/accident oscuro.png' : 'assets/mockups/accident claro.png',
        desc: 'Accident Alert — Notification warning of a freeway crash detected ahead on your route.',
        delayClass: 'delay-3'
      }
    ];
  });

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initSwiperIfNeeded();
      window.addEventListener('resize', this.onResize);
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('resize', this.onResize);
      this.destroySwiper();
    }
  }

  private onResize = () => {
    this.initSwiperIfNeeded();
  };

  private initSwiperIfNeeded() {
    if (!isPlatformBrowser(this.platformId)) return;

    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      if (!this.swiperInstance) {
        const container = this.el.nativeElement.querySelector('.swiper');
        if (container) {
          setTimeout(() => {
            this.swiperInstance = new Swiper(container, {
              modules: [Pagination, EffectCoverflow],
              effect: 'coverflow',
              slidesPerView: 'auto',
              centeredSlides: true,
              grabCursor: true,
              coverflowEffect: {
                rotate: 25,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: false
              },
              pagination: {
                el: container.querySelector('.swiper-pagination'),
                clickable: true,
              }
            });
          }, 300);
        }
      }
    } else {
      this.destroySwiper();
    }
  }

  private destroySwiper() {
    if (this.swiperInstance) {
      this.swiperInstance.destroy(true, true);
      this.swiperInstance = null;
    }
  }
}
