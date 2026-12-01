import { Component, HostListener, inject, signal, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';
import { ThemeService, ThemeMode } from '../../core/services/theme.service';
import { LanguageService } from '../../core/services/language.service';
import { Lang } from '../../core/i18n/translations';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, ButtonComponent, TranslatePipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  themeService = inject(ThemeService);
  language = inject(LanguageService);
  elementRef = inject(ElementRef);

  isScrolled = signal(false);
  isMenuOpen = signal(false);
  isThemeMenuOpen = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 60);
  }

  toggleMenu() {
    this.isMenuOpen.update(open => !open);
    if (this.isMenuOpen()) this.isThemeMenuOpen.set(false);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  toggleThemeMenu() {
    this.isThemeMenuOpen.update(open => !open);
  }

  setTheme(mode: ThemeMode) {
    this.themeService.setTheme(mode);
    this.isThemeMenuOpen.set(false);
  }

  setLang(lang: Lang) {
    this.language.setLang(lang);
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isThemeMenuOpen.set(false);
    }
  }
}
