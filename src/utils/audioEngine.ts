// Client-side Web Audio API & PCM DSP utilities for RajMusicBox.
// All audio processing happens locally in the user's browser—never uploaded to external servers.

export const MAX_AUDIO_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB safety ceiling for browser memory

export const ACCEPTED_AUDIO_EXTENSIONS = ['.mp3', '.wav', '.ogg', '.flac', '.aac', '.m4a', '.webm'];
export const ACCEPTED_AUDIO_MIME =
  'audio/mpeg,audio/mp3,audio/wav,audio/x-wav,audio/ogg,audio/flac,audio/aac,audio/mp4,audio/x-m4a,audio/webm,audio/*';

export interface ContainerInspection {
  detectedFormat: string;
  containerFamily: string;
  extension: string;
  mimeType: string;
  fileSizeBytes: number;
  headerHex: string;
  matchesExtension: boolean;
  notes: string;
}

export function getAudioContextCtor(): typeof AudioContext {
  const w = window as unknown as { AudioContext: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
  return w.AudioContext || w.webkitAudioContext!;
}

export function getOfflineAudioContextCtor(): typeof OfflineAudioContext {
  const w = window as unknown as {
    OfflineAudioContext: typeof OfflineAudioContext;
    webkitOfflineAudioContext?: typeof OfflineAudioContext;
  };
  return w.OfflineAudioContext || w.webkitOfflineAudioContext!;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1000) return `${Math.round(bytes)} B`;
  if (bytes < 1_000_000) return `${(bytes / 1000).toFixed(1)} KB`;
  if (bytes < 1_000_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  return `${(bytes / 1_000_000_000).toFixed(2)} GB`;
}

export function formatTimeMs(seconds: number): string {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const ms = Math.floor((safe - Math.floor(safe)) * 1000);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

export function formatTimeCompact(seconds: number): string {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = Math.floor(safe % 60);
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function replaceFileExt(filename: string, suffix: string, newExt: string): string {
  const base = filename.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 60) || 'audio';
  return `${base}${suffix}.${newExt}`;
}

export function validateAudioFile(file: File, maxBytes = MAX_AUDIO_FILE_SIZE_BYTES): string | null {
  if (!file) return 'No file selected.';
  if (file.size === 0) return 'The selected file is empty (0 bytes).';
  if (file.size > maxBytes) {
    return `File is too large (${formatBytes(file.size)}). Maximum allowed for browser processing is ${formatBytes(maxBytes)}.`;
  }
  const ext = file.name.toLowerCase().slice(file.name.lastIndexOf('.'));
  const hasAudioMime = file.type.startsWith('audio/') || file.type === 'video/webm' || file.type === 'video/mp4';
  const hasAudioExt = ACCEPTED_AUDIO_EXTENSIONS.includes(ext) || ext === '.aiff' || ext === '.aif';
  if (!hasAudioMime && !hasAudioExt) {
    return `Unsupported file type (${file.type || ext || 'unknown'}). Upload a standard audio file such as WAV, MP3, OGG, FLAC, M4A, AAC, or WebM.`;
  }
  return null;
}

export async function inspectAudioContainer(file: File): Promise<ContainerInspection> {
  const headerBuf = await file.slice(0, 16).arrayBuffer();
  const bytes = new Uint8Array(headerBuf);
  const headerHex = Array.from(bytes.slice(0, 12))
    .map((b) => b.toString(16).padStart(2, '0').toUpperCase())
    .join(' ');
  const ascii = (start: number, len: number) =>
    String.fromCharCode(...Array.from(bytes.slice(start, start + len)));

  const ext = (file.name.includes('.') ? file.name.slice(file.name.lastIndexOf('.')) : '').toLowerCase();

  let detectedFormat = 'Unknown / Unrecognized';
  let containerFamily = 'Unverified';
  let expectedExts: string[] = [];
  let notes = 'Header signature did not match common audio magic bytes. Browser decoding may still succeed or report an error.';

  if (ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WAVE') {
    detectedFormat = 'WAV (RIFF WAVE)';
    containerFamily = 'Uncompressed / PCM RIFF';
    expectedExts = ['.wav', '.wave'];
    notes = 'Standard Microsoft/IBM RIFF WAVE container header detected.';
  } else if (ascii(0, 4) === 'fLaC') {
    detectedFormat = 'FLAC';
    containerFamily = 'Free Lossless Audio Codec';
    expectedExts = ['.flac'];
    notes = 'Native lossless FLAC stream signature detected.';
  } else if (ascii(0, 4) === 'OggS') {
    detectedFormat = 'OGG Container';
    containerFamily = 'Xiph Ogg (Vorbis / Opus / FLAC)';
    expectedExts = ['.ogg', '.oga', '.opus'];
    notes = 'Ogg encapsulation header detected. Commonly wraps Vorbis or Opus audio.';
  } else if (ascii(0, 3) === 'ID3' || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0 && (bytes[1] & 0x06) !== 0x00)) {
    const isAdtsAac = bytes[0] === 0xff && (bytes[1] & 0xf6) === 0xf0;
    if (isAdtsAac && (ext === '.aac' || bytes[0] === 0xff)) {
      detectedFormat = 'AAC (ADTS Stream)';
      containerFamily = 'MPEG-2/4 ADTS';
      expectedExts = ['.aac'];
      notes = 'ADTS syncword detected for raw AAC stream.';
    } else {
      detectedFormat = ascii(0, 3) === 'ID3' ? 'MP3 (with ID3 tag)' : 'MP3 (MPEG Audio Frame)';
      containerFamily = 'MPEG-1/2 Audio Layer III';
      expectedExts = ['.mp3'];
      notes = ascii(0, 3) === 'ID3'
        ? 'ID3 metadata header detected at start of file (standard for MP3).'
        : 'MPEG audio frame sync bits detected.';
    }
  } else if (ascii(4, 4) === 'ftyp') {
    const brand = ascii(8, 4).trim();
    detectedFormat = `M4A / MP4 (${brand || 'ISO BMFF'})`;
    containerFamily = 'ISO Base Media (AAC / ALAC)';
    expectedExts = ['.m4a', '.mp4', '.alac', '.aac'];
    notes = `ISO BMFF ftyp box detected (brand: "${brand || 'unknown'}"). Typically carries AAC or ALAC audio.`;
  } else if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) {
    detectedFormat = 'WebM / Matroska';
    containerFamily = 'EBML (Opus / Vorbis)';
    expectedExts = ['.webm', '.mka', '.mkv'];
    notes = 'EBML header detected (commonly used by browser MediaRecorder WebM audio).';
  } else if (ascii(0, 4) === 'FORM' && (ascii(8, 4) === 'AIFF' || ascii(8, 4) === 'AIFC')) {
    detectedFormat = 'AIFF / AIFC';
    containerFamily = 'Apple Interchange File Format';
    expectedExts = ['.aiff', '.aif', '.aifc'];
    notes = 'IFF AIFF uncompressed audio container header detected.';
  }

  return {
    detectedFormat,
    containerFamily,
    extension: ext || '(none)',
    mimeType: file.type || 'Not provided by browser',
    fileSizeBytes: file.size,
    headerHex,
    matchesExtension: expectedExts.length === 0 ? false : expectedExts.includes(ext),
    notes,
  };
}

export async function decodeAudioFile(file: File): Promise<AudioBuffer> {
  const err = validateAudioFile(file);
  if (err) throw new Error(err);

  const arrayBuffer = await file.arrayBuffer();
  const Ctor = getAudioContextCtor();
  if (!Ctor) throw new Error('Your browser does not support the Web Audio API.');

  const ctx = new Ctor();
  try {
    // Copy buffer defensively so some Safari/Chromium versions handle repeated reads safely
    const copy = arrayBuffer.slice(0);
    const decoded = await ctx.decodeAudioData(copy);
    return decoded;
  } catch {
    throw new Error(
      'Unable to decode this audio file in your browser. It may be corrupted, DRM-protected, or encoded in a format your browser does not natively decode.'
    );
  } finally {
    ctx.close().catch(() => {});
  }
}

export type WavBitDepth = 16 | 24 | 32;

/**
 * Encodes a Web Audio AudioBuffer into a true, standards-compliant RIFF/WAVE Blob.
 * Supports 16-bit PCM, 24-bit PCM, and 32-bit IEEE Float.
 */
export function audioBufferToWavBlob(buffer: AudioBuffer, bitDepth: WavBitDepth = 16): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const numFrames = buffer.length;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const totalSize = 44 + dataSize;
  const arrayBuffer = new ArrayBuffer(totalSize);
  const view = new DataView(arrayBuffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i++) {
      view.setUint8(offset + i, s.charCodeAt(i));
    }
  };

  // RIFF header
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, 'WAVE');

  // fmt chunk
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, bitDepth === 32 ? 3 : 1, true); // 3 = IEEE float, 1 = PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitDepth, true);

  // data chunk
  writeStr(36, 'data');
  view.setUint32(40, dataSize, true);

  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) {
    channels.push(buffer.getChannelData(c));
  }

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    for (let c = 0; c < numChannels; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      if (bitDepth === 16) {
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      } else if (bitDepth === 24) {
        const val = Math.round(s < 0 ? s * 0x800000 : s * 0x7fffff);
        view.setUint8(offset, val & 0xff);
        view.setUint8(offset + 1, (val >> 8) & 0xff);
        view.setUint8(offset + 2, (val >> 16) & 0xff);
        offset += 3;
      } else {
        view.setFloat32(offset, s, true);
        offset += 4;
      }
    }
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}

export function createAudioBuffer(
  numChannels: number,
  length: number,
  sampleRate: number
): AudioBuffer {
  const Ctor = getOfflineAudioContextCtor();
  const safeLen = Math.max(1, Math.floor(length));
  const ctx = new Ctor(numChannels, safeLen, sampleRate);
  return ctx.createBuffer(numChannels, safeLen, sampleRate);
}

/** Keeps only the audio between [startSec, endSec] with optional fade-in/out. */
export function sliceAudioBuffer(
  buffer: AudioBuffer,
  startSec: number,
  endSec: number,
  fadeInSec = 0,
  fadeOutSec = 0
): AudioBuffer {
  const sr = buffer.sampleRate;
  const startFrame = Math.max(0, Math.min(buffer.length - 1, Math.floor(startSec * sr)));
  const endFrame = Math.max(startFrame + 1, Math.min(buffer.length, Math.floor(endSec * sr)));
  const frameCount = endFrame - startFrame;
  const out = createAudioBuffer(buffer.numberOfChannels, frameCount, sr);
  const fadeInFrames = Math.min(frameCount, Math.floor(fadeInSec * sr));
  const fadeOutFrames = Math.min(frameCount, Math.floor(fadeOutSec * sr));

  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const src = buffer.getChannelData(c);
    const dst = out.getChannelData(c);
    for (let i = 0; i < frameCount; i++) {
      let sample = src[startFrame + i];
      if (fadeInFrames > 0 && i < fadeInFrames) {
        sample *= i / fadeInFrames;
      }
      if (fadeOutFrames > 0 && i >= frameCount - fadeOutFrames) {
        sample *= (frameCount - 1 - i) / fadeOutFrames;
      }
      dst[i] = sample;
    }
  }
  return out;
}

/** Removes the region [startSec, endSec] and joins before + after cleanly. */
export function cutOutAudioBuffer(
  buffer: AudioBuffer,
  startSec: number,
  endSec: number,
  crossfadeMs = 15
): AudioBuffer {
  const sr = buffer.sampleRate;
  const startFrame = Math.max(0, Math.min(buffer.length, Math.floor(startSec * sr)));
  const endFrame = Math.max(startFrame, Math.min(buffer.length, Math.floor(endSec * sr)));
  const newLen = Math.max(1, buffer.length - (endFrame - startFrame));
  const out = createAudioBuffer(buffer.numberOfChannels, newLen, sr);
  const xf = Math.min(Math.floor((crossfadeMs / 1000) * sr), startFrame, buffer.length - endFrame);

  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const src = buffer.getChannelData(c);
    const dst = out.getChannelData(c);
    for (let i = 0; i < startFrame; i++) {
      dst[i] = src[i];
    }
    const tailLen = buffer.length - endFrame;
    for (let i = 0; i < tailLen; i++) {
      const dstIdx = startFrame + i;
      if (i < xf && dstIdx - xf >= 0) {
        const t = i / xf;
        dst[dstIdx - xf] = dst[dstIdx - xf] * (1 - t) + src[endFrame + i] * t;
      }
      if (dstIdx < newLen) {
        dst[dstIdx] = src[endFrame + i];
      }
    }
  }
  return out;
}

/** Finds non-silent boundary frames for auto-trimming leading & trailing silence. */
export function findTrimBounds(buffer: AudioBuffer, thresholdDb = -42): { startSec: number; endSec: number } {
  const threshold = Math.pow(10, thresholdDb / 20);
  const numChannels = buffer.numberOfChannels;
  let first = buffer.length;
  let last = 0;

  for (let c = 0; c < numChannels; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < data.length; i++) {
      if (Math.abs(data[i]) >= threshold) {
        if (i < first) first = i;
        break;
      }
    }
    for (let i = data.length - 1; i >= 0; i--) {
      if (Math.abs(data[i]) >= threshold) {
        if (i > last) last = i;
        break;
      }
    }
  }

  if (first >= last) {
    return { startSec: 0, endSec: buffer.duration };
  }
  return {
    startSec: first / buffer.sampleRate,
    endSec: Math.min(buffer.duration, (last + 1) / buffer.sampleRate),
  };
}

export async function mergeAudioBuffers(
  buffers: AudioBuffer[],
  gapSec = 0,
  targetSampleRate?: number
): Promise<AudioBuffer> {
  if (buffers.length === 0) throw new Error('Upload at least two audio files to merge.');
  const sr = targetSampleRate ?? Math.max(...buffers.map((b) => b.sampleRate));
  const numChannels = Math.max(...buffers.map((b) => b.numberOfChannels), 1);

  const totalDuration =
    buffers.reduce((sum, b) => sum + b.duration, 0) + Math.max(0, buffers.length - 1) * gapSec;
  const totalFrames = Math.max(1, Math.ceil(totalDuration * sr));

  const OfflineCtor = getOfflineAudioContextCtor();
  const offline = new OfflineCtor(numChannels, totalFrames, sr);

  let cursor = 0;
  for (const buf of buffers) {
    const src = offline.createBufferSource();
    src.buffer = buf;
    src.connect(offline.destination);
    src.start(cursor);
    cursor += buf.duration + gapSec;
  }

  return offline.startRendering();
}

export async function changeSpeedBuffer(
  buffer: AudioBuffer,
  rate: number
): Promise<AudioBuffer> {
  const safeRate = Math.max(0.25, Math.min(4, rate));
  const targetLen = Math.max(1, Math.ceil(buffer.length / safeRate));
  const OfflineCtor = getOfflineAudioContextCtor();
  const offline = new OfflineCtor(buffer.numberOfChannels, targetLen, buffer.sampleRate);
  const src = offline.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = safeRate;
  src.connect(offline.destination);
  src.start(0);
  return offline.startRendering();
}

export function adjustVolumeBuffer(
  buffer: AudioBuffer,
  gainLinear: number,
  softLimit = true
): { buffer: AudioBuffer; peakBefore: number; peakAfter: number; clippedSamples: number } {
  const out = createAudioBuffer(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
  let peakBefore = 0;
  let peakAfter = 0;
  let clippedSamples = 0;

  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const src = buffer.getChannelData(c);
    const dst = out.getChannelData(c);
    for (let i = 0; i < src.length; i++) {
      const absIn = Math.abs(src[i]);
      if (absIn > peakBefore) peakBefore = absIn;
      let val = src[i] * gainLinear;
      if (Math.abs(val) > 1) {
        clippedSamples++;
        val = softLimit ? Math.tanh(val) : Math.max(-1, Math.min(1, val));
      }
      if (Math.abs(val) > peakAfter) peakAfter = Math.abs(val);
      dst[i] = val;
    }
  }
  return { buffer: out, peakBefore, peakAfter, clippedSamples };
}

export function measurePeakAndRms(buffer: AudioBuffer): { peakLinear: number; rmsLinear: number; peakDb: number; rmsDb: number } {
  let peak = 0;
  let sumSq = 0;
  let totalSamples = 0;
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    const d = buffer.getChannelData(c);
    for (let i = 0; i < d.length; i++) {
      const v = d[i];
      const abs = Math.abs(v);
      if (abs > peak) peak = abs;
      sumSq += v * v;
    }
    totalSamples += d.length;
  }
  const rms = totalSamples > 0 ? Math.sqrt(sumSq / totalSamples) : 0;
  const toDb = (lin: number) => (lin > 1e-7 ? 20 * Math.log10(lin) : -120);
  return { peakLinear: peak, rmsLinear: rms, peakDb: toDb(peak), rmsDb: toDb(rms) };
}

export interface CompressorParams {
  threshold: number; // -100 to 0 dB
  knee: number; // 0 to 40 dB
  ratio: number; // 1 to 20
  attack: number; // 0 to 1 s
  release: number; // 0.01 to 1 s
  makeupGainDb: number; // 0 to 24 dB
}

export async function compressAudioBuffer(
  buffer: AudioBuffer,
  params: CompressorParams
): Promise<AudioBuffer> {
  const OfflineCtor = getOfflineAudioContextCtor();
  const offline = new OfflineCtor(buffer.numberOfChannels, buffer.length, buffer.sampleRate);

  const src = offline.createBufferSource();
  src.buffer = buffer;

  const comp = offline.createDynamicsCompressor();
  comp.threshold.value = params.threshold;
  comp.knee.value = params.knee;
  comp.ratio.value = params.ratio;
  comp.attack.value = params.attack;
  comp.release.value = params.release;

  const makeup = offline.createGain();
  makeup.gain.value = Math.pow(10, params.makeupGainDb / 20);

  src.connect(comp);
  comp.connect(makeup);
  makeup.connect(offline.destination);
  src.start(0);

  return offline.startRendering();
}

export async function resampleAudioBuffer(
  buffer: AudioBuffer,
  targetSampleRate: number
): Promise<AudioBuffer> {
  const sr = Math.max(8000, Math.min(192000, Math.round(targetSampleRate)));
  const targetLen = Math.max(1, Math.ceil(buffer.duration * sr));
  const OfflineCtor = getOfflineAudioContextCtor();
  const offline = new OfflineCtor(buffer.numberOfChannels, targetLen, sr);
  const src = offline.createBufferSource();
  src.buffer = buffer;
  src.connect(offline.destination);
  src.start(0);
  return offline.startRendering();
}

export type ChannelConversionMode =
  | 'stereo-to-mono-avg'
  | 'stereo-to-mono-left'
  | 'stereo-to-mono-right'
  | 'stereo-side-diff'
  | 'mono-to-stereo-dual'
  | 'swap-lr';

export function convertChannelsBuffer(
  buffer: AudioBuffer,
  mode: ChannelConversionMode,
  pan = 0 // -1 (L) to +1 (R) for mono-to-stereo
): AudioBuffer {
  const sr = buffer.sampleRate;
  const len = buffer.length;
  const left = buffer.getChannelData(0);
  const right = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : left;

  if (mode === 'stereo-to-mono-avg' || mode === 'stereo-to-mono-left' || mode === 'stereo-to-mono-right' || mode === 'stereo-side-diff') {
    const out = createAudioBuffer(1, len, sr);
    const dst = out.getChannelData(0);
    for (let i = 0; i < len; i++) {
      if (mode === 'stereo-to-mono-avg') dst[i] = 0.5 * (left[i] + right[i]);
      else if (mode === 'stereo-to-mono-left') dst[i] = left[i];
      else if (mode === 'stereo-to-mono-right') dst[i] = right[i];
      else dst[i] = Math.max(-1, Math.min(1, 0.5 * (left[i] - right[i])));
    }
    return out;
  }

  const out = createAudioBuffer(2, len, sr);
  const outL = out.getChannelData(0);
  const outR = out.getChannelData(1);

  if (mode === 'swap-lr') {
    for (let i = 0; i < len; i++) {
      outL[i] = right[i];
      outR[i] = left[i];
    }
    return out;
  }

  // Equal-power pan law for mono-to-stereo
  const angle = ((Math.max(-1, Math.min(1, pan)) + 1) / 2) * (Math.PI / 2);
  const gL = Math.cos(angle);
  const gR = Math.sin(angle);
  for (let i = 0; i < len; i++) {
    const mono = buffer.numberOfChannels > 1 ? 0.5 * (left[i] + right[i]) : left[i];
    outL[i] = mono * gL * Math.SQRT2;
    outR[i] = mono * gR * Math.SQRT2;
  }
  return out;
}

/** Downmixes an AudioBuffer into mono Float32Array for analysis. */
export function getMonoSamples(buffer: AudioBuffer, maxSeconds = 90): { samples: Float32Array; sampleRate: number } {
  const maxFrames = Math.min(buffer.length, Math.floor(maxSeconds * buffer.sampleRate));
  const mono = new Float32Array(maxFrames);
  const ch = buffer.numberOfChannels;
  for (let c = 0; c < ch; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < maxFrames; i++) {
      mono[i] += data[i] / ch;
    }
  }
  return { samples: mono, sampleRate: buffer.sampleRate };
}

export interface BpmEstimateResult {
  bpm: number;
  confidence: number; // 0..1 normalized autocorrelation peak confidence
  candidates: { bpm: number; score: number }[];
  analyzedSeconds: number;
  isLowConfidence: boolean;
}

/**
 * Real onset-energy autocorrelation BPM estimator.
 * Returns null if audio is silent or too short (< 2.5 seconds).
 */
export function estimateBpmFromBuffer(buffer: AudioBuffer): BpmEstimateResult | null {
  if (buffer.duration < 2.5) return null;
  const { samples, sampleRate } = getMonoSamples(buffer, 60);

  // Check overall energy first
  let energySum = 0;
  for (let i = 0; i < samples.length; i++) energySum += samples[i] * samples[i];
  const rms = Math.sqrt(energySum / Math.max(1, samples.length));
  if (rms < 0.002) return null;

  // Envelope frame size (~10ms hop)
  const hop = Math.max(128, Math.floor(sampleRate * 0.01));
  const numFrames = Math.floor(samples.length / hop);
  if (numFrames < 100) return null;

  const env = new Float32Array(numFrames);
  for (let f = 0; f < numFrames; f++) {
    let sum = 0;
    const base = f * hop;
    for (let j = 0; j < hop; j++) {
      const s = samples[base + j];
      sum += s * s;
    }
    env[f] = Math.sqrt(sum / hop);
  }

  // First-order positive onset flux
  const onset = new Float32Array(numFrames);
  for (let f = 1; f < numFrames; f++) {
    const diff = env[f] - env[f - 1];
    onset[f] = diff > 0 ? diff : 0;
  }

  // Subtract mean for clean autocorrelation
  let mean = 0;
  for (let f = 0; f < numFrames; f++) mean += onset[f];
  mean /= numFrames;
  let variance = 0;
  for (let f = 0; f < numFrames; f++) {
    onset[f] -= mean;
    variance += onset[f] * onset[f];
  }
  if (variance < 1e-8) return null;

  const fps = sampleRate / hop;
  const minBpm = 60;
  const maxBpm = 200;
  const minLag = Math.floor((60 / maxBpm) * fps);
  const maxLag = Math.ceil((60 / minBpm) * fps);

  const scores: { bpm: number; score: number; lag: number }[] = [];
  for (let lag = minLag; lag <= maxLag; lag++) {
    let corr = 0;
    const limit = numFrames - lag;
    for (let i = 0; i < limit; i++) {
      corr += onset[i] * onset[i + lag];
    }
    // Slight perceptual preference weighting centered around ~120 BPM
    const bpm = (60 * fps) / lag;
    const weight = 1 - Math.abs(Math.log2(bpm / 120)) * 0.12;
    const normScore = (corr / variance) * Math.max(0.75, weight);
    scores.push({ bpm, score: normScore, lag });
  }

  scores.sort((a, b) => b.score - a.score);
  const top = scores[0];
  if (!top || top.score <= 0.04) return null;

  // Deduplicate nearby BPM candidates (within 5 BPM)
  const candidates: { bpm: number; score: number }[] = [];
  for (const s of scores) {
    if (candidates.length >= 4) break;
    if (!candidates.some((c) => Math.abs(c.bpm - s.bpm) < 5)) {
      candidates.push({ bpm: Math.round(s.bpm * 10) / 10, score: Math.max(0, Math.min(1, s.score)) });
    }
  }

  return {
    bpm: Math.round(top.bpm * 10) / 10,
    confidence: Math.max(0, Math.min(1, top.score)),
    candidates,
    analyzedSeconds: Math.min(buffer.duration, 60),
    isLowConfidence: top.score < 0.2,
  };
}

// Krumhansl-Schmuckler tonal key profiles (C..B)
const KS_MAJOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const KS_MINOR = [6.33, 2.68, 3.52, 5.38, 2.60, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
const PITCH_NAMES = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];

function pearsonCorrelation(a: number[], b: number[]): number {
  const n = a.length;
  let ma = 0;
  let mb = 0;
  for (let i = 0; i < n; i++) {
    ma += a[i];
    mb += b[i];
  }
  ma /= n;
  mb /= n;
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i++) {
    const xa = a[i] - ma;
    const xb = b[i] - mb;
    num += xa * xb;
    da += xa * xa;
    db += xb * xb;
  }
  const denom = Math.sqrt(da * db);
  return denom > 0 ? num / denom : 0;
}

export interface KeyEstimateResult {
  keyName: string;
  tonic: string;
  mode: 'Major' | 'Minor';
  correlation: number; // -1..1
  chroma: number[]; // normalized 12 pitch classes C..B
  topCandidates: { keyName: string; correlation: number }[];
  isLowConfidence: boolean;
}

/**
 * Real pitch-class chromagram extraction via Goertzel frequency bins + Krumhansl-Schmuckler correlation.
 * Returns null if audio is silent or too short (< 1.5s).
 */
export function estimateKeyFromBuffer(buffer: AudioBuffer): KeyEstimateResult | null {
  if (buffer.duration < 1.5) return null;
  const { samples, sampleRate } = getMonoSamples(buffer, 45);

  let energySum = 0;
  for (let i = 0; i < samples.length; i++) energySum += samples[i] * samples[i];
  const rms = Math.sqrt(energySum / Math.max(1, samples.length));
  if (rms < 0.002) return null;

  // Analyze slices across the track using Goertzel DFT on musical frequencies (MIDI 48..83 = C3..B5)
  const frameLen = 4096;
  const step = Math.max(frameLen, Math.floor((samples.length - frameLen) / 24));
  const chroma = new Array<number>(12).fill(0);
  let framesUsed = 0;

  for (let start = 0; start + frameLen <= samples.length; start += step) {
    for (let midi = 48; midi <= 83; midi++) {
      const freq = 440 * Math.pow(2, (midi - 69) / 12);
      const omega = (2 * Math.PI * freq) / sampleRate;
      const coeff = 2 * Math.cos(omega);
      let s1 = 0;
      let s2 = 0;
      for (let i = 0; i < frameLen; i++) {
        // Hann window
        const w = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (frameLen - 1)));
        const s0 = samples[start + i] * w + coeff * s1 - s2;
        s2 = s1;
        s1 = s0;
      }
      const power = s1 * s1 + s2 * s2 - coeff * s1 * s2;
      if (power > 0) {
        chroma[midi % 12] += Math.sqrt(power);
      }
    }
    framesUsed++;
  }

  if (framesUsed === 0) return null;
  const maxVal = Math.max(...chroma);
  if (maxVal <= 1e-6) return null;
  const normChroma = chroma.map((v) => v / maxVal);

  const candidates: { keyName: string; tonic: string; mode: 'Major' | 'Minor'; correlation: number }[] = [];
  for (let shift = 0; shift < 12; shift++) {
    const rotated = normChroma.map((_, i) => normChroma[(i + shift) % 12]);
    candidates.push({
      keyName: `${PITCH_NAMES[shift]} Major`,
      tonic: PITCH_NAMES[shift],
      mode: 'Major',
      correlation: pearsonCorrelation(rotated, KS_MAJOR),
    });
    candidates.push({
      keyName: `${PITCH_NAMES[shift]} Minor`,
      tonic: PITCH_NAMES[shift],
      mode: 'Minor',
      correlation: pearsonCorrelation(rotated, KS_MINOR),
    });
  }

  candidates.sort((a, b) => b.correlation - a.correlation);
  const best = candidates[0];
  if (!best || best.correlation < 0.15) return null;

  return {
    keyName: best.keyName,
    tonic: best.tonic,
    mode: best.mode,
    correlation: best.correlation,
    chroma: normChroma,
    topCandidates: candidates.slice(0, 4).map((c) => ({ keyName: c.keyName, correlation: c.correlation })),
    isLowConfidence: best.correlation < 0.45,
  };
}

export interface SilenceSegment {
  startSec: number;
  endSec: number;
  durationSec: number;
}

export function detectSilences(
  buffer: AudioBuffer,
  thresholdDb = -40,
  minDurationSec = 0.5
): SilenceSegment[] {
  const sr = buffer.sampleRate;
  const hop = Math.max(256, Math.floor(sr * 0.02)); // 20ms window
  const threshold = Math.pow(10, thresholdDb / 20);
  const numFrames = Math.floor(buffer.length / hop);
  const numCh = buffer.numberOfChannels;

  const segments: SilenceSegment[] = [];
  let inSilence = false;
  let silenceStart = 0;

  for (let f = 0; f < numFrames; f++) {
    let maxAbs = 0;
    const base = f * hop;
    for (let c = 0; c < numCh; c++) {
      const data = buffer.getChannelData(c);
      for (let j = 0; j < hop; j++) {
        const a = Math.abs(data[base + j]);
        if (a > maxAbs) maxAbs = a;
      }
    }
    const timeSec = base / sr;
    if (maxAbs < threshold) {
      if (!inSilence) {
        inSilence = true;
        silenceStart = timeSec;
      }
    } else if (inSilence) {
      inSilence = false;
      const dur = timeSec - silenceStart;
      if (dur >= minDurationSec) {
        segments.push({ startSec: silenceStart, endSec: timeSec, durationSec: dur });
      }
    }
  }
  if (inSilence) {
    const endSec = buffer.duration;
    const dur = endSec - silenceStart;
    if (dur >= minDurationSec) {
      segments.push({ startSec: silenceStart, endSec, durationSec: dur });
    }
  }
  return segments;
}

export interface NoiseLevelReport {
  peakDb: number;
  rmsDb: number;
  noiseFloorDb: number;
  crestFactorDb: number;
  snrEstimateDb: number;
  clippingCount: number;
  frameCount: number;
}

export function analyzeNoiseAndLevels(buffer: AudioBuffer): NoiseLevelReport {
  const sr = buffer.sampleRate;
  const hop = Math.max(256, Math.floor(sr * 0.05)); // 50ms RMS frames
  const { samples } = getMonoSamples(buffer, 180);

  let peak = 0;
  let sumSqTotal = 0;
  let clippingCount = 0;
  for (let i = 0; i < samples.length; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > peak) peak = abs;
    if (abs >= 0.999) clippingCount++;
    sumSqTotal += samples[i] * samples[i];
  }
  const rms = Math.sqrt(sumSqTotal / Math.max(1, samples.length));

  const frameDbs: number[] = [];
  const numFrames = Math.floor(samples.length / hop);
  for (let f = 0; f < numFrames; f++) {
    let s2 = 0;
    const base = f * hop;
    for (let j = 0; j < hop; j++) {
      const v = samples[base + j];
      s2 += v * v;
    }
    const fRms = Math.sqrt(s2 / hop);
    frameDbs.push(fRms > 1e-6 ? 20 * Math.log10(fRms) : -120);
  }
  frameDbs.sort((a, b) => a - b);

  const toDb = (lin: number) => (lin > 1e-6 ? 20 * Math.log10(lin) : -120);
  const peakDb = toDb(peak);
  const rmsDb = toDb(rms);
  const floorIdx = Math.min(frameDbs.length - 1, Math.floor(frameDbs.length * 0.1));
  const noiseFloorDb = frameDbs.length > 0 ? frameDbs[floorIdx] : -120;
  const crestFactorDb = peakDb - rmsDb;
  const snrEstimateDb = Math.max(0, rmsDb - noiseFloorDb);

  return {
    peakDb,
    rmsDb,
    noiseFloorDb,
    crestFactorDb,
    snrEstimateDb,
    clippingCount,
    frameCount: numFrames,
  };
}

/** Real autocorrelation pitch detector (YIN-style simplified) for microphone tuner & frequency analysis. */
export function detectPitchAutocorrelation(buf: Float32Array, sampleRate: number): number | null {
  const n = buf.length;
  let rms = 0;
  for (let i = 0; i < n; i++) rms += buf[i] * buf[i];
  rms = Math.sqrt(rms / n);
  if (rms < 0.012) return null;

  // Trim quiet leading/trailing regions
  let r1 = 0;
  let r2 = n - 1;
  const thresh = 0.2;
  for (let i = 0; i < n / 2; i++) {
    if (Math.abs(buf[i]) < thresh) {
      r1 = i;
      break;
    }
  }
  for (let i = 1; i < n / 2; i++) {
    if (Math.abs(buf[n - i]) < thresh) {
      r2 = n - i;
      break;
    }
  }

  const trimmed = buf.slice(r1, r2);
  const size = trimmed.length;
  if (size < 64) return null;

  const minLag = Math.floor(sampleRate / 1200); // ~D6 max
  const maxLag = Math.min(Math.floor(size / 2), Math.floor(sampleRate / 55)); // ~A1 min
  let bestLag = -1;
  let bestCorr = -Infinity;
  const correlations = new Float32Array(maxLag + 1);

  for (let lag = minLag; lag <= maxLag; lag++) {
    let sum = 0;
    for (let i = 0; i < size - lag; i++) {
      sum += trimmed[i] * trimmed[i + lag];
    }
    correlations[lag] = sum;
    if (sum > bestCorr) {
      bestCorr = sum;
      bestLag = lag;
    }
  }

  if (bestLag <= minLag || bestLag >= maxLag) return null;
  // Parabolic interpolation for sub-sample accuracy
  const x1 = correlations[bestLag - 1];
  const x2 = correlations[bestLag];
  const x3 = correlations[bestLag + 1];
  const a = (x1 + x3 - 2 * x2) / 2;
  const b = (x3 - x1) / 2;
  const shift = a !== 0 ? -b / (2 * a) : 0;
  const refinedLag = bestLag + shift;
  const freq = sampleRate / refinedLag;
  if (freq < 55 || freq > 1200) return null;
  return freq;
}

export type NoiseColor = 'white' | 'pink' | 'brown';

export function createNoiseBuffer(
  sampleRate: number,
  durationSec: number,
  type: NoiseColor,
  channels = 2
): AudioBuffer {
  const frames = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = createAudioBuffer(channels, frames, sampleRate);

  for (let c = 0; c < channels; c++) {
    const out = buffer.getChannelData(c);
    if (type === 'white') {
      for (let i = 0; i < frames; i++) out[i] = (Math.random() * 2 - 1) * 0.45;
    } else if (type === 'pink') {
      // Paul Kellet's refined pink noise filter
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < frames; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        out[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }
    } else {
      // Brown / Brownian (Red) noise
      let lastOut = 0;
      for (let i = 0; i < frames; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.02 * white) / 1.02;
        out[i] = Math.max(-1, Math.min(1, lastOut * 2.5));
      }
    }
  }
  return buffer;
}

export interface WaveformDrawOptions {
  color?: string;
  selectionStartRatio?: number;
  selectionEndRatio?: number;
  selectionColor?: string;
  silences?: SilenceSegment[];
  playheadRatio?: number;
  zoom?: number;
  offsetRatio?: number;
  isDark?: boolean;
}

export function drawWaveformToCanvas(
  canvas: HTMLCanvasElement,
  buffer: AudioBuffer,
  options: WaveformDrawOptions = {}
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  const height = canvas.clientHeight || 140;
  if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
    canvas.width = width * dpr;
    canvas.height = height * dpr;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const isDark = options.isDark ?? false;
  ctx.fillStyle = isDark ? '#150F27' : '#F4EFFF';
  ctx.fillRect(0, 0, width, height);

  // Subtle center line
  ctx.strokeStyle = isDark ? 'rgba(168,85,247,0.22)' : 'rgba(76,29,149,0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  const zoom = Math.max(1, options.zoom ?? 1);
  const totalSamples = buffer.length;
  const visibleSamples = Math.max(1, Math.floor(totalSamples / zoom));
  const maxOffset = Math.max(0, totalSamples - visibleSamples);
  const startSample = Math.floor(Math.max(0, Math.min(1, options.offsetRatio ?? 0)) * maxOffset);

  const mapTimeToX = (timeSec: number) => {
    const sample = timeSec * buffer.sampleRate;
    return ((sample - startSample) / visibleSamples) * width;
  };

  // Silence overlays
  if (options.silences && options.silences.length > 0) {
    ctx.fillStyle = isDark ? 'rgba(236,72,153,0.22)' : 'rgba(236,72,153,0.16)';
    for (const seg of options.silences) {
      const x1 = mapTimeToX(seg.startSec);
      const x2 = mapTimeToX(seg.endSec);
      if (x2 >= 0 && x1 <= width) {
        ctx.fillRect(x1, 0, Math.max(2, x2 - x1), height);
      }
    }
  }

  // Selection overlay
  if (options.selectionStartRatio !== undefined && options.selectionEndRatio !== undefined) {
    const x1 = mapTimeToX(options.selectionStartRatio * buffer.duration);
    const x2 = mapTimeToX(options.selectionEndRatio * buffer.duration);
    const left = Math.min(x1, x2);
    const selW = Math.abs(x2 - x1);
    ctx.fillStyle = options.selectionColor ?? (isDark ? 'rgba(6,182,212,0.22)' : 'rgba(124,58,237,0.18)');
    ctx.fillRect(left, 0, selW, height);
    ctx.strokeStyle = isDark ? '#06B6D4' : '#7C3AED';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left, 0);
    ctx.lineTo(left, height);
    ctx.moveTo(left + selW, 0);
    ctx.lineTo(left + selW, height);
    ctx.stroke();
  }

  // Draw waveform peaks (mixdown across channels for crisp display)
  const channels: Float32Array[] = [];
  for (let c = 0; c < buffer.numberOfChannels; c++) {
    channels.push(buffer.getChannelData(c));
  }
  const step = Math.max(1, visibleSamples / width);
  const amp = height / 2 - 8;

  const grad = ctx.createLinearGradient(0, 0, width, 0);
  grad.addColorStop(0, options.color ?? '#7C3AED');
  grad.addColorStop(0.55, '#A855F7');
  grad.addColorStop(1, '#06B6D4');
  ctx.fillStyle = grad;

  for (let x = 0; x < width; x++) {
    const sStart = Math.floor(startSample + x * step);
    const sEnd = Math.min(totalSamples, Math.max(sStart + 1, Math.floor(sStart + step)));
    let min = 1;
    let max = -1;
    // Stride if huge step for fast rendering
    const stride = Math.max(1, Math.floor((sEnd - sStart) / 32));
    for (let i = sStart; i < sEnd; i += stride) {
      let val = 0;
      for (let c = 0; c < channels.length; c++) val += channels[c][i];
      val /= channels.length;
      if (val < min) min = val;
      if (val > max) max = val;
    }
    const yTop = height / 2 - max * amp;
    const barH = Math.max(1.5, (max - min) * amp);
    ctx.fillRect(x, yTop, 1, barH);
  }

  // Playhead line
  if (options.playheadRatio !== undefined && options.playheadRatio >= 0 && options.playheadRatio <= 1) {
    const px = mapTimeToX(options.playheadRatio * buffer.duration);
    if (px >= 0 && px <= width) {
      ctx.strokeStyle = '#EC4899';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, 0);
      ctx.lineTo(px, height);
      ctx.stroke();
    }
  }
}

/** Synthesizes a plucked guitar string sound via filtered Karplus-Strong / triangle-overtone envelope. */
export function playGuitarStringTone(freq: number, durationSec = 2.0): void {
  if (typeof window === 'undefined') return;
  const Ctor = getAudioContextCtor();
  if (!Ctor) return;
  const ctx = new Ctor();
  const now = ctx.currentTime;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, now);
  master.gain.linearRampToValueAtTime(0.32, now + 0.012);
  master.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(Math.min(4500, freq * 8), now);
  filter.frequency.exponentialRampToValueAtTime(Math.max(250, freq * 1.5), now + durationSec);

  const osc1 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  osc1.frequency.setValueAtTime(freq, now);

  const osc2 = ctx.createOscillator();
  osc2.type = 'triangle';
  osc2.frequency.setValueAtTime(freq, now);

  const mix2 = ctx.createGain();
  mix2.gain.value = 0.6;

  osc1.connect(filter);
  osc2.connect(mix2);
  mix2.connect(filter);
  filter.connect(master);
  master.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + durationSec + 0.05);
  osc2.stop(now + durationSec + 0.05);

  window.setTimeout(() => ctx.close().catch(() => {}), (durationSec + 0.25) * 1000);
}

/** Reverses PCM sample order across every channel in an AudioBuffer. */
export function reverseAudioBuffer(buffer: AudioBuffer): AudioBuffer {
  const out = createAudioBuffer(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const src = buffer.getChannelData(ch);
    const dst = out.getChannelData(ch);
    const len = src.length;
    for (let i = 0; i < len; i++) {
      dst[i] = src[len - 1 - i];
    }
  }
  return out;
}

/** Applies peak or RMS normalization with a peak safety ceiling. */
export function normalizeAudioBuffer(
  buffer: AudioBuffer,
  mode: 'peak' | 'rms',
  targetDb = -1
): { buffer: AudioBuffer; appliedGainDb: number; beforePeakDb: number; afterPeakDb: number; beforeRmsDb: number; afterRmsDb: number } {
  const before = measurePeakAndRms(buffer);
  const targetLinear = Math.pow(10, targetDb / 20);
  let gain = 1;

  if (mode === 'peak') {
    gain = before.peakLinear > 1e-6 ? targetLinear / before.peakLinear : 1;
  } else {
    gain = before.rmsLinear > 1e-6 ? targetLinear / before.rmsLinear : 1;
    // Clamp ceiling at -0.1 dBFS so RMS normalization doesn't hard-clip peaks
    const maxSafeGain = before.peakLinear > 1e-6 ? Math.pow(10, -0.1 / 20) / before.peakLinear : gain;
    if (gain > maxSafeGain) gain = maxSafeGain;
  }

  const out = createAudioBuffer(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const src = buffer.getChannelData(ch);
    const dst = out.getChannelData(ch);
    for (let i = 0; i < src.length; i++) {
      const sample = src[i] * gain;
      dst[i] = sample > 1 ? 1 : sample < -1 ? -1 : sample;
    }
  }

  const after = measurePeakAndRms(out);
  return {
    buffer: out,
    appliedGainDb: 20 * Math.log10(Math.max(gain, 1e-6)),
    beforePeakDb: before.peakDb,
    afterPeakDb: after.peakDb,
    beforeRmsDb: before.rmsDb,
    afterRmsDb: after.rmsDb,
  };
}

export type FadeCurve = 'linear' | 'exponential' | 'sine';

/** Applies real fade-in and fade-out envelopes to an AudioBuffer. */
export function applyFadeBuffer(
  buffer: AudioBuffer,
  fadeInSec: number,
  fadeOutSec: number,
  curve: FadeCurve = 'sine'
): AudioBuffer {
  const out = createAudioBuffer(buffer.numberOfChannels, buffer.length, buffer.sampleRate);
  const total = buffer.length;
  const inSamples = Math.min(total, Math.max(0, Math.round(fadeInSec * buffer.sampleRate)));
  const outSamples = Math.min(total, Math.max(0, Math.round(fadeOutSec * buffer.sampleRate)));

  const shape = (t: number): number => {
    const x = Math.max(0, Math.min(1, t));
    if (curve === 'exponential') return x * x;
    if (curve === 'sine') return Math.sin((x * Math.PI) / 2);
    return x;
  };

  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const src = buffer.getChannelData(ch);
    const dst = out.getChannelData(ch);
    for (let i = 0; i < total; i++) {
      let env = 1;
      if (inSamples > 0 && i < inSamples) {
        env *= shape(i / inSamples);
      }
      if (outSamples > 0 && i >= total - outSamples) {
        env *= shape((total - 1 - i) / outSamples);
      }
      dst[i] = src[i] * env;
    }
  }
  return out;
}

/** Removes silent regions longer than minSilenceSec below thresholdDb while keeping padding. */
export function removeSilencesBuffer(
  buffer: AudioBuffer,
  thresholdDb = -40,
  minSilenceSec = 0.4,
  paddingSec = 0.08
): { buffer: AudioBuffer; removedSegments: number; removedSec: number } {
  const silences = detectSilences(buffer, thresholdDb, minSilenceSec);
  if (silences.length === 0) {
    return { buffer, removedSegments: 0, removedSec: 0 };
  }

  const totalDur = buffer.duration;
  const keepRanges: { start: number; end: number }[] = [];
  let cursor = 0;

  for (const s of silences) {
    const cutStart = Math.min(totalDur, s.startSec + paddingSec);
    const cutEnd = Math.max(cutStart, s.endSec - paddingSec);
    if (cutEnd - cutStart < 0.05) continue;
    if (cutStart > cursor) {
      keepRanges.push({ start: cursor, end: cutStart });
    }
    cursor = cutEnd;
  }
  if (cursor < totalDur) {
    keepRanges.push({ start: cursor, end: totalDur });
  }

  if (keepRanges.length === 0) {
    return { buffer, removedSegments: 0, removedSec: 0 };
  }

  const sr = buffer.sampleRate;
  const totalOutSamples = keepRanges.reduce(
    (sum, r) => sum + Math.max(0, Math.round((r.end - r.start) * sr)),
    0
  );
  if (totalOutSamples <= 0) {
    return { buffer, removedSegments: 0, removedSec: 0 };
  }

  const out = createAudioBuffer(buffer.numberOfChannels, totalOutSamples, sr);
  const crossfade = Math.min(128, Math.floor(sr * 0.004));

  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const src = buffer.getChannelData(ch);
    const dst = out.getChannelData(ch);
    let offset = 0;
    for (const r of keepRanges) {
      const sIdx = Math.max(0, Math.min(buffer.length, Math.round(r.start * sr)));
      const eIdx = Math.max(sIdx, Math.min(buffer.length, Math.round(r.end * sr)));
      const len = eIdx - sIdx;
      for (let i = 0; i < len && offset + i < dst.length; i++) {
        let sample = src[sIdx + i];
        if (i < crossfade) sample *= i / crossfade;
        if (i > len - crossfade) sample *= (len - i) / crossfade;
        dst[offset + i] = sample;
      }
      offset += len;
    }
  }

  return {
    buffer: out,
    removedSegments: silences.length,
    removedSec: Math.max(0, totalDur - out.duration),
  };
}

/** Shifts pitch via resampling (varispeed mode changes pitch + tempo accurately with zero robotic artifacts). */
export async function shiftPitchVarispeedBuffer(
  buffer: AudioBuffer,
  semitones: number
): Promise<AudioBuffer> {
  const ratio = Math.pow(2, semitones / 12);
  return changeSpeedBuffer(buffer, ratio);
}

export interface AudioMetadataReport {
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  extension: string;
  formatLabel: string;
  codecHint: string;
  durationSec: number | null;
  sampleRate: number | null;
  channels: number | null;
  estimatedBitrateKbps: number | null;
  tags: {
    title?: string;
    artist?: string;
    album?: string;
    year?: string;
    genre?: string;
    comment?: string;
    encoder?: string;
    track?: string;
  };
  tagFormat: string;
}

function readSynchsafe(view: DataView, offset: number): number {
  return (
    ((view.getUint8(offset) & 0x7f) << 21) |
    ((view.getUint8(offset + 1) & 0x7f) << 14) |
    ((view.getUint8(offset + 2) & 0x7f) << 7) |
    (view.getUint8(offset + 3) & 0x7f)
  );
}

function decodeId3Text(bytes: Uint8Array): string {
  if (bytes.length === 0) return '';
  const enc = bytes[0];
  const payload = bytes.slice(1);
  try {
    if (enc === 1 || enc === 2) {
      return new TextDecoder(enc === 1 ? 'utf-16' : 'utf-16be').decode(payload).replace(/\0+$/g, '').trim();
    }
    if (enc === 3) {
      return new TextDecoder('utf-8').decode(payload).replace(/\0+$/g, '').trim();
    }
    return new TextDecoder('iso-8859-1').decode(payload).replace(/\0+$/g, '').trim();
  } catch {
    return '';
  }
}

/** Parses real client-side audio headers and ID3/RIFF metadata tags without uploading files. */
export async function parseAudioMetadata(file: File): Promise<AudioMetadataReport> {
  const container = await inspectAudioContainer(file);
  const headBytes = await file.slice(0, Math.min(file.size, 256 * 1024)).arrayBuffer();
  const view = new DataView(headBytes);
  const u8 = new Uint8Array(headBytes);
  const tags: AudioMetadataReport['tags'] = {};
  let tagFormat = 'None detected in file header';

  const ascii = (start: number, len: number) =>
    String.fromCharCode(...u8.slice(start, Math.min(u8.length, start + len)));

  // ID3v2 parser (MP3)
  if (u8.length > 10 && ascii(0, 3) === 'ID3') {
    const ver = view.getUint8(3);
    const size = Math.min(readSynchsafe(view, 6), u8.length - 10);
    tagFormat = `ID3v2.${ver}`;
    let pos = 10;
    while (pos + 10 <= 10 + size) {
      const frameId = ascii(pos, 4);
      if (!/^[A-Z0-9]{4}$/.test(frameId)) break;
      const frameSize = ver === 4 ? readSynchsafe(view, pos + 4) : view.getUint32(pos + 4, false);
      if (frameSize <= 0 || pos + 10 + frameSize > u8.length) break;
      const frameBytes = u8.slice(pos + 10, pos + 10 + frameSize);
      const val = decodeId3Text(frameBytes);
      if (val) {
        if (frameId === 'TIT2') tags.title = val;
        else if (frameId === 'TPE1') tags.artist = val;
        else if (frameId === 'TALB') tags.album = val;
        else if (frameId === 'TYER' || frameId === 'TDRC') tags.year = val;
        else if (frameId === 'TCON') tags.genre = val;
        else if (frameId === 'TRCK') tags.track = val;
        else if (frameId === 'TENC' || frameId === 'TSSE') tags.encoder = val;
        else if (frameId === 'COMM' && !tags.comment) tags.comment = val.slice(3).trim();
      }
      pos += 10 + frameSize;
    }
  }

  // ID3v1 fallback at tail of MP3
  if (!tags.title && file.size >= 128) {
    const tailBuf = await file.slice(file.size - 128, file.size).arrayBuffer();
    const tail = new Uint8Array(tailBuf);
    const tailStr = (s: number, l: number) =>
      new TextDecoder('iso-8859-1').decode(tail.slice(s, s + l)).replace(/\0+$/g, '').trim();
    if (tailStr(0, 3) === 'TAG') {
      tagFormat = tagFormat.startsWith('ID3v2') ? `${tagFormat} + ID3v1` : 'ID3v1';
      tags.title = tags.title || tailStr(3, 30) || undefined;
      tags.artist = tags.artist || tailStr(33, 30) || undefined;
      tags.album = tags.album || tailStr(63, 30) || undefined;
      tags.year = tags.year || tailStr(93, 4) || undefined;
      tags.comment = tags.comment || tailStr(97, 30) || undefined;
    }
  }

  // WAV LIST/INFO chunk parser
  if (u8.length > 12 && ascii(0, 4) === 'RIFF' && ascii(8, 4) === 'WAVE') {
    tagFormat = 'RIFF / WAVE';
    let pos = 12;
    while (pos + 8 <= u8.length) {
      const chunkId = ascii(pos, 4);
      const chunkSize = view.getUint32(pos + 4, true);
      if (chunkId === 'LIST' && pos + 12 <= u8.length && ascii(pos + 8, 4) === 'INFO') {
        tagFormat = 'RIFF / WAVE (LIST INFO)';
        let sub = pos + 12;
        const end = Math.min(u8.length, pos + 8 + chunkSize);
        while (sub + 8 <= end) {
          const id = ascii(sub, 4);
          const sz = view.getUint32(sub + 4, true);
          const val = new TextDecoder('utf-8').decode(u8.slice(sub + 8, Math.min(end, sub + 8 + sz))).replace(/\0+$/g, '').trim();
          if (id === 'INAM') tags.title = val;
          else if (id === 'IART') tags.artist = val;
          else if (id === 'IPRD') tags.album = val;
          else if (id === 'ICRD') tags.year = val;
          else if (id === 'IGNR') tags.genre = val;
          else if (id === 'ISFT') tags.encoder = val;
          else if (id === 'ICMT') tags.comment = val;
          sub += 8 + sz + (sz % 2);
        }
      }
      if (chunkSize <= 0 || pos + 8 + chunkSize > u8.length) break;
      pos += 8 + chunkSize + (chunkSize % 2);
    }
  }

  // Decode duration/sampleRate/channels when browser supports codec
  let durationSec: number | null = null;
  let sampleRate: number | null = null;
  let channels: number | null = null;
  let estimatedBitrateKbps: number | null = null;
  try {
    const decoded = await decodeAudioFile(file);
    durationSec = decoded.duration;
    sampleRate = decoded.sampleRate;
    channels = decoded.numberOfChannels;
    if (decoded.duration > 0) {
      estimatedBitrateKbps = Math.round((file.size * 8) / decoded.duration / 1000);
    }
  } catch {
    // Keep container/tag metadata even if browser cannot decode audio stream
  }

  return {
    fileName: file.name,
    fileSizeBytes: file.size,
    mimeType: file.type || 'Unknown',
    extension: container.extension,
    formatLabel: container.detectedFormat,
    codecHint: container.notes,
    durationSec,
    sampleRate,
    channels,
    estimatedBitrateKbps,
    tags,
    tagFormat,
  };
}

