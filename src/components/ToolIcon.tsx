import React from 'react';
import {
  Activity,
  CalendarCheck2,
  Clock,
  Disc3,
  Gauge,
  GitCompareArrows,
  HardDrive,
  Hourglass,
  KeyRound,
  Music2,
  Music4,
  Piano,
  RefreshCw,
  Sliders,
  Timer,
  Waves,
} from 'lucide-react';
import { ToolDefinition } from '../data/tools';
import { MusicCategory } from '../data/categories';

export function ToolIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolDefinition['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'Activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'Gauge':
      return <Gauge className={className} aria-hidden="true" />;
    case 'Clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'KeyRound':
      return <KeyRound className={className} aria-hidden="true" />;
    case 'Waves':
      return <Waves className={className} aria-hidden="true" />;
    case 'GitCompareArrows':
      return <GitCompareArrows className={className} aria-hidden="true" />;
    case 'RefreshCw':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'Music4':
      return <Music4 className={className} aria-hidden="true" />;
    case 'Hourglass':
      return <Hourglass className={className} aria-hidden="true" />;
    case 'HardDrive':
      return <HardDrive className={className} aria-hidden="true" />;
    default:
      return <Music2 className={className} aria-hidden="true" />;
  }
}

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: MusicCategory['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'Music2':
      return <Music2 className={className} aria-hidden="true" />;
    case 'Timer':
      return <Timer className={className} aria-hidden="true" />;
    case 'Sliders':
      return <Sliders className={className} aria-hidden="true" />;
    case 'Disc3':
      return <Disc3 className={className} aria-hidden="true" />;
    case 'CalendarCheck2':
      return <CalendarCheck2 className={className} aria-hidden="true" />;
    case 'Piano':
      return <Piano className={className} aria-hidden="true" />;
    default:
      return <Music2 className={className} aria-hidden="true" />;
  }
}
