import React, { Suspense, lazy } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { CATALOG_TOOLS, getToolBySlug, ToolSlug } from '../data/tools';
import { ToolPageLayout } from '../components/ToolPageLayout';

// Code-split every interactive tool widget so initial homepage load stays fast
const AudioConverterTool = lazy(() => import('../tools/AudioConverterTool').then((m) => ({ default: m.AudioConverterTool })));
const AudioCutterTool = lazy(() => import('../tools/AudioCutterTool').then((m) => ({ default: m.AudioCutterTool })));
const AudioTrimmerTool = lazy(() => import('../tools/AudioTrimmerTool').then((m) => ({ default: m.AudioTrimmerTool })));
const AudioMergerTool = lazy(() => import('../tools/AudioMergerTool').then((m) => ({ default: m.AudioMergerTool })));
const AudioSpeedChangerTool = lazy(() => import('../tools/AudioSpeedChangerTool').then((m) => ({ default: m.AudioSpeedChangerTool })));
const AudioVolumeChangerTool = lazy(() => import('../tools/AudioVolumeChangerTool').then((m) => ({ default: m.AudioVolumeChangerTool })));
const AudioCompressorTool = lazy(() => import('../tools/AudioCompressorTool').then((m) => ({ default: m.AudioCompressorTool })));
const AudioFormatCheckerTool = lazy(() => import('../tools/AudioFormatCheckerTool').then((m) => ({ default: m.AudioFormatCheckerTool })));

const BpmFinderTool = lazy(() => import('../tools/BpmFinderTool').then((m) => ({ default: m.BpmFinderTool })));
const BpmCounterTool = lazy(() => import('../tools/BpmCounterTool').then((m) => ({ default: m.BpmCounterTool })));
const KeyFinderTool = lazy(() => import('../tools/KeyFinderTool').then((m) => ({ default: m.KeyFinderTool })));
const MusicFrequencyAnalyzerTool = lazy(() => import('../tools/MusicFrequencyAnalyzerTool').then((m) => ({ default: m.MusicFrequencyAnalyzerTool })));
const AudioWaveformVisualizerTool = lazy(() => import('../tools/AudioWaveformVisualizerTool').then((m) => ({ default: m.AudioWaveformVisualizerTool })));
const AudioSpectrumAnalyzerTool = lazy(() => import('../tools/AudioSpectrumAnalyzerTool').then((m) => ({ default: m.AudioSpectrumAnalyzerTool })));
const SongDurationTool = lazy(() => import('../tools/SongDurationTool').then((m) => ({ default: m.SongDurationTool })));
const SilenceDetectorTool = lazy(() => import('../tools/SilenceDetectorTool').then((m) => ({ default: m.SilenceDetectorTool })));

const ChordProgressionGeneratorTool = lazy(() => import('../tools/ChordProgressionGeneratorTool').then((m) => ({ default: m.ChordProgressionGeneratorTool })));
const MusicKeyTool = lazy(() => import('../tools/MusicKeyTool').then((m) => ({ default: m.MusicKeyTool })));
const ChordFinderTool = lazy(() => import('../tools/ChordFinderTool').then((m) => ({ default: m.ChordFinderTool })));
const ChordTransposerTool = lazy(() => import('../tools/ChordTransposerTool').then((m) => ({ default: m.ChordTransposerTool })));
const GuitarTuningReferenceTool = lazy(() => import('../tools/GuitarTuningReferenceTool').then((m) => ({ default: m.GuitarTuningReferenceTool })));
const MetronomeTool = lazy(() => import('../tools/MetronomeTool').then((m) => ({ default: m.MetronomeTool })));
const FrequencyToNoteTool = lazy(() => import('../tools/FrequencyToNoteTool').then((m) => ({ default: m.FrequencyToNoteTool })));
const MusicalIntervalTool = lazy(() => import('../tools/MusicalIntervalTool').then((m) => ({ default: m.MusicalIntervalTool })));

const OnlineVoiceRecorderTool = lazy(() => import('../tools/OnlineVoiceRecorderTool').then((m) => ({ default: m.OnlineVoiceRecorderTool })));
const MicrophoneTestTool = lazy(() => import('../tools/MicrophoneTestTool').then((m) => ({ default: m.MicrophoneTestTool })));
const AudioNoiseLevelAnalyzerTool = lazy(() => import('../tools/AudioNoiseLevelAnalyzerTool').then((m) => ({ default: m.AudioNoiseLevelAnalyzerTool })));
const SoundWaveGeneratorTool = lazy(() => import('../tools/SoundWaveGeneratorTool').then((m) => ({ default: m.SoundWaveGeneratorTool })));
const ToneGeneratorTool = lazy(() => import('../tools/ToneGeneratorTool').then((m) => ({ default: m.ToneGeneratorTool })));
const WhiteNoiseGeneratorTool = lazy(() => import('../tools/WhiteNoiseGeneratorTool').then((m) => ({ default: m.WhiteNoiseGeneratorTool })));

const PlaylistDurationTool = lazy(() => import('../tools/PlaylistDurationTool').then((m) => ({ default: m.PlaylistDurationTool })));
const PracticeTimeTrackerTool = lazy(() => import('../tools/PracticeTimeTrackerTool').then((m) => ({ default: m.PracticeTimeTrackerTool })));
const AudioSampleRateTool = lazy(() => import('../tools/AudioSampleRateTool').then((m) => ({ default: m.AudioSampleRateTool })));
const AudioBitrateCalculatorTool = lazy(() => import('../tools/AudioBitrateCalculatorTool').then((m) => ({ default: m.AudioBitrateCalculatorTool })));
const SampleRateConverterTool = lazy(() => import('../tools/SampleRateConverterTool').then((m) => ({ default: m.SampleRateConverterTool })));
const AudioChannelConverterTool = lazy(() => import('../tools/AudioChannelConverterTool').then((m) => ({ default: m.AudioChannelConverterTool })));

// Newly added 8 real browser-local tools
const LyricsFormatterTool = lazy(() => import('../tools/LyricsFormatterTool').then((m) => ({ default: m.LyricsFormatterTool })));
const AudioFadeTool = lazy(() => import('../tools/AudioFadeTool').then((m) => ({ default: m.AudioFadeTool })));
const AudioSilenceRemoverTool = lazy(() => import('../tools/AudioSilenceRemoverTool').then((m) => ({ default: m.AudioSilenceRemoverTool })));
const AudioPitchChangerTool = lazy(() => import('../tools/AudioPitchChangerTool').then((m) => ({ default: m.AudioPitchChangerTool })));
const AudioReverseTool = lazy(() => import('../tools/AudioReverseTool').then((m) => ({ default: m.AudioReverseTool })));
const AudioNormalizerTool = lazy(() => import('../tools/AudioNormalizerTool').then((m) => ({ default: m.AudioNormalizerTool })));
const AudioMetadataViewerTool = lazy(() => import('../tools/AudioMetadataViewerTool').then((m) => ({ default: m.AudioMetadataViewerTool })));
const AudioSpeedCalculatorTool = lazy(() => import('../tools/AudioSpeedCalculatorTool').then((m) => ({ default: m.AudioSpeedCalculatorTool })));

// Preserved legacy routes
const TempoConverterTool = lazy(() => import('../tools/TempoConverterTool').then((m) => ({ default: m.TempoConverterTool })));
const NoteDurationTool = lazy(() => import('../tools/NoteDurationTool').then((m) => ({ default: m.NoteDurationTool })));

function renderToolWidget(slug: ToolSlug) {
  switch (slug) {
    case 'audio-converter': return <AudioConverterTool />;
    case 'audio-cutter': return <AudioCutterTool />;
    case 'audio-trimmer': return <AudioTrimmerTool />;
    case 'audio-merger': return <AudioMergerTool />;
    case 'audio-speed-changer': return <AudioSpeedChangerTool />;
    case 'audio-volume-changer': return <AudioVolumeChangerTool />;
    case 'audio-compressor': return <AudioCompressorTool />;
    case 'audio-format-checker': return <AudioFormatCheckerTool />;
    case 'bpm-finder': return <BpmFinderTool />;
    case 'bpm-counter': return <BpmCounterTool />;
    case 'key-finder': return <KeyFinderTool />;
    case 'music-frequency-analyzer': return <MusicFrequencyAnalyzerTool />;
    case 'audio-waveform-visualizer': return <AudioWaveformVisualizerTool />;
    case 'audio-spectrum-analyzer': return <AudioSpectrumAnalyzerTool />;
    case 'song-duration-calculator': return <SongDurationTool />;
    case 'silence-detector': return <SilenceDetectorTool />;
    case 'chord-progression-generator': return <ChordProgressionGeneratorTool />;
    case 'music-key-calculator': return <MusicKeyTool />;
    case 'chord-finder': return <ChordFinderTool />;
    case 'chord-transposer': return <ChordTransposerTool />;
    case 'guitar-tuning-reference': return <GuitarTuningReferenceTool />;
    case 'metronome': return <MetronomeTool />;
    case 'frequency-to-note': return <FrequencyToNoteTool />;
    case 'musical-interval-calculator': return <MusicalIntervalTool />;
    case 'online-voice-recorder': return <OnlineVoiceRecorderTool />;
    case 'microphone-test': return <MicrophoneTestTool />;
    case 'audio-noise-level-analyzer': return <AudioNoiseLevelAnalyzerTool />;
    case 'sound-wave-generator': return <SoundWaveGeneratorTool />;
    case 'tone-generator': return <ToneGeneratorTool />;
    case 'white-noise-generator': return <WhiteNoiseGeneratorTool />;
    case 'playlist-duration-calculator': return <PlaylistDurationTool />;
    case 'practice-time-tracker': return <PracticeTimeTrackerTool />;
    case 'audio-sample-rate-calculator': return <AudioSampleRateTool />;
    case 'audio-bitrate-calculator': return <AudioBitrateCalculatorTool />;
    case 'sample-rate-converter': return <SampleRateConverterTool />;
    case 'audio-channel-converter': return <AudioChannelConverterTool />;
    case 'lyrics-formatter': return <LyricsFormatterTool />;
    case 'audio-fade-tool': return <AudioFadeTool />;
    case 'audio-silence-remover': return <AudioSilenceRemoverTool />;
    case 'audio-pitch-changer': return <AudioPitchChangerTool />;
    case 'audio-reverse-tool': return <AudioReverseTool />;
    case 'audio-normalizer': return <AudioNormalizerTool />;
    case 'audio-metadata-viewer': return <AudioMetadataViewerTool />;
    case 'audio-speed-calculator': return <AudioSpeedCalculatorTool />;
    case 'tempo-converter': return <TempoConverterTool />;
    case 'note-duration-calculator': return <NoteDurationTool />;
    default: return null;
  }
}

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;

  if (!tool) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#002420] dark:text-white">Tool not found</h1>
        <p className="mt-2 text-sm text-[#1B544B] dark:text-[#D8F5EE]">
          We couldn&apos;t locate that music utility. Browse all {CATALOG_TOOLS.length} free music &amp; audio tools on RajMusicBox.
        </p>
        <Link
          to="/tools"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Explore All Tools</span>
        </Link>
      </div>
    );
  }

  return (
    <ToolPageLayout tool={tool}>
      <Suspense
        fallback={
          <div className="py-16 flex flex-col items-center justify-center gap-3 text-sm text-[#1B544B] dark:text-[#D8F5EE]">
            <span className="w-7 h-7 rounded-full border-2 border-[#00F5A0] border-t-transparent animate-spin" />
            <span>Loading {tool.name}...</span>
          </div>
        }
      >
        {renderToolWidget(tool.slug)}
      </Suspense>
    </ToolPageLayout>
  );
}
