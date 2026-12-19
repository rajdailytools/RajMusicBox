import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Plus, Trash2 } from 'lucide-react';
import { PrivacyNotice } from '../components/PrivacyNotice';
import { downloadBlob, formatTimeCompact } from '../utils/audioEngine';

interface TrackRow {
  id: string;
  title: string;
  durationStr: string;
}

function parseDurationToSeconds(raw: string): number | null {
  const clean = raw.trim();
  if (!clean) return null;
  if (/^\d+$/.test(clean)) return parseInt(clean, 10);
  const parts = clean.split(':').map((p) => Number(p));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

const DEFAULT_TRACKS: TrackRow[] = [
  { id: '1', title: 'Intro Theme', durationStr: '01:45' },
  { id: '2', title: 'Main Groove', durationStr: '03:38' },
  { id: '3', title: 'Acoustic Interlude', durationStr: '02:52' },
  { id: '4', title: 'Finale Encore', durationStr: '04:15' },
];

export function PlaylistDurationTool() {
  const [tracks, setTracks] = useState<TrackRow[]>(DEFAULT_TRACKS);
  const [newTitle, setNewTitle] = useState('');
  const [newDuration, setNewDuration] = useState('03:30');
  const [targetMinutes, setTargetMinutes] = useState<number>(30);
  const [bulkText, setBulkText] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const valid = tracks
      .map((t) => ({ ...t, secs: parseDurationToSeconds(t.durationStr) }))
      .filter((t): t is TrackRow & { secs: number } => t.secs !== null);
    const totalSec = valid.reduce((sum, t) => sum + t.secs, 0);
    const avgSec = valid.length > 0 ? totalSec / valid.length : 0;
    const minSec = valid.length > 0 ? Math.min(...valid.map((t) => t.secs)) : 0;
    const maxSec = valid.length > 0 ? Math.max(...valid.map((t) => t.secs)) : 0;
    const deltaSec = targetMinutes * 60 - totalSec;
    return { totalSec, avgSec, minSec, maxSec, count: valid.length, deltaSec };
  }, [tracks, targetMinutes]);

  const addTrack = () => {
    if (parseDurationToSeconds(newDuration) === null) return;
    setTracks((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: newTitle.trim() || `Track ${prev.length + 1}`,
        durationStr: newDuration.trim(),
      },
    ]);
    setNewTitle('');
  };

  const applyBulkPaste = () => {
    const lines = bulkText.split('\n').map((l) => l.trim()).filter(Boolean);
    const parsed: TrackRow[] = [];
    for (const line of lines) {
      const m = line.match(/^(.*?)\s*[-–|,\t]?\s*(\d{1,2}:\d{2}(?::\d{2})?)$/);
      if (m) {
        parsed.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: m[1].trim() || `Track ${tracks.length + parsed.length + 1}`,
          durationStr: m[2],
        });
      }
    }
    if (parsed.length > 0) {
      setTracks((prev) => [...prev, ...parsed]);
      setBulkText('');
      setShowBulk(false);
    }
  };

  const copySummary = async () => {
    const text = [
      `Playlist Duration Summary (${stats.count} tracks)`,
      `Total Runtime: ${formatTimeCompact(stats.totalSec)}`,
      `Average Track: ${formatTimeCompact(stats.avgSec)}`,
      '',
      ...tracks.map((t, i) => `${i + 1}. ${t.title} — ${t.durationStr}`),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const exportCsv = () => {
    const rows = [
      'Order,Title,Duration,Seconds',
      ...tracks.map(
        (t, i) => `${i + 1},"${t.title.replace(/"/g, '""')}",${t.durationStr},${parseDurationToSeconds(t.durationStr) ?? 0}`
      ),
    ];
    downloadBlob(new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' }), 'playlist-duration.csv');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
          <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Total Runtime</p>
          <p className="mt-1 text-2xl font-mono font-extrabold text-[#7C3AED] dark:text-[#06B6D4]">
            {formatTimeCompact(stats.totalSec)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
          <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Average Track</p>
          <p className="mt-1 text-2xl font-mono font-bold text-[#24133D] dark:text-[#F5F2FF]">
            {formatTimeCompact(stats.avgSec)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
          <p className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2]">Shortest / Longest</p>
          <p className="mt-1 text-sm font-mono font-bold text-[#24133D] dark:text-[#F5F2FF] pt-1.5">
            {formatTimeCompact(stats.minSec)} / {formatTimeCompact(stats.maxSec)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4">
          <label htmlFor="pl-target" className="text-xs font-semibold text-[#5B4B75] dark:text-[#B9ADD2] block">
            Target Slot (min)
          </label>
          <div className="flex items-center gap-2 mt-1">
            <input
              id="pl-target"
              type="number"
              min={1}
              max={600}
              value={targetMinutes}
              onChange={(e) => setTargetMinutes(Math.max(1, Number(e.target.value) || 30))}
              className="w-16 px-2 py-0.5 rounded border border-[#D8CCF5] dark:border-[#392B5E] bg-white dark:bg-[#1A132D] font-mono text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]"
            />
            <span
              className={`text-[11px] font-mono font-bold ${
                stats.deltaSec >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#EC4899]'
              }`}
            >
              {stats.deltaSec >= 0 ? `${formatTimeCompact(stats.deltaSec)} left` : `-${formatTimeCompact(Math.abs(stats.deltaSec))}`}
            </span>
          </div>
        </div>
      </div>

      {/* Add track row */}
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] p-4 flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Track title (optional)"
          className="flex-1 px-3 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] text-sm text-[#24133D] dark:text-[#F5F2FF]"
        />
        <input
          type="text"
          value={newDuration}
          onChange={(e) => setNewDuration(e.target.value)}
          placeholder="MM:SS or HH:MM:SS"
          className="w-full sm:w-36 px-3 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-sm text-[#24133D] dark:text-[#F5F2FF]"
        />
        <button
          type="button"
          onClick={addTrack}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#7C3AED] text-white text-sm font-semibold cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Track</span>
        </button>
        <button
          type="button"
          onClick={() => setShowBulk((v) => !v)}
          className="px-4 py-2 rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] cursor-pointer shrink-0"
        >
          {showBulk ? 'Hide Bulk Paste' : 'Bulk Paste'}
        </button>
      </div>

      {showBulk && (
        <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#160F29] p-4 space-y-3">
          <p className="text-xs text-[#5B4B75] dark:text-[#B9ADD2]">
            Paste one track per line (e.g., <code className="font-mono">Opening Song - 03:42</code> or <code className="font-mono">04:15</code>):
          </p>
          <textarea
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            rows={4}
            className="w-full rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-white dark:bg-[#140E24] p-3 font-mono text-xs text-[#24133D] dark:text-[#F5F2FF]"
            placeholder={'Song One - 03:20\nSong Two - 04:05\n02:48'}
          />
          <button
            type="button"
            onClick={applyBulkPaste}
            className="px-4 py-2 rounded-xl bg-[#06B6D4] text-[#100B1D] text-xs font-bold cursor-pointer"
          >
            Parse & Add Lines
          </button>
        </div>
      )}

      {/* Track List */}
      <div className="rounded-2xl border border-[#E6DEFA] dark:border-[#2D224A] bg-white dark:bg-[#1A132D] overflow-hidden">
        <div className="px-5 py-3 border-b border-[#E6DEFA] dark:border-[#2D224A] flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">
            Tracklist ({tracks.length})
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void copySummary()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8CCF5] dark:border-[#392B5E] text-xs font-semibold text-[#24133D] dark:text-[#F5F2FF] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7C3AED] text-white text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
          </div>
        </div>
        <div className="divide-y divide-[#EDE6FC] dark:divide-[#271D42]">
          {tracks.map((t, idx) => (
            <div key={t.id} className="px-4 py-2.5 flex items-center gap-3">
              <span className="w-6 text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2]">{idx + 1}.</span>
              <input
                type="text"
                value={t.title}
                onChange={(e) =>
                  setTracks((prev) => prev.map((row) => (row.id === t.id ? { ...row, title: e.target.value } : row)))
                }
                aria-label={`Track ${idx + 1} title`}
                className="flex-1 min-w-0 bg-transparent text-sm text-[#24133D] dark:text-[#F5F2FF] focus:outline-none"
              />
              <input
                type="text"
                value={t.durationStr}
                onChange={(e) =>
                  setTracks((prev) =>
                    prev.map((row) => (row.id === t.id ? { ...row, durationStr: e.target.value } : row))
                  )
                }
                aria-label={`Track ${idx + 1} duration`}
                className="w-20 px-2 py-1 rounded-lg border border-[#E6DEFA] dark:border-[#2D224A] bg-[#F8F5FF] dark:bg-[#140E24] font-mono text-xs text-right text-[#24133D] dark:text-[#F5F2FF]"
              />
              <button
                type="button"
                onClick={() => setTracks((prev) => prev.filter((row) => row.id !== t.id))}
                aria-label={`Remove ${t.title}`}
                className="p-1.5 text-[#5B4B75] hover:text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <PrivacyNotice text="Playlist and setlist calculations run entirely inside your browser." />
    </div>
  );
}
