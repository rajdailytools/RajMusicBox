import React, { useEffect, useRef, useState } from 'react';
import { Info, Pause, Play, RotateCcw, Save, Trash2 } from 'lucide-react';
import { formatDurationSeconds, playTonePreview } from '../utils/musicMath';
import { CopyButton } from '../components/CopyButton';

interface PracticeSession {
  id: string;
  label: string;
  durationSeconds: number;
  completedAt: string; // ISO date string
}

interface PracticeSettings {
  dailyGoalMinutes: number;
  weeklyGoalMinutes: number;
}

const SESSIONS_KEY = 'rajmusicbox-practice-sessions';
const SETTINGS_KEY = 'rajmusicbox-practice-settings';

function loadSessions(): PracticeSession[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadSettings(): PracticeSettings {
  if (typeof window === 'undefined') return { dailyGoalMinutes: 30, weeklyGoalMinutes: 180 };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { dailyGoalMinutes: 30, weeklyGoalMinutes: 180 };
    const parsed = JSON.parse(raw);
    return {
      dailyGoalMinutes: Math.max(5, Number(parsed?.dailyGoalMinutes) || 30),
      weeklyGoalMinutes: Math.max(15, Number(parsed?.weeklyGoalMinutes) || 180),
    };
  } catch {
    return { dailyGoalMinutes: 30, weeklyGoalMinutes: 180 };
  }
}

function isSameLocalDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function PracticeTimeTrackerTool() {
  const [sessions, setSessions] = useState<PracticeSession[]>(loadSessions);
  const [settings, setSettings] = useState<PracticeSettings>(loadSettings);
  const [sessionLabel, setSessionLabel] = useState<string>('Scales & Technique');

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [statusMessage, setStatusMessage] = useState<string>('');

  const [timerMode, setTimerMode] = useState<'stopwatch' | 'countdown'>('stopwatch');
  const [countdownMinutes, setCountdownMinutes] = useState<number>(15);
  const [countdownRemaining, setCountdownRemaining] = useState<number>(15 * 60);
  const [countdownRunning, setCountdownRunning] = useState<boolean>(false);

  const accumulatedSecRef = useRef<number>(0);
  const startedAtMsRef = useRef<number | null>(null);

  useEffect(() => {
    if (!countdownRunning) return;
    const id = window.setInterval(() => {
      setCountdownRemaining((prev) => {
        if (prev <= 1) {
          setCountdownRunning(false);
          playTonePreview([523.25, 659.25, 783.99], 0.55);
          setStatusMessage('Countdown complete! Great practice session.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [countdownRunning]);

  useEffect(() => {
    try {
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
    } catch {
      // Ignore storage quota errors
    }
  }, [sessions]);

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      if (startedAtMsRef.current !== null) {
        const delta = Math.floor((Date.now() - startedAtMsRef.current) / 1000);
        setElapsedSeconds(accumulatedSecRef.current + delta);
      }
    }, 250);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    setStatusMessage('');
    startedAtMsRef.current = Date.now();
    setIsRunning(true);
  };

  const handlePause = () => {
    if (startedAtMsRef.current !== null) {
      accumulatedSecRef.current += Math.floor((Date.now() - startedAtMsRef.current) / 1000);
      startedAtMsRef.current = null;
    }
    setElapsedSeconds(accumulatedSecRef.current);
    setIsRunning(false);
  };

  const handleStopAndSave = () => {
    let totalSec = accumulatedSecRef.current;
    if (isRunning && startedAtMsRef.current !== null) {
      totalSec += Math.floor((Date.now() - startedAtMsRef.current) / 1000);
    }
    setIsRunning(false);
    startedAtMsRef.current = null;

    if (totalSec < 5) {
      setStatusMessage('Practice for at least 5 seconds before saving a session.');
      accumulatedSecRef.current = totalSec;
      setElapsedSeconds(totalSec);
      return;
    }

    const newSession: PracticeSession = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label: sessionLabel.trim() || 'Music Practice Session',
      durationSeconds: totalSec,
      completedAt: new Date().toISOString(),
    };

    setSessions((prev) => [newSession, ...prev]);
    accumulatedSecRef.current = 0;
    setElapsedSeconds(0);
    setStatusMessage(`Saved "${newSession.label}" (${formatDurationSeconds(totalSec).hhmmss}) to local history.`);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    startedAtMsRef.current = null;
    accumulatedSecRef.current = 0;
    setElapsedSeconds(0);
    setStatusMessage('');
  };

  const handleDeleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearAllSessions = () => {
    setSessions([]);
    setStatusMessage('Local session history cleared.');
  };

  // Compute daily and rolling 7-day weekly summaries
  const now = new Date();
  const sevenDaysAgoMs = now.getTime() - 7 * 24 * 60 * 60 * 1000;

  const todaySeconds = sessions
    .filter((s) => isSameLocalDay(new Date(s.completedAt), now))
    .reduce((sum, s) => sum + s.durationSeconds, 0);

  const weeklySeconds = sessions
    .filter((s) => new Date(s.completedAt).getTime() >= sevenDaysAgoMs)
    .reduce((sum, s) => sum + s.durationSeconds, 0);

  const todayMinutes = todaySeconds / 60;
  const weeklyMinutes = weeklySeconds / 60;

  const dailyGoalPct = Math.min(100, (todayMinutes / Math.max(1, settings.dailyGoalMinutes)) * 100);
  const weeklyGoalPct = Math.min(100, (weeklyMinutes / Math.max(1, settings.weeklyGoalMinutes)) * 100);

  const liveClock = formatDurationSeconds(elapsedSeconds);
  const summaryCopy = `RajMusicBox Practice Summary | Today: ${todayMinutes.toFixed(1)} / ${settings.dailyGoalMinutes} min (${dailyGoalPct.toFixed(0)}%) | Last 7 Days: ${weeklyMinutes.toFixed(1)} / ${settings.weeklyGoalMinutes} min (${weeklyGoalPct.toFixed(0)}%) | Total Saved Sessions: ${sessions.length}`;

  return (
    <div className="space-y-8">
      {/* Live Timer & Controls */}
      <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-[#FAF8F2] dark:bg-[#121217] p-6 sm:p-8 text-center">
        <div className="inline-flex rounded-xl border border-[#D8CCF5] dark:border-[#392B5E] bg-white dark:bg-[#18181D] p-1 mb-5">
          <button
            type="button"
            onClick={() => {
              setCountdownRunning(false);
              setTimerMode('stopwatch');
            }}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              timerMode === 'stopwatch' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Stopwatch
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              setTimerMode('countdown');
            }}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              timerMode === 'countdown' ? 'bg-[#7C3AED] text-white' : 'text-[#5B4B75] dark:text-[#B9ADD2]'
            }`}
          >
            Countdown Timer
          </button>
        </div>

        {timerMode === 'countdown' ? (
          <div className="space-y-4">
            <div className="font-mono tabular-nums text-5xl sm:text-6xl font-extrabold tracking-tight text-[#7C3AED] dark:text-[#06B6D4]">
              {formatDurationSeconds(countdownRemaining).mmss}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[5, 10, 15, 25, 30, 45].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setCountdownRunning(false);
                    setCountdownMinutes(m);
                    setCountdownRemaining(m * 60);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${
                    countdownMinutes === m
                      ? 'bg-[#7C3AED] border-[#7C3AED] text-white'
                      : 'border-[#E2DFD7] dark:border-[#2C2C36] text-[#171717] dark:text-[#F5F5F7]'
                  }`}
                >
                  {m} min
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setCountdownRunning((r) => !r)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-bold cursor-pointer"
              >
                {countdownRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                <span>{countdownRunning ? 'Pause' : 'Start Countdown'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setCountdownRunning(false);
                  setCountdownRemaining(countdownMinutes * 60);
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-sm font-semibold text-[#171717] dark:text-[#F5F5F7] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
            {statusMessage && (
              <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">{statusMessage}</p>
            )}
          </div>
        ) : (
          <>
        <p className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">
          {isRunning ? 'Session In Progress' : elapsedSeconds > 0 ? 'Session Paused' : 'Ready to Practice'}
        </p>

        <div className="mt-2 font-mono tabular-nums text-5xl sm:text-6xl font-extrabold tracking-tight text-[#171717] dark:text-[#F5F5F7]">
          {liveClock.hhmmss}
        </div>

        <div className="mt-5 max-w-md mx-auto">
          <label htmlFor="pt-label" className="sr-only">
            Practice focus or instrument
          </label>
          <input
            id="pt-label"
            type="text"
            maxLength={80}
            value={sessionLabel}
            onChange={(e) => setSessionLabel(e.target.value)}
            placeholder="What are you practicing? (e.g., Piano Arpeggios)"
            className="w-full text-center rounded-xl border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] px-4 py-2.5 text-sm font-medium text-[#171717] dark:text-[#F5F5F7] focus:border-[#7C3AED] focus:outline-none"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {!isRunning ? (
            <button
              type="button"
              onClick={handleStart}
              className="inline-flex items-center justify-center gap-2 min-w-[140px] px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white text-sm sm:text-base font-bold shadow-sm hover:opacity-95 transition-opacity"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{elapsedSeconds > 0 ? 'Resume' : 'Start Timer'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center justify-center gap-2 min-w-[140px] px-6 py-3 rounded-xl bg-[#171717] dark:bg-[#2E2E3A] text-white text-sm sm:text-base font-bold hover:opacity-90 transition-opacity"
            >
              <Pause className="w-4 h-4" />
              <span>Pause</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleStopAndSave}
            disabled={elapsedSeconds === 0 && !isRunning}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border border-[#7C3AED]/40 bg-[#F4F0FE] dark:bg-[#231D35] text-[#7C3AED] dark:text-[#A78BFA] hover:bg-[#7C3AED] hover:text-white disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Stop &amp; Save</span>
          </button>

          <button
            type="button"
            onClick={handleResetTimer}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border border-[#E2DFD7] dark:border-[#2C2C36] bg-white dark:bg-[#18181D] text-[#171717] dark:text-[#F5F5F7] hover:border-[#7C3AED] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        {statusMessage && (
          <p className="mt-4 text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
            {statusMessage}
          </p>
        )}
          </>
        )}
      </div>

      {/* Practice Goals & Progress */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-white dark:bg-[#15151B] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">Daily Practice Goal</p>
              <p className="mt-0.5 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {todayMinutes.toFixed(1)} / {settings.dailyGoalMinutes} min
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <label htmlFor="pt-daily-goal" className="text-xs text-[#737373] dark:text-[#A1A1AA]">
                Goal:
              </label>
              <input
                id="pt-daily-goal"
                type="number"
                min={5}
                max={600}
                value={settings.dailyGoalMinutes}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    dailyGoalMinutes: Math.max(5, Math.min(600, Number(e.target.value) || 30)),
                  }))
                }
                className="w-18 rounded-lg border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-2 py-1 font-mono text-xs font-semibold text-[#171717] dark:text-[#F5F5F7]"
              />
            </div>
          </div>

          <div className="h-2.5 w-full rounded-full bg-[#EFECE5] dark:bg-[#252532] overflow-hidden">
            <div
              style={{ width: `${dailyGoalPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] transition-all duration-300"
            />
          </div>
          <p className="text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
            {dailyGoalPct.toFixed(0)}% of today&apos;s target completed
          </p>
        </div>

        <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] bg-white dark:bg-[#15151B] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">
                Weekly Summary (Last 7 Days)
              </p>
              <p className="mt-0.5 font-mono tabular-nums text-xl font-bold text-[#171717] dark:text-[#F5F5F7]">
                {weeklyMinutes.toFixed(1)} / {settings.weeklyGoalMinutes} min
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <label htmlFor="pt-weekly-goal" className="text-xs text-[#737373] dark:text-[#A1A1AA]">
                Goal:
              </label>
              <input
                id="pt-weekly-goal"
                type="number"
                min={15}
                max={3000}
                value={settings.weeklyGoalMinutes}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    weeklyGoalMinutes: Math.max(15, Math.min(3000, Number(e.target.value) || 180)),
                  }))
                }
                className="w-20 rounded-lg border border-[#E2DFD7] dark:border-[#2C2C36] bg-[#FAF8F2] dark:bg-[#121217] px-2 py-1 font-mono text-xs font-semibold text-[#171717] dark:text-[#F5F5F7]"
              />
            </div>
          </div>

          <div className="h-2.5 w-full rounded-full bg-[#EFECE5] dark:bg-[#252532] overflow-hidden">
            <div
              style={{ width: `${weeklyGoalPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] transition-all duration-300"
            />
          </div>
          <p className="text-xs font-mono text-[#737373] dark:text-[#8E8E9A]">
            {weeklyGoalPct.toFixed(0)}% of 7-day goal · {sessions.length} total saved{' '}
            {sessions.length === 1 ? 'session' : 'sessions'}
          </p>
        </div>
      </div>

      {/* Session History */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#171717] dark:text-[#F5F5F7]">
            Saved Practice History
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <CopyButton text={summaryCopy} label="Copy Summary" />
            {sessions.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllSessions}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold border border-[#E2DFD7] dark:border-[#2C2C36] text-[#737373] hover:text-red-600 hover:border-red-400 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )}
          </div>
        </div>

        {sessions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DFDCD3] dark:border-[#2C2C36] p-8 text-center">
            <p className="text-sm font-semibold text-[#171717] dark:text-[#F5F5F7]">
              No practice sessions logged yet
            </p>
            <p className="mt-1 text-xs text-[#737373] dark:text-[#A1A1AA]">
              Press Start Timer above, practice for at least 5 seconds, and click Stop &amp; Save to build your local practice log.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#EFECE5] dark:border-[#262632] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF8F2] dark:bg-[#121217] border-b border-[#EFECE5] dark:border-[#262632] text-xs font-semibold text-[#737373] dark:text-[#A1A1AA]">
                    <th className="py-3 px-4">Practice Focus</th>
                    <th className="py-3 px-4">Date &amp; Time</th>
                    <th className="py-3 px-4 text-right">Duration</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE8] dark:divide-[#24242E] text-sm">
                  {sessions.map((s) => {
                    const dt = new Date(s.completedAt);
                    return (
                      <tr key={s.id} className="hover:bg-[#FAF8F2]/60 dark:hover:bg-[#1D1D25]">
                        <td className="py-3 px-4 font-medium text-[#171717] dark:text-[#F5F5F7]">
                          {s.label}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#737373] dark:text-[#A1A1AA] whitespace-nowrap">
                          {dt.toLocaleDateString()} · {dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </td>
                        <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-[#7C3AED] dark:text-[#A78BFA] whitespace-nowrap">
                          {formatDurationSeconds(s.durationSeconds).hhmmss}
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteSession(s.id)}
                            aria-label={`Delete ${s.label} session`}
                            className="p-1.5 rounded-lg text-[#737373] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Explicit Local Storage Notice */}
      <div className="rounded-2xl border border-[#E5E0F5] dark:border-[#2B2542] bg-[#FAF8FF] dark:bg-[#161422] p-4 flex items-start gap-3">
        <Info className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs leading-relaxed text-[#525252] dark:text-[#B8B5C8]">
          <strong className="font-semibold text-[#171717] dark:text-[#F5F5F7]">
            Local Browser Storage Notice:
          </strong>{' '}
          Your practice history and daily/weekly goals are stored exclusively inside your browser&apos;s{' '}
          <code className="font-mono">localStorage</code> on this device. No practice logs are transmitted to external servers. Clearing site data or opening another browser will start a fresh log.
        </p>
      </div>
    </div>
  );
}
