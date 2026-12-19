import React from 'react';
import {
  Activity,
  ArrowLeftRight,
  AudioWaveform,
  BarChart3,
  Calculator,
  CalendarCheck2,
  Clock,
  CloudRain,
  Combine,
  Cpu,
  Disc3,
  FileCheck,
  Gauge,
  GitCompareArrows,
  Guitar,
  HardDrive,
  Hourglass,
  KeyRound,
  ListMusic,
  Mic,
  Minimize2,
  Music2,
  Music4,
  Piano,
  Radio,
  RefreshCw,
  Scissors,
  Sliders,
  Sparkles,
  Speaker,
  Timer,
  Volume2,
  VolumeX,
  Waves,
} from 'lucide-react';
import { ToolIconName } from '../data/tools';
import { MusicCategory } from '../data/categories';

export function ToolIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: ToolIconName;
  className?: string;
}) {
  switch (name) {
    case 'Activity': return <Activity className={className} aria-hidden="true" />;
    case 'Gauge': return <Gauge className={className} aria-hidden="true" />;
    case 'Clock': return <Clock className={className} aria-hidden="true" />;
    case 'KeyRound': return <KeyRound className={className} aria-hidden="true" />;
    case 'Waves': return <Waves className={className} aria-hidden="true" />;
    case 'GitCompareArrows': return <GitCompareArrows className={className} aria-hidden="true" />;
    case 'RefreshCw': return <RefreshCw className={className} aria-hidden="true" />;
    case 'Music4': return <Music4 className={className} aria-hidden="true" />;
    case 'Hourglass': return <Hourglass className={className} aria-hidden="true" />;
    case 'HardDrive': return <HardDrive className={className} aria-hidden="true" />;
    case 'Scissors': return <Scissors className={className} aria-hidden="true" />;
    case 'Combine': return <Combine className={className} aria-hidden="true" />;
    case 'Volume2': return <Volume2 className={className} aria-hidden="true" />;
    case 'Sliders': return <Sliders className={className} aria-hidden="true" />;
    case 'FileCheck': return <FileCheck className={className} aria-hidden="true" />;
    case 'BarChart3': return <BarChart3 className={className} aria-hidden="true" />;
    case 'AudioWaveform': return <AudioWaveform className={className} aria-hidden="true" />;
    case 'Sparkles': return <Sparkles className={className} aria-hidden="true" />;
    case 'ListMusic': return <ListMusic className={className} aria-hidden="true" />;
    case 'ArrowLeftRight': return <ArrowLeftRight className={className} aria-hidden="true" />;
    case 'Guitar': return <Guitar className={className} aria-hidden="true" />;
    case 'Mic': return <Mic className={className} aria-hidden="true" />;
    case 'Radio': return <Radio className={className} aria-hidden="true" />;
    case 'VolumeX': return <VolumeX className={className} aria-hidden="true" />;
    case 'CloudRain': return <CloudRain className={className} aria-hidden="true" />;
    case 'Calculator': return <Calculator className={className} aria-hidden="true" />;
    case 'Speaker': return <Speaker className={className} aria-hidden="true" />;
    case 'Cpu': return <Cpu className={className} aria-hidden="true" />;
    case 'Disc3': return <Disc3 className={className} aria-hidden="true" />;
    case 'Minimize2': return <Minimize2 className={className} aria-hidden="true" />;
    default: return <Music2 className={className} aria-hidden="true" />;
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
    case 'Scissors': return <Scissors className={className} aria-hidden="true" />;
    case 'BarChart3': return <BarChart3 className={className} aria-hidden="true" />;
    case 'Music2': return <Music2 className={className} aria-hidden="true" />;
    case 'Mic': return <Mic className={className} aria-hidden="true" />;
    case 'Gauge': return <Gauge className={className} aria-hidden="true" />;
    case 'Timer': return <Timer className={className} aria-hidden="true" />;
    case 'Sliders': return <Sliders className={className} aria-hidden="true" />;
    case 'Disc3': return <Disc3 className={className} aria-hidden="true" />;
    case 'CalendarCheck2': return <CalendarCheck2 className={className} aria-hidden="true" />;
    case 'Piano': return <Piano className={className} aria-hidden="true" />;
    default: return <Music2 className={className} aria-hidden="true" />;
  }
}
