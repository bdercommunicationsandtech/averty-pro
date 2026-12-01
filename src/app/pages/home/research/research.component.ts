import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import {
  LucideAngularModule,
  FlaskConical,
  Target,
  Gauge,
  Brain,
  Timer,
  Check,
  CarFront,
  Zap,
  Shield
} from 'lucide-angular';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

interface ResearchBullet {
  title: string;
  text: string;
}

interface ResearchTab {
  id: string;
  label: string;
  icon: any;
  heading: string;
  headingAccent: string;
  paragraph: string;
  bullets: ResearchBullet[];
  metricValue: string;
  metricLabel: string;
  metricHint: string;
  metricIcon: any;
}

@Component({
  selector: 'app-research',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule, TranslatePipe],
  templateUrl: './research.component.html',
  styleUrl: './research.component.scss'
})
export class ResearchComponent {
  private language = inject(LanguageService);

  readonly flaskIcon = FlaskConical;
  readonly checkIcon = Check;

  activeTab = signal<string>('objectives');

  tabs = computed<ResearchTab[]>(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return [
      {
        id: 'objectives',
        label: t('research.t1.label'),
        icon: Target,
        heading: t('research.t1.heading'),
        headingAccent: t('research.t1.accent'),
        paragraph: t('research.t1.p'),
        bullets: [
          { title: t('research.t1.b1.t'), text: t('research.t1.b1.x') },
          { title: t('research.t1.b2.t'), text: t('research.t1.b2.x') },
          { title: t('research.t1.b3.t'), text: t('research.t1.b3.x') }
        ],
        metricValue: '80%',
        metricLabel: t('research.t1.metricLabel'),
        metricHint: t('research.t1.metricHint'),
        metricIcon: CarFront
      },
      {
        id: 'methodology',
        label: t('research.t2.label'),
        icon: Gauge,
        heading: t('research.t2.heading'),
        headingAccent: t('research.t2.accent'),
        paragraph: t('research.t2.p'),
        bullets: [
          { title: t('research.t2.b1.t'), text: t('research.t2.b1.x') },
          { title: t('research.t2.b2.t'), text: t('research.t2.b2.x') },
          { title: t('research.t2.b3.t'), text: t('research.t2.b3.x') }
        ],
        metricValue: '15 ms',
        metricLabel: t('research.t2.metricLabel'),
        metricHint: t('research.t2.metricHint'),
        metricIcon: Zap
      },
      {
        id: 'design',
        label: t('research.t3.label'),
        icon: Brain,
        heading: t('research.t3.heading'),
        headingAccent: t('research.t3.accent'),
        paragraph: t('research.t3.p'),
        bullets: [
          { title: t('research.t3.b1.t'), text: t('research.t3.b1.x') },
          { title: t('research.t3.b2.t'), text: t('research.t3.b2.x') },
          { title: t('research.t3.b3.t'), text: t('research.t3.b3.x') }
        ],
        metricValue: '94%',
        metricLabel: t('research.t3.metricLabel'),
        metricHint: t('research.t3.metricHint'),
        metricIcon: Brain
      },
      {
        id: 'insights',
        label: t('research.t4.label'),
        icon: Timer,
        heading: t('research.t4.heading'),
        headingAccent: t('research.t4.accent'),
        paragraph: t('research.t4.p'),
        bullets: [
          { title: t('research.t4.b1.t'), text: t('research.t4.b1.x') },
          { title: t('research.t4.b2.t'), text: t('research.t4.b2.x') },
          { title: t('research.t4.b3.t'), text: t('research.t4.b3.x') }
        ],
        metricValue: '2.0 s',
        metricLabel: t('research.t4.metricLabel'),
        metricHint: t('research.t4.metricHint'),
        metricIcon: Shield
      }
    ];
  });

  activeContent = computed(() => {
    const id = this.activeTab();
    return this.tabs().find((tab) => tab.id === id) ?? this.tabs()[0];
  });

  setActiveTab(tabId: string) {
    this.activeTab.set(tabId);
  }
}
