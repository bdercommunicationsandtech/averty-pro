import { Component, inject, signal, OnInit, OnDestroy, computed, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RegisterForm } from '../../../core/models/register-form.model';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { ButtonComponent } from '../../../shared/button/button.component';
import { InputComponent } from '../../../shared/input/input.component';
import { RegisterService } from '../../../core/services/register.service';
import { ThemeService } from '../../../core/services/theme.service';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';
import { ModalComponent } from '../../../shared/modal/modal.component';
import { LucideAngularModule, Bell, ChartNoAxesColumn, Sparkles, Copy, Check, Share2 } from 'lucide-angular';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RevealDirective,
    ButtonComponent,
    InputComponent,
    LucideAngularModule,
    TranslatePipe,
    ModalComponent
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private registerService = inject(RegisterService);
  private themeService = inject(ThemeService);
  private language = inject(LanguageService);
  private zone = inject(NgZone);
  private spotsIntervalId: any = null;

  readonly copyIcon = Copy;
  readonly checkIcon = Check;
  readonly shareIcon = Share2;

  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitMessage = signal('');
  spotsRemaining = signal<number>(89);
  showForm = signal(true);
  thanksOpen = false;
  linkCopied = signal(false);
  private copiedTimerId: ReturnType<typeof setTimeout> | null = null;

  features = computed(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      {
        icon: Bell,
        title: t('register.f1.title'),
        desc: t('register.f1.desc'),
        floatClass: 'bubble-float-1'
      },
      {
        icon: ChartNoAxesColumn,
        title: t('register.f2.title'),
        desc: t('register.f2.desc'),
        floatClass: 'bubble-float-2'
      },
      {
        icon: Sparkles,
        title: t('register.f3.title'),
        desc: t('register.f3.desc'),
        floatClass: 'bubble-float-3'
      }
    ];
  });

  spotsText = computed(() => {
    this.language.lang();
    return this.language.t('register.spots').replace('{{n}}', String(this.spotsRemaining()));
  });

  letterErrorMessages = computed(() => {
    this.language.lang();
    return { pattern: this.language.t('register.lettersOnly') };
  });

  phoneErrorMessages = computed(() => {
    this.language.lang();
    return { pattern: this.language.t('register.phoneError') };
  });

  phoneMockup = computed(() =>
    this.themeService.isDark()
      ? 'assets/mockups/averty-en.png'
      : 'assets/mockups/inicio-claro-hero.png'
  );

  toggleForm() {
    this.showForm.update((v) => !v);
  }

  registerForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$')]],
    lastName: ['', [Validators.required, Validators.minLength(2), Validators.pattern('^[a-zA-ZáéíóúÁÉÍÓÚñÑ\\s]+$')]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern('^\\+?(?:[\\s\\-()]*\\d){8,15}[\\s\\-()]*$')]],
    website: [''],
  });

  ngOnInit() {
    if (typeof window !== 'undefined') {
      this.spotsIntervalId = setInterval(() => {
        const current = this.spotsRemaining();
        if (current > 12 && Math.random() > 0.7) {
          this.spotsRemaining.set(current - 1);
        }
      }, 7000);
    }
  }

  ngOnDestroy() {
    if (this.spotsIntervalId) {
      clearInterval(this.spotsIntervalId);
    }
    if (this.copiedTimerId) {
      clearTimeout(this.copiedTimerId);
    }
  }

  get pageUrl(): string {
    if (typeof window === 'undefined') return 'https://averty.pro';
    return `${window.location.origin}${window.location.pathname}`;
  }

  get shareText(): string {
    return `${this.language.t('register.thanks.share')} ${this.pageUrl}`;
  }

  shareWhatsApp() {
    const url = `https://wa.me/?text=${encodeURIComponent(this.shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  shareFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.pageUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  shareX() {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(this.shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  async copyLink() {
    try {
      await navigator.clipboard.writeText(this.pageUrl);
      this.markCopied();
    } catch {
      const input = document.createElement('textarea');
      input.value = this.pageUrl;
      input.setAttribute('readonly', '');
      input.style.position = 'fixed';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      this.markCopied();
    }
  }

  async shareNative() {
    if (typeof navigator === 'undefined' || !navigator.share) {
      await this.copyLink();
      return;
    }
    try {
      await navigator.share({
        title: 'Averty',
        text: this.language.t('register.thanks.share'),
        url: this.pageUrl,
      });
    } catch {
      // User dismissed the share sheet.
    }
  }

  private markCopied() {
    this.zone.run(() => {
      this.linkCopied.set(true);
      if (this.copiedTimerId) clearTimeout(this.copiedTimerId);
      this.copiedTimerId = setTimeout(() => {
        this.zone.run(() => this.linkCopied.set(false));
      }, 2200);
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isSubmitting.set(true);
      this.submitSuccess.set(false);
      this.submitMessage.set('');

      const formData: RegisterForm = this.registerForm.value;
      this.registerService.registerUser(formData).subscribe({
        next: (response) => {
          this.isSubmitting.set(false);
          this.submitSuccess.set(response.success);
          this.submitMessage.set(response.message);
          if (response.success) {
            this.registerForm.reset();
            this.submitMessage.set('');
            this.thanksOpen = true;
          }
        },
        error: (err) => {
          this.isSubmitting.set(false);
          this.submitSuccess.set(false);
          this.submitMessage.set(this.language.t('register.error'));
          console.error(err);
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
