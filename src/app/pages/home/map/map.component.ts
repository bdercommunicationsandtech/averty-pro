import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import {
  LucideAngularModule,
  CarFront,
  TriangleAlert,
  Gauge,
  Radio,
  Zap,
  Shield,
  ShieldAlert
} from 'lucide-angular';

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
  imports: [CommonModule, RevealDirective, LucideAngularModule],
  templateUrl: './map.component.html',
  styleUrl: './map.component.scss'
})
export class MapComponent {
  readonly radioIcon = Radio;
  readonly zapIcon = Zap;
  readonly shieldIcon = Shield;
  readonly protocolIcon = ShieldAlert;

  activeNode = signal<number>(1);

  nodes = signal<Record<number, MapNodeData>>({
    1: {
      id: 1,
      title: 'Vehículo detenido',
      titleHint: 'Auto detenido en el carril',
      status: 'RIESGO CRÍTICO',
      colorClass: 'status-critical',
      description:
        'Se detectó un vehículo detenido en el carril central de I-95 North, oculto tras una curva. Averty emite una alarma localizada a todos los conductores que se aproximan.',
      radius: '1.2 millas',
      latency: '24 ms',
      confidence: '99%',
      protocol:
        'Pantalla en rojo con flash visual. Sirena audible. Se recomienda reducir velocidad y cambiar de carril de inmediato.',
      icon: CarFront,
      label: 'Riesgo de colisión'
    },
    2: {
      id: 2,
      title: 'Zona de reducción',
      titleHint: 'Tráfico frenando adelante',
      status: 'ALERTA DE PRECAUCIÓN',
      colorClass: 'status-warning',
      description:
        'Se detectó una desaceleración fuerte a 800 metros. Averty analiza la caída de velocidad y avisa a los conductores antes de llegar a la cola.',
      radius: '0.8 millas',
      latency: '36 ms',
      confidence: '96%',
      protocol:
        'Banner amarillo de advertencia. Chime suave para llamar la atención. Prepárate para frenar con anticipación.',
      icon: Gauge,
      label: 'Zona de reducción'
    },
    3: {
      id: 3,
      title: 'Tráfico fluido',
      titleHint: 'Flujo normal en el segmento',
      status: 'VÍA DESPEJADA',
      colorClass: 'status-safe',
      description:
        'Los vehículos Averty reportan perfiles de velocidad normales (55–70 mph) en este sector. La vía está libre de cuellos de botella o incidentes inmediatos.',
      radius: 'Global',
      latency: '12 ms',
      confidence: '100%',
      protocol:
        'Indicador verde de tranquilidad. El sistema corre en segundo plano para cuidar batería y carga cognitiva.',
      icon: CarFront,
      label: 'Tráfico fluido'
    }
  });

  setActiveNode(id: number) {
    this.activeNode.set(id);
  }

  getActiveNodeData(): MapNodeData {
    return this.nodes()[this.activeNode()];
  }
}
