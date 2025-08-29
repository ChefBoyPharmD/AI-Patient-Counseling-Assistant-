
import React from 'react';
import type { AppData } from '../types';
import DrugResearchView from './DrugResearchView';
import TopicResearchView from './TopicResearchView';
import { DocumentIcon, LoadingSpinner } from './Icons';

interface ResearchSectionProps {
  data: AppData;
  error: string | null;
  loading: boolean;
}

export default function ResearchSection({ data, error, loading }: ResearchSectionProps) {
  const isInitialState = !loading && !error && !data.resolvedType;
  return (
    <section className="bg-gray-900 rounded-xl border border-gray-800 shadow-lg p-5">
      <header className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-800">
        <DocumentIcon />
        <div>
          <h2 className="text-lg font-semibold text-white">Live Research Report</h2>
          <p className="text-sm text-gray-400">Sourced from public health APIs.</p>
        </div>
      </header>

      {loading && !data.resolvedType && <div className="flex items-center justify-center"><LoadingSpinner /></div>}
      
      {isInitialState && (
        <div className="text-gray-400 flex flex-col items-center justify-center text-center">
          <DocumentIcon className="w-12 h-12 mb-2"/>
          <p>Research data will appear here after a search.</p>
        </div>
      )}

      {data.resolvedType === "drug" && <DrugResearchView data={data} />}
      {data.resolvedType === "topic" && data.topic && <TopicResearchView topic={data.topic} />}
    </section>
  );
}
