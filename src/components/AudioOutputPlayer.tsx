import React, { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { downloadBlob, formatBytes } from '../utils/audioEngine';

interface AudioOutputPlayerProps {
  blob: Blob;
  filename: string;
  label?: string;
  metaText?: string;
}

export function AudioOutputPlayer({
  blob,
  filename,
  label = 'Processed Audio Preview',
  metaText,
}: AudioOutputPlayerProps) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [blob]);

  return (
    <div className="rounded-2xl border border-[#7C3AED]/30 dark:border-[#A855F7]/35 bg-[#F8F5FF] dark:bg-[#17102B] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#24133D] dark:text-[#F5F2FF]">{label}</p>
          <p className="text-xs font-mono text-[#5B4B75] dark:text-[#B9ADD2] mt-0.5">
            {filename} · {formatBytes(blob.size)}{metaText ? ` · ${metaText}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadBlob(blob, filename)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Audio</span>
        </button>
      </div>
      {url && (
        <audio
          controls
          src={url}
          preload="metadata"
          className="w-full h-11"
          aria-label={label}
        />
      )}
    </div>
  );
}
