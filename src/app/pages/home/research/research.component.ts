import { Component, computed, signal } from '@angular/core';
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
  imports: [CommonModule, RevealDirective, LucideAngularModule],
  templateUrl: './research.component.html',
  styleUrl: './research.component.scss'
})
export class ResearchComponent {
  readonly flaskIcon = FlaskConical;
  readonly checkIcon = Check;

  activeTab = signal<string>('objectives');

  tabs = signal<ResearchTab[]>([
    {
      id: 'objectives',
      label: 'Safety Objectives',
      icon: Target,
      heading: 'Our Mission: Achieve',
      headingAccent: 'Zero Highway Pileups',
      paragraph:
        'Freeway rear-end collisions are uniquely dangerous due to the velocities involved. When one vehicle decelerates abruptly, the vehicles behind it form a compression wave. If warning arrives too late, a multi-vehicle pileup is inevitable.',
      bullets: [
        { title: 'Primary Target:', text: 'Eliminate hidden tailback surprise factors.' },
        { title: 'Network Synergy:', text: 'Coordinated alerts turn vehicles ahead into active warning nodes for those behind.' },
        { title: 'Localized Reach:', text: 'Precision alerts targeting only the lane and heading affected.' }
      ],
      metricValue: '80%',
      metricLabel: 'Crashes prevented',
      metricHint: 'Rear-end collision risk with early alerts',
      metricIcon: CarFront
    },
    {
      id: 'methodology',
      label: 'Deceleration Analysis',
      icon: Gauge,
      heading: 'How We Compute',
      headingAccent: 'Deceleration Metrics',
      paragraph:
        'Averty does not rely on manual user feedback or reports. The system reads real-time velocity changes and calculates deceleration vectors (G-force).',
      bullets: [
        { title: 'Abrupt Threshold:', text: 'Triggers alerts automatically when deceleration exceeds 0.4g.' },
        { title: 'Spatial Indexing:', text: 'Resolves affected vehicles within 15 milliseconds.' },
        { title: 'Predictive Jams:', text: 'Predicts where the tail of the traffic queue will sit on approach.' }
      ],
      metricValue: '15 ms',
      metricLabel: 'Routing latency',
      metricHint: 'Cloud routing latency threshold',
      metricIcon: Zap
    },
    {
      id: 'design',
      label: 'Cognitive Load Optimization',
      icon: Brain,
      heading: 'Designed for',
      headingAccent: 'Minimal Cognitive Load',
      paragraph:
        'Standard navigation apps show maps filled with icons, streets, and menus, overloading a driver\'s attention. Averty is designed to minimize cognitive processing time.',
      bullets: [
        { title: 'Color Coding:', text: 'Instant subconscious recognition (Green, Yellow, Orange, Red).' },
        { title: 'Full-screen Flash:', text: 'Perceived in peripheral vision without looking at the screen.' },
        { title: 'Siren Acoustics:', text: 'Distinct sound profiles tailored to urgency levels.' }
      ],
      metricValue: '94%',
      metricLabel: 'Faster response',
      metricHint: 'Faster driver response rate via colors',
      metricIcon: Brain
    },
    {
      id: 'insights',
      label: 'Reaction Time Studies',
      icon: Timer,
      heading: 'Critical Early Warning',
      headingAccent: 'Research Insights',
      paragraph:
        'Safety research confirms that reaction window lengths are the single most important factor determining whether a driver crashes or stops in time.',
      bullets: [
        { title: 'The 2-Second Rule:', text: 'At 65 mph, a vehicle travels ~95 ft/s. Proactive warnings add 200+ feet of braking cushion.' },
        { title: 'Avoidance Margin:', text: 'An extra 1.5 seconds of warning doubles the chance of evasive maneuvers.' },
        { title: 'Lead Time:', text: 'Averty targets a consistent early-warning window before the hazard enters view.' }
      ],
      metricValue: '2.0 s',
      metricLabel: 'Warning lead time',
      metricHint: 'Average warning lead time delivered by Averty',
      metricIcon: Shield
    }
  ]);

  activeContent = computed(() => {
    const id = this.activeTab();
    return this.tabs().find((tab) => tab.id === id) ?? this.tabs()[0];
  });

  setActiveTab(tabId: string) {
    this.activeTab.set(tabId);
  }
}
