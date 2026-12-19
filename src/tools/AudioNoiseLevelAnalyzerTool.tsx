import React, { useEffect, useRef, useState } from 'react';
import { Info, Mic, MicOff } from 'lucide-react';
import { AudioUploadBox } from '../components/AudioUploadBox';
import { PrivacyNotice } from '../components/PrivacyNotice';
import {
  analyzeNoiseAndLevels,
  decodeAudioFile,
  getAudioContextCtor,
  NoiseLevelReport,
} from '../utils/audioEngine';

export function AudioNoiseLevelAnalyzerTool() {
  const [mode, setMode] = useState<'file' | 'mic'>('file');
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [report, setReport] = useState<NoiseLevelReport | null>(null);

  const [micActive, setMicActive] = useState(false);
  const [liveRmsDb, setLiveRmsDb] = useState(-90);
  const [livePeakDb, setLivePeakDb] = useState(-90);
  const [liveMinDb, setLiveMinDb] = useState<number | null>(null);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopMic = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    audioCtxRef.current?.close().catch(() => {});
    audioCtxRef.current = null;
    setMicActive(false);
  };

  useEffect(() => () => stopMic(), []);

  const handleFile = async (selected: File) => {
    setFile(selected);
    setError(null);
    setReport(null);
    setIsLoading(true);
    try {
      const buffer = await decodeAudioFile(selected);
      setReport(analyzeNoiseAndLevels(buffer));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unable to analyze audio file.');
    } finally {
      setIsLoading(false);
    }
  };

  const startMic = async () => {
    stopMic();
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Microphone access is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const Ctor = getAudioContextCtor();
      const ctx = new Ctor();
      audioCtxRef.current = ctx;
      const src = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      src.connect(analyser);
      setMicActive(true);
      setLiveMinDb(null);

      let minSeen = 0;
      const data = new Float32Array(analyser.fftSize);
      const tick = () => {
        analyser.getFloatTimeDomainData(data);
        let peak = 0;
        let sumSq = 0;
        for (let i = 0; i < data.length; i++) {
          const a = Math.abs(data[i]);
          if (a > peak) peak = a;
          sumSq += data[i] * data[i];
        }
        const rms = Math.sqrt(sumSq / data.length);
        const toDb = (lin: number) => (lin > 1e-5 ? 20 * Math.log10(lin) : -90);
        const rDb = toDb(rms);
        setLiveRmsDb(rDb);
        setLivePeakDb(toDb(peak));
        if (rDb > -88 && (minSeen === 0 || rDb < minSeen)) {
          minSeen = rDb;
          setLiveMinDb(minSeen);
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } catch {
      setError('Microphone permission denied or unavailable.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Calibration Disclaimer */}
      <div className="rounded-2xl border border-[#06B6D4]/40 bg-[#06B6D4]/[0.08] dark:bg-[#06B6D4]/10 p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-[#24133D] dark:text-[#E5DCF8]">
          <strong className="font-bold">Digital dBFS Measurement Notice:</strong> Browser audio tools measure <strong>dBFS</strong> (decibels relative to digital full scale, where 0 dBFS is maximum clipping). They cannot measure calibrated real-world acoustic loudness (<strong>dB SPL</strong>) without an external calibrated sound-level meter.
        </p>
      </div>

      <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#160F29] p-1">
        <button
          type="button"
          onClick={() => {
            stopMic();
            setMode('file');
          }}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            mode === 'file' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
          }`}
        >
          Analyze Audio File
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('mic');
            setReport(null);
          }}
          className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            mode === 'mic' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
          }`}
        >
          Live Microphone Level
        </button>
      </div>

      {mode === 'file' ? (
        <>
          <AudioUploadBox
            onFileSelected={handleFile}
            selectedFile={file}
            onClear={() => {
              setFile(null);
              setReport(null);
            }}
            isLoading={isLoading}
            error={error}
          />

          {report && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5">
                <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Peak Level</p>
                <p className="mt-1 text-2xl font-mono font-extrabold text-[#24133D] dark:text-[#F5F2FF]">
                  {report.peakDb.toFixed(1)} <span className="text-xs font-normal">dBFS</span>
                </p>
              </div>
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5">
                <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Average RMS</p>
                <p className="mt-1 text-2xl font-mono font-extrabold text-[#7C3AED] dark:text-[#A855F7]">
                  {report.rmsDb.toFixed(1)} <span className="text-xs font-normal">dBFS</span>
                </p>
              </div>
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5">
                <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Est. Noise Floor (10th pct)</p>
                <p className="mt-1 text-2xl font-mono font-extrabold text-[#06B6D4]">
                  {report.noiseFloorDb.toFixed(1)} <span className="text-xs font-normal">dBFS</span>
                </p>
              </div>
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
                <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Crest Factor</p>
                <p className="mt-1 text-2xl font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
                  {report.crestFactorDb.toFixed(1)} dB
                </p>
              </div>
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
                <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Estimated SNR</p>
                <p className="mt-1 text-2xl font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  {report.snrEstimateDb.toFixed(1)} dB
                </p>
              </div>
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5">
                <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Clipped Samples (≥ 0.999)</p>
                <p
                  className={`mt-1 text-2xl font-mono font-bold ${
                    report.clippingCount > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                >
                  {report.clippingCount.toLocaleString()}
                </p>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
              Opt-in live digital dBFS monitoring for room-tone and gain checks.
            </p>
            <button
              type="button"
              onClick={() => (micActive ? stopMic() : void startMic())}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                micActive ? 'bg-red-600 text-white' : 'bg-[#7C3AED] text-white'
              }`}
            >
              {micActive ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{micActive ? 'Stop Monitor' : 'Start Live Monitor'}</span>
            </button>
          </div>
          {error && <p role="alert" className="text-xs text-red-600 dark:text-red-400">{error}</p>}
          {micActive && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 text-center">
                <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Live RMS Level</p>
                <p className="mt-1 text-3xl font-mono font-extrabold text-[#7C3AED] dark:text-[#A855F7]">{liveRmsDb.toFixed(1)} dBFS</p>
              </div>
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 text-center">
                <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Live Peak</p>
                <p className="mt-1 text-3xl font-mono font-extrabold text-[#24133D] dark:text-[#F5F2FF]">{livePeakDb.toFixed(1)} dBFS</p>
              </div>
              <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-5 text-center">
                <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">Quiet Floor Observed</p>
                <p className="mt-1 text-3xl font-mono font-extrabold text-[#06B6D4]">{liveMinDb !== null ? `${liveMinDb.toFixed(1)} dBFS` : '—'}</p>
              </div>
            </div>
          )}
        </div>
      )}

      <PrivacyNotice text="All level analysis is performed locally in your browser in digital dBFS units." />
    </div>
  );
}
