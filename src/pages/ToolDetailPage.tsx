import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getToolBySlug, ToolSlug } from '../data/tools';
import { ToolPageLayout } from '../components/ToolPageLayout';
import { BpmCounterTool } from '../tools/BpmCounterTool';
import { MetronomeTool } from '../tools/MetronomeTool';
import { SongDurationTool } from '../tools/SongDurationTool';
import { MusicKeyTool } from '../tools/MusicKeyTool';
import { FrequencyToNoteTool } from '../tools/FrequencyToNoteTool';
import { MusicalIntervalTool } from '../tools/MusicalIntervalTool';
import { TempoConverterTool } from '../tools/TempoConverterTool';
import { NoteDurationTool } from '../tools/NoteDurationTool';
import { PracticeTimeTrackerTool } from '../tools/PracticeTimeTrackerTool';
import { AudioSampleRateTool } from '../tools/AudioSampleRateTool';

function renderToolWidget(slug: ToolSlug) {
  switch (slug) {
    case 'bpm-counter':
      return <BpmCounterTool />;
    case 'metronome':
      return <MetronomeTool />;
    case 'song-duration-calculator':
      return <SongDurationTool />;
    case 'music-key-calculator':
      return <MusicKeyTool />;
    case 'frequency-to-note':
      return <FrequencyToNoteTool />;
    case 'musical-interval-calculator':
      return <MusicalIntervalTool />;
    case 'tempo-converter':
      return <TempoConverterTool />;
    case 'note-duration-calculator':
      return <NoteDurationTool />;
    case 'practice-time-tracker':
      return <PracticeTimeTrackerTool />;
    case 'audio-sample-rate-calculator':
      return <AudioSampleRateTool />;
    default:
      return null;
  }
}

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;

  if (!tool) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#171717] dark:text-[#F5F5F7]">Tool not found</h1>
        <p className="mt-2 text-sm text-[#525252] dark:text-[#A1A1AA]">
          We couldn&apos;t locate that music utility. Browse all 10 active tools on RajMusicBox.
        </p>
        <Link
          to="/tools"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold hover:bg-[#6D28D9] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Explore All Tools</span>
        </Link>
      </div>
    );
  }

  return <ToolPageLayout tool={tool}>{renderToolWidget(tool.slug)}</ToolPageLayout>;
}
