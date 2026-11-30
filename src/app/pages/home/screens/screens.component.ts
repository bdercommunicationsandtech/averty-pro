import { Component, signal, computed, AfterViewInit, OnDestroy, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Screen } from '../../../core/interfaces/screen.interface';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { LucideAngularModule, Heart, TriangleAlert, Activity, CarFront } from 'lucide-angular';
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

  setScreenIndex(index: number) {
    this.activeScreenIndex.set(index);
  }

  screens = computed<Screen[]>(() => {
    const isDark = this.themeService.isDark();
    return [
      {
        label: 'DEFAULT',
        colorClass: 'color-green',
        icon: Heart,
        mockup: isDark ? 'assets/mockups/default oscuro.png' : 'assets/mockups/default.png',
        desc: 'Route Selection — Navigation screen at 0 mph showing target destination options on map.',
        delayClass: 'delay-1'
      },
      {
        label: 'WARNING',
        colorClass: 'color-caution',
        icon: TriangleAlert,
        mockup: isDark ? 'assets/mockups/warning oscuro.png' : 'assets/mockups/Warning.png',
        desc: 'Slow Down Warning — Orange caution banner alerting you to reduce speed from 85 mph.',
        delayClass: 'delay-1'
      },
      {
        label: 'DANGER',
        colorClass: 'color-red',
        icon: TriangleAlert,
        mockup: isDark ? 'assets/mockups/Danger oscuro.png' : 'assets/mockups/Danger.png',
        desc: 'Danger Alert — Red high-speed alert warning of vehicles traveling over 90 mph.',
        delayClass: 'delay-2'
      },
      {
        label: 'ACCIDENT',
        colorClass: 'color-black',
        icon: Activity,
        mockup: isDark ? 'assets/mockups/accident oscuro.png' : 'assets/mockups/accident claro.png',
        desc: 'Accident Alert — Black notification warning of a freeway crash detected 10 miles ahead.',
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
          // Wait for GSAP reveal animations to finish before initializing Swiper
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
