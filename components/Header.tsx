
import React from 'react';
import type { SearchMode } from '../types';
import { SearchIcon } from './Icons';

interface HeaderProps {
  query: string;
  setQuery: (q: string) => void;
  mode: SearchMode;
  setMode: (m: SearchMode) => void;
  onSearch: () => void;
  loading: boolean;
}

const ModeButton: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  title: string;
  className?: string;
}> = ({ label, isActive, onClick, title, className = '' }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-orange-500 text-white'
        : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
    } ${className}`}
    title={title}
  >
    {label}
  </button>
);

export default function Header({ query, setQuery, mode, setMode, onSearch, loading }: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800">
      <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-shrink-0">
          <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
            AI Patient Counseling Assistant
          </h1>
          <p className="text-sm text-gray-400">Evidence-linked research + AI-powered counseling</p>
        </div>

        <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
          <div className="inline-flex rounded-md shadow-sm" role="group" aria-label="Search mode selection">
            <ModeButton label="Auto" isActive={mode === 'auto'} onClick={() => setMode('auto')} title="Auto-detect drug or topic" className="rounded-l-md" />
            <ModeButton label="Drug" isActive={mode === 'drug'} onClick={() => setMode('drug')} title="Force drug search" />
            <ModeButton label="Topic" isActive={mode === 'topic'} onClick={() => setMode('topic')} title="Force health topic search" className="rounded-r-md"/>
          </div>

          <div className="flex gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch()}
              placeholder="e.g., metformin, asthma..."
              className="w-full md:w-80 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-base text-gray-100 placeholder:text-gray-500 transition"
              aria-label="Search for medication or health topic"
              type="search"
            />
            <button
              onClick={onSearch}
              disabled={loading}
              className="rounded-md bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
              title="Search and generate"
              aria-label={loading ? "Searching..." : "Search and generate counseling"}
            >
              <SearchIcon />
              {loading ? "..." : "Search"}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
