import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import {
  LucideAngularModule,
  Box,
  BookOpen,
  Users,
  ArrowRight,
  Mail
} from 'lucide-angular';
import { LanguageService } from '../../core/services/language.service';
import { TranslatePipe } from '../pipes/translate.pipe';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule, TranslatePipe],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private language = inject(LanguageService);

  readonly boxIcon = Box;
  readonly bookIcon = BookOpen;
  readonly usersIcon = Users;
  readonly arrowIcon = ArrowRight;
  readonly mailIcon = Mail;

  currentYear = new Date().getFullYear();

  productLinks = computed(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      { label: t('footer.features'), href: '#safety' },
      { label: t('footer.how'), href: '#how-it-works' },
      { label: t('footer.screens'), href: '#alerts' },
      { label: t('footer.stats'), href: '#features' }
    ];
  });

  resourceLinks = computed(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      { label: t('footer.docs'), href: '#' },
      { label: t('footer.privacy'), href: '#' },
      { label: t('footer.terms'), href: '#' },
      { label: t('footer.support'), href: '#' }
    ];
  });

  connectLinks = [
    {
      name: 'Email',
      handle: 'hello@averty.pro',
      href: 'mailto:hello@averty.pro',
      iconUrl: null as string | null,
      isMail: true
    },
    {
      name: 'TikTok',
      handle: '@averty.pro',
      href: '#',
      iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/tiktok.svg',
      isMail: false
    },
    {
      name: 'Facebook',
      handle: 'Averty.pro',
      href: '#',
      iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/facebook.svg',
      isMail: false
    },
    {
      name: 'X / Twitter',
      handle: '@averty_pro',
      href: '#',
      iconUrl: 'https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/x.svg',
      isMail: false
    }
  ];
}
