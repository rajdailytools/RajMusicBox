import { CategorySlug, CATEGORIES } from './categories';
import { CATALOG_TOOLS, getToolBySlug, ToolDefinition, ToolSlug } from './tools';
import { NeonVariant } from '../components/Circular3DIcon';

/**
 * Exact tool mapping for each of the 15 final approved categories (zero duplicates within any category).
 */
export const CATEGORY_TOOL_SLUGS: Record<string, ToolSlug[]> = {
  'audio-editing-tools': [
    'audio-trimmer',
    'audio-cutter',
    'audio-fade-tool',
    'audio-silence-remover',
    'audio-speed-changer',
    'audio-pitch-changer',
    'audio-reverse-tool',
    'audio-normalizer',
  ],
  'audio-converter-tools': [
    'audio-converter',
    'sample-rate-converter',
    'audio-channel-converter',
    'audio-format-checker',
    'audio-sample-rate-calculator',
    'audio-bitrate-calculator',
  ],
  'mp3-audio-cutter-tools': [
    'audio-cutter',
    'audio-trimmer',
    'audio-silence-remover',
    'silence-detector',
    'audio-fade-tool',
  ],
  'audio-merger-joiner-tools': [
    'audio-merger',
    'audio-channel-converter',
    'sample-rate-converter',
    'playlist-duration-calculator',
    'audio-fade-tool',
  ],
  'audio-compressor-tools': [
    'audio-compressor',
    'audio-normalizer',
    'audio-bitrate-calculator',
    'audio-sample-rate-calculator',
    'audio-volume-changer',
  ],
  'volume-sound-enhancement-tools': [
    'audio-volume-changer',
    'audio-normalizer',
    'audio-compressor',
    'audio-fade-tool',
    'audio-noise-level-analyzer',
    'audio-silence-remover',
  ],
  'audio-recording-tools': [
    'online-voice-recorder',
    'microphone-test',
    'audio-noise-level-analyzer',
    'white-noise-generator',
    'tone-generator',
    'audio-normalizer',
  ],
  'music-player-playlist-tools': [
    'playlist-duration-calculator',
    'song-duration-calculator',
    'audio-speed-calculator',
    'lyrics-formatter',
    'audio-speed-changer',
    'audio-metadata-viewer',
  ],
  'music-creation-composition-tools': [
    'chord-progression-generator',
    'chord-finder',
    'chord-transposer',
    'music-key-calculator',
    'lyrics-formatter',
    'sound-wave-generator',
    'tone-generator',
    'musical-interval-calculator',
  ],
  'music-tempo-bpm-tools': [
    'bpm-finder',
    'bpm-counter',
    'song-duration-calculator',
    'audio-speed-calculator',
    'frequency-to-note',
    'metronome',
    'tempo-converter',
    'note-duration-calculator',
  ],
  'audio-frequency-spectrum-tools': [
    'audio-spectrum-analyzer',
    'music-frequency-analyzer',
    'frequency-to-note',
    'sound-wave-generator',
    'tone-generator',
    'white-noise-generator',
    'audio-waveform-visualizer',
  ],
  'audio-trimmer-extractor-tools': [
    'audio-trimmer',
    'audio-silence-remover',
    'audio-cutter',
    'audio-fade-tool',
    'silence-detector',
    'audio-channel-converter',
  ],
  'audio-format-metadata-tools': [
    'audio-metadata-viewer',
    'audio-format-checker',
    'audio-bitrate-calculator',
    'audio-sample-rate-calculator',
    'audio-converter',
    'sample-rate-converter',
  ],
  'music-practice-learning-tools': [
    'practice-time-tracker',
    'metronome',
    'guitar-tuning-reference',
    'music-key-calculator',
    'chord-finder',
    'chord-transposer',
    'musical-interval-calculator',
    'lyrics-formatter',
  ],
  'audio-analysis-utility-tools': [
    'bpm-finder',
    'key-finder',
    'silence-detector',
    'audio-noise-level-analyzer',
    'audio-waveform-visualizer',
    'audio-spectrum-analyzer',
    'music-frequency-analyzer',
    'audio-metadata-viewer',
  ],
};

/** Returns unique resolved tools belonging to a given category (supports both 15 new and legacy slugs). */
export function getResolvedCategoryTools(slug: CategorySlug): ToolDefinition[] {
  const mapped = CATEGORY_TOOL_SLUGS[slug];
  if (mapped && mapped.length > 0) {
    const seen = new Set<string>();
    const list: ToolDefinition[] = [];
    for (const toolSlug of mapped) {
      if (seen.has(toolSlug)) continue;
      seen.add(toolSlug);
      const found = getToolBySlug(toolSlug);
      if (found) list.push(found);
    }
    return list;
  }

  // Fallback for legacy category URLs
  if (slug === 'audio-editing') return getResolvedCategoryTools('audio-editing-tools');
  if (slug === 'music-analysis') return getResolvedCategoryTools('audio-analysis-utility-tools');
  if (slug === 'music-theory') return getResolvedCategoryTools('music-creation-composition-tools');
  if (slug === 'recording-and-sound') return getResolvedCategoryTools('audio-recording-tools');
  if (slug === 'music-productivity') return getResolvedCategoryTools('music-player-playlist-tools');
  if (slug === 'tempo-and-rhythm') return getResolvedCategoryTools('music-tempo-bpm-tools');
  if (slug === 'audio-engineering') return getResolvedCategoryTools('audio-frequency-spectrum-tools');
  if (slug === 'music-production') return getResolvedCategoryTools('audio-converter-tools');
  if (slug === 'music-practice') return getResolvedCategoryTools('music-practice-learning-tools');
  if (slug === 'guitar-and-piano') return getResolvedCategoryTools('music-practice-learning-tools');

  return CATALOG_TOOLS.filter((t) => t.category === slug || t.secondaryCategories.includes(slug));
}

export function getCategoryToolCount(slug: CategorySlug): number {
  return getResolvedCategoryTools(slug).length;
}

const TOOL_ACCENT_OVERRIDES: Partial<Record<ToolSlug, NeonVariant>> = {
  'audio-converter': 'emerald',
  'audio-cutter': 'orange',
  'audio-merger': 'pink',
  'audio-volume-changer': 'emerald',
  'bpm-finder': 'orange',
  'bpm-counter': 'orange',
  'lyrics-formatter': 'pink',
  'audio-trimmer': 'emerald',
  'audio-fade-tool': 'cyan',
  'audio-silence-remover': 'orange',
  'audio-pitch-changer': 'pink',
  'audio-reverse-tool': 'cyan',
  'audio-normalizer': 'emerald',
  'audio-metadata-viewer': 'purple',
  'audio-speed-calculator': 'orange',
  'audio-compressor': 'purple',
  'key-finder': 'cyan',
  'online-voice-recorder': 'pink',
  'microphone-test': 'cyan',
  'chord-progression-generator': 'orange',
  'metronome': 'emerald',
};

export function getToolNeonVariant(slug: ToolSlug, index = 0): NeonVariant {
  const preset = TOOL_ACCENT_OVERRIDES[slug];
  if (preset) return preset;
  const order: NeonVariant[] = ['emerald', 'orange', 'pink', 'cyan', 'purple'];
  return order[Math.abs(index) % order.length];
}

export function findPrimaryCategoryForTool(tool: ToolDefinition) {
  const direct = CATEGORIES.find((c) => c.slug === tool.category);
  if (direct) return direct;
  const mappedCat = CATEGORIES.find((c) => CATEGORY_TOOL_SLUGS[c.slug]?.includes(tool.slug));
  return mappedCat ?? CATEGORIES[0];
}
