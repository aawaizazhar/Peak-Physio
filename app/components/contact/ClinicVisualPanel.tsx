'use client';

import React, { useState } from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

export function ClinicVisualPanel({
  photoSlot,
  addressFull,
  street,
  cityLine,
  directionsUrl,
  practicalNotes,
}: {
  photoSlot: React.ReactNode;
  addressFull: string;
  street: string;
  cityLine: string;
  directionsUrl: string;
  practicalNotes: readonly string[];
}) {
  const [viewMode, setViewMode] = useState<'photo' | 'directions'>('photo');

  return (
    <div className="bg-surface border border-hairline rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-hairline bg-canvas">
        <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-subtle">
          Clinic Exterior &amp; Arrival
        </span>
        <div role="tablist" aria-label="Clinic visual view" className="inline-flex gap-1">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'photo'}
            onClick={() => setViewMode('photo')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
              viewMode === 'photo'
                ? 'bg-forest text-white'
                : 'text-ink-muted hover:text-ink bg-surface border border-hairline'
            }`}
          >
            Clinic Photo
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'directions'}
            onClick={() => setViewMode('directions')}
            className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
              viewMode === 'directions'
                ? 'bg-forest text-white'
                : 'text-ink-muted hover:text-ink bg-surface border border-hairline'
            }`}
          >
            Arrival Info
          </button>
        </div>
      </div>

      {viewMode === 'photo' ? (
        <div className="relative aspect-[16/10] w-full bg-stone">{photoSlot}</div>
      ) : (
        <div className="p-6 space-y-4 bg-stone/50">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-forest shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-ink-muted space-y-1">
              <p className="font-semibold text-ink">{street}</p>
              <p>{cityLine}</p>
              <p className="text-xs text-ink-subtle">{addressFull}</p>
            </div>
          </div>
          <ul className="space-y-1.5 text-sm text-ink-muted pl-7 list-disc">
            {practicalNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <div className="pl-7">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark underline underline-offset-4"
            >
              <span>Open in Google Maps</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
