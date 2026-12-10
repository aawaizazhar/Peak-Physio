'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';

export function CopyTextButton({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-forest px-2.5 py-1.5 rounded border border-hairline bg-canvas transition-colors shrink-0 cursor-pointer"
    >
      {copied ? (
        <>
          <Check size={13} className="text-forest" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={13} aria-hidden="true" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
