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
    <div className="rounded-2xl border border-[#00A66C]/35 dark:border-[#00F5A0]/45 bg-[#F2FBF7] dark:bg-[#00231F] p-5 space-y-4 shadow-[0_0_24px_-12px_rgba(0,245,160,0.45)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#002420] dark:text-white">{label}</p>
          <p className="text-xs font-mono text-[#1B544B] dark:text-[#D8F5EE] mt-0.5">
            {filename} · {formatBytes(blob.size)}{metaText ? ` · ${metaText}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => downloadBlob(blob, filename)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#00F5A0] to-[#00C86B] text-[#00241A] text-sm font-bold shadow-[0_6px_18px_-4px_rgba(0,245,160,0.6)] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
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
