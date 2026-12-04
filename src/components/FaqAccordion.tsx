import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E7E5E0] dark:divide-[#27272F] rounded-2xl border border-[#E7E5E0] dark:border-[#27272F] bg-white dark:bg-[#18181D] overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 sm:px-6 py-4.5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F2] dark:hover:bg-[#1E1E26] transition-colors"
            >
              <span className="text-sm sm:text-base font-semibold text-[#171717] dark:text-[#F5F5F7]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#737373] dark:text-[#A1A1AA] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#7C3AED] dark:text-[#A78BFA]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm leading-relaxed text-[#525252] dark:text-[#A1A1AA]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
