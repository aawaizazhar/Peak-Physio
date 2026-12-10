'use client';

import React, { useState, useId } from 'react';
import { Plus } from 'lucide-react';

export type FaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-button-${idx}`;

        return (
          <div key={idx} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-5 flex items-start justify-between gap-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm cursor-pointer"
              >
                <span className="text-base sm:text-lg font-medium text-ink group-hover:text-forest transition-colors">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-7 h-7 rounded-md border flex items-center justify-center shrink-0 transition-colors duration-150 ${
                    isOpen
                      ? 'bg-forest text-white border-forest'
                      : 'bg-surface text-ink-muted border-hairline group-hover:border-forest/40'
                  }`}
                >
                  <Plus
                    size={16}
                    className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
                  />
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pb-5 pr-10 text-sm sm:text-base text-ink-muted leading-relaxed"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
