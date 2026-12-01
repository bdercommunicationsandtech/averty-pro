import { Injectable, signal, effect } from '@angular/core';
import { Lang, TRANSLATIONS } from '../i18n/translations';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  lang = signal<Lang>('en');

  constructor() {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('averty-lang') as Lang | null;
      if (saved === 'en' || saved === 'es') {
        this.lang.set(saved);
      } else {
        const browser = navigator.language?.toLowerCase() ?? 'en';
        this.lang.set(browser.startsWith('es') ? 'es' : 'en');
      }
    }

    effect(() => {
      const current = this.lang();
      if (typeof window !== 'undefined') {
        localStorage.setItem('averty-lang', current);
      }
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('lang', current);
      }
    });
  }

  setLang(lang: Lang) {
    this.lang.set(lang);
  }

  toggleLang() {
    this.lang.update(l => (l === 'en' ? 'es' : 'en'));
  }

  t(key: string): string {
    const dict = TRANSLATIONS[this.lang()];
    return dict[key] ?? TRANSLATIONS.en[key] ?? key;
  }
}
