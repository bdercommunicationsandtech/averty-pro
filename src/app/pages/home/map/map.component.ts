import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import {
  LucideAngularModule,
  CarFront,
  Gauge,
  Radio,
  Zap,
  Shield,
  ShieldAlert
} from 'lucide-angular';
import { LanguageService } from '../../../core/services/language.service';
import { TranslatePipe } from '../../../shared/pipes/translate.pipe';

interface MapNodeData {
  id: number;
  title: string;
  titleHint: string;
  status: string;
  colorClass: string;
  description: string;
  radius: string;
  latency: string;
  confidence: string;
  protocol: string;
  icon: any;
  label: string;
}

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule, RevealDirective, LucideAngularModule, TranslatePipe],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent {
  private language = inject(LanguageService);

  readonly radioIcon = Radio;
  readonly zapIcon = Zap;
  readonly shieldIcon = Shield;
  readonly protocolIcon = ShieldAlert;

  activeNode = signal<number>(1);

  nodes = computed<Record<number, MapNodeData>>(() => {
    this.language.lang();
    const t = (key: string) => this.language.t(key);
    return {
      1: {
        id: 1,
        title: t('map.n1.title'),
        titleHint: t('map.n1.hint'),
        status: t('map.n1.status'),
        colorClass: 'status-critical',
        description: t('map.n1.desc'),
        radius: t('map.n1.radius'),
        latency: t('map.n1.latency'),
        confidence: t('map.n1.confidence'),
        protocol: t('map.n1.protocol'),
        icon: CarFront,
        label: t('map.n1.label')
      },
      2: {
        id: 2,
        title: t('map.n2.title'),
        titleHint: t('map.n2.hint'),
        status: t('map.n2.status'),
        colorClass: 'status-warning',
        description: t('map.n2.desc'),
        radius: t('map.n2.radius'),
        latency: t('map.n2.latency'),
        confidence: t('map.n2.confidence'),
        protocol: t('map.n2.protocol'),
        icon: Gauge,
        label: t('map.n2.label')
      },
      3: {
        id: 3,
        title: t('map.n3.title'),
        titleHint: t('map.n3.hint'),
        status: t('map.n3.status'),
        colorClass: 'status-safe',
        description: t('map.n3.desc'),
        radius: t('map.n3.radius'),
        latency: t('map.n3.latency'),
        confidence: t('map.n3.confidence'),
        protocol: t('map.n3.protocol'),
        icon: CarFront,
        label: t('map.n3.label')
      }
    };
  });

  setActiveNode(id: number) {
    this.activeNode.set(id);
  }

  getActiveNodeData(): MapNodeData {
    return this.nodes()[this.activeNode()];
  }
}
