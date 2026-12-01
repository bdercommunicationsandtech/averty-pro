import { Component, signal, computed, AfterViewInit, OnDestroy, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Screen } from '../../../core/interfaces/screen.interface';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { LucideAngularModule, Heart, TriangleAlert, Activity, CarFront, Eye, Zap, Shield } from 'lucide-angular';
import Swiper from 'swiper';
import { Pagination, EffectCoverflow } from 'swiper/modules';
import { ThemeService } from '../../../core/services/theme.service';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-screens',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule, TranslatePipe],
  templateUrl: './screens.component.html',
  styleUrl: './screens.component.scss'
})
export class ScreensComponent implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);
  private swiperInstance: Swiper | null = null;
  private themeService = inject(ThemeService);
  private language = inject(LanguageService);

  carIcon = CarFront;
  activeScreenIndex = signal<number>(0);

  pillars = computed(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      { icon: Eye, text: t('screens.p1') },
      { icon: Zap, text: t('screens.p2') },
      { icon: Shield, text: t('screens.p3') }
    ];
  });

  setScreenIndex(index: number) {
    this.activeScreenIndex.set(index);
  }

  screens = computed<(Screen & { number: string })[]>(() => {
    const isDark = this.themeService.isDark();
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      {
        number: '01',
        label: t('screens.s1.label'),
        colorClass: 'color-green',
        icon: Heart,
        mockup: isDark ? 'assets/mockups/default oscuro.png' : 'assets/mockups/default.png',
        desc: t('screens.s1.desc'),
        delayClass: 'delay-1'
      },
      {
        number: '02',
        label: t('screens.s2.label'),
        colorClass: 'color-caution',
        icon: TriangleAlert,
        mockup: isDark ? 'assets/mockups/warning oscuro.png' : 'assets/mockups/Warning.png',
        desc: t('screens.s2.desc'),
        delayClass: 'delay-1'
      },
      {
        number: '03',
        label: t('screens.s3.label'),
        colorClass: 'color-red',
        icon: TriangleAlert,
        mockup: isDark ? 'assets/mockups/Danger oscuro.png' : 'assets/mockups/Danger.png',
        desc: t('screens.s3.desc'),
        delayClass: 'delay-2'
      },
      {
        number: '04',
        label: t('screens.s4.label'),
        colorClass: 'color-blue',
        icon: Activity,
        mockup: isDark ? 'assets/mockups/accident oscuro.png' : 'assets/mockups/accident claro.png',
        desc: t('screens.s4.desc'),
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
              spaceBetween: 12,
              coverflowEffect: {
                rotate: 12,
                stretch: -10,
                depth: 80,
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
