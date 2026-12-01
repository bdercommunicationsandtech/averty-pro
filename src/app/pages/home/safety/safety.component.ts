import { Component, computed, AfterViewInit, OnDestroy, ElementRef, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { LucideAngularModule, Gauge, Navigation2, Route, Eye } from 'lucide-angular';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

@Component({
  selector: 'app-safety',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule, TranslatePipe],
  templateUrl: './safety.component.html',
  styleUrl: './safety.component.scss'
})
export class SafetyComponent implements AfterViewInit, OnDestroy {
  private el = inject(ElementRef);
  private platformId = inject(PLATFORM_ID);
  private language = inject(LanguageService);
  private swiperInstance: Swiper | null = null;

  facts = computed(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      {
        highlight: t('safety.f1.highlight'),
        badge: t('safety.f1.badge'),
        description: t('safety.f1.desc'),
        delayClass: '',
        colorClass: 'color-red',
        icon: Gauge
      },
      {
        highlight: t('safety.f2.highlight'),
        badge: t('safety.f2.badge'),
        description: t('safety.f2.desc'),
        delayClass: 'delay-1',
        colorClass: 'color-orange',
        icon: Navigation2
      },
      {
        highlight: t('safety.f3.highlight'),
        badge: t('safety.f3.badge'),
        description: t('safety.f3.desc'),
        delayClass: 'delay-15',
        colorClass: 'color-yellow',
        icon: Route
      },
      {
        highlight: t('safety.f4.highlight'),
        badge: t('safety.f4.badge'),
        description: t('safety.f4.desc'),
        delayClass: 'delay-2',
        colorClass: 'color-blue',
        icon: Eye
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
              modules: [Pagination],
              slidesPerView: 1,
              centeredSlides: true,
              spaceBetween: 16,
              initialSlide: 0,
              grabCursor: true,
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
