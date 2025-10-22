
import React from 'react';
import AudioControls from './AudioControls';
import { LoadingSpinner, BotIcon } from './Icons';
import type { AppData } from '../types';
import { sanitizeHtml } from '../utils/helpers';

interface CounselingSectionProps {
  error: string | null;
  counselingHtml: string;
  counselingPlaintext: string;
  loading: boolean;
  data: AppData;
}

const proseStyles = "prose prose-invert prose-sm md:prose-base max-w-none prose-headings:text-orange-400 prose-h2:text-xl prose-h4:text-base prose-h4:font-semibold prose-h4:mt-5 prose-h4:mb-2 prose-strong:font-semibold prose-strong:text-yellow-200 prose-strong:bg-yellow-500/15 prose-strong:px-1.5 prose-strong:py-0.5 prose-strong:rounded-md prose-ul:list-disc prose-ul:pl-6 prose-li:mb-3";

export default function CounselingSection({ error, counselingHtml, counselingPlaintext, loading, data }: CounselingSectionProps) {
  const isInitialState = !loading && !error && !data.resolvedType;

  return (
    <section className="bg-gray-900 rounded-xl border border-gray-800 shadow-lg p-5 flex flex-col" aria-label="AI-generated patient counseling">
      <header className="flex items-center justify-between mb-4 pb-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <BotIcon aria-hidden="true" />
          <div>
            <h2 className="text-lg font-semibold text-white">AI-Generated Counseling</h2>
            <p className="text-sm text-gray-400">Simplified guidance for patients.</p>
          </div>
        </div>
        <AudioControls text={counselingPlaintext} disabled={!counselingPlaintext || loading} />
      </header>

      {error && (
        <div role="alert" className="mb-3 rounded-lg border border-red-800 bg-red-900/30 px-4 py-3 text-sm text-red-300">
          <strong>Error:</strong> {error}
        </div>
      )}

      <div className="flex-grow">
        {loading && !counselingHtml && (
          <div className="flex items-center justify-center h-full" role="status" aria-live="polite">
            <LoadingSpinner />
            <span className="sr-only">Generating counseling content...</span>
          </div>
        )}

        {isInitialState && (
          <div className="text-gray-400 h-full flex flex-col items-center justify-center text-center">
            <BotIcon className="w-12 h-12 mb-2" aria-hidden="true" />
            <p>Enter a medication or health topic to get started.</p>
            <p className="text-xs text-gray-500">AI-generated counseling points will appear here.</p>
          </div>
        )}

        <div className={proseStyles} dangerouslySetInnerHTML={{ __html: sanitizeHtml(counselingHtml) }} role="article" aria-live="polite" />
      </div>

      <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500">
        <strong>Disclaimer:</strong> For educational purposes only. This is not medical advice. Consult a healthcare professional for any health concerns.
      </div>
    </section>
  );
}