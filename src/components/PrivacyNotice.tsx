import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function PrivacyNotice({
  text = 'All audio decoding, analysis, synthesis, and export happen locally inside your browser using the Web Audio API. Your audio files are never uploaded to external servers.',
}: {
  text?: string;
}) {
  return (
    <div className="rounded-2xl border border-[#DDD2FA] dark:border-[#342657] bg-[#F8F5FF] dark:bg-[#160F29] p-4 flex items-start gap-3">
      <ShieldCheck className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />
      <p className="text-xs leading-relaxed text-[#4C1D95] dark:text-[#D5C9EE]">
        <strong className="font-semibold text-[#24133D] dark:text-[#F5F2FF]">Local Privacy Guarantee:</strong>{' '}
        {text}
      </p>
    </div>
  );
}
