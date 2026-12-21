import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function PrivacyNotice({
  text = 'All audio decoding, analysis, synthesis, and export happen locally inside your browser using the Web Audio API. Your audio files are never uploaded to external servers.',
}: {
  text?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#00A66C]/25 dark:border-[#00F5A0]/30 bg-[#F2FBF7] dark:bg-[#00231F]/80 p-4 flex items-start gap-3">
      <ShieldCheck className="w-4 h-4 text-[#00A66C] dark:text-[#00F5A0] shrink-0 mt-0.5" aria-hidden="true" />
      <p className="text-xs leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]">
        <strong className="font-semibold text-[#002420] dark:text-white">Local Privacy Guarantee:</strong>{' '}
        {text}
      </p>
    </div>
  );
}
