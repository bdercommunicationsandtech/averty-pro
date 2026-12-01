import { Component } from '@angular/core';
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

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  readonly boxIcon = Box;
  readonly bookIcon = BookOpen;
  readonly usersIcon = Users;
  readonly arrowIcon = ArrowRight;
  readonly mailIcon = Mail;

  currentYear = new Date().getFullYear();

  productLinks = [
    { label: 'Features', href: '#safety' },
    { label: 'How It Works', href: '#hiw' },
    { label: 'App Screens', href: '#screens' },
    { label: 'Stats', href: '#stats' }
  ];

  resourceLinks = [
    { label: 'Documentation', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Support', href: '#' }
  ];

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
