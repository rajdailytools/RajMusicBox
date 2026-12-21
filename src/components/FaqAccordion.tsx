import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#CBECE0] dark:divide-white/10 rounded-3xl rmb-glass overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#E8F8F2]/60 dark:hover:bg-[#00322B]/60 transition-colors cursor-pointer"
            >
              <span className="text-sm sm:text-base font-bold text-[#002420] dark:text-white">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#4F7D74] dark:text-[#D8F5EE]/70 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#007D58] dark:text-[#00F5A0]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-0.5 text-sm leading-relaxed text-[#1B544B] dark:text-[#D8F5EE]/85">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
