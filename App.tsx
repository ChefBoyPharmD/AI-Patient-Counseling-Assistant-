
import React, { useState, useEffect, useCallback } from 'react';
import type { AppData, SearchMode } from './types';
import * as apiService from './services/apiService';
import * as geminiService from './services/geminiService';
import Header from './components/Header';
import CounselingSection from './components/CounselingSection';
import ResearchSection from './components/ResearchSection';
import { stripHtml, stripEmojis } from './utils/helpers';

const FocusRing = () => (
  <style>{`
    :focus-visible {
      outline: 2px solid #fb923c !important;
      outline-offset: 2px;
    }
  `}</style>
);

export default function App() {
  const [query, setQuery] = useState<string>("metformin");
  const [loading, setLoading] = useState<boolean>(false);
  const [mode, setMode] = useState<SearchMode>("auto");
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AppData>({ resolvedType: null });
  const [counselingText, setCounselingText] = useState<string>('');

  const onSearch = useCallback(async () => {
    setError(null);
    setLoading(true);
    setData({ resolvedType: null });
    setCounselingText('');

    try {
      const q = query.trim();
      if (!q) throw new Error("Please enter a medication or health topic.");

      let searchData: AppData = { resolvedType: null };

      const forceDrug = mode === "drug";
      const forceTopic = mode === "topic";
      
      let rxcui: string | null = null;
      if (!forceTopic) {
        rxcui = await apiService.fetchRxCuiByName(q);
      }

      if (rxcui && !forceTopic) {
        // DRUG path
        const [openFdaDoc, medlineLink, classes] = await Promise.all([
          apiService.fetchOpenFdaLabelByQuery({ name: q, rxcui }),
          apiService.fetchMedlinePlusDrugByRxCui(rxcui),
          apiService.fetchRxClass(rxcui),
        ]);

        searchData = {
          resolvedType: "drug",
          rxcui,
          openFda: openFdaDoc,
          medlineDrugLink: medlineLink,
          rxClass: classes,
        };
      } else {
        // TOPIC path
        const topic = await apiService.fetchMedlinePlusTopic(q);
        if (!topic) throw new Error("No results found. Try a different term.");
        searchData = { resolvedType: "topic", topic };
      }
      
      setData(searchData);

      // Generate counseling points with Gemini
      const stream = geminiService.generateCounselingPointsStream(searchData);
      for await (const chunk of stream) {
        setCounselingText(prev => prev + chunk);
      }

    } catch (e: any) {
      console.error(e);
      setError(e?.message || "An unexpected error occurred.");
      setData({ resolvedType: null });
    } finally {
      setLoading(false);
    }
  }, [query, mode]);

  useEffect(() => {
    onSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const counselingPlaintext = counselingText ? stripEmojis(stripHtml(counselingText)) : '';

  return (
    <div className="min-h-screen bg-gray-950 text-gray-200 font-sans">
      <FocusRing />
      <Header 
        query={query}
        setQuery={setQuery}
        mode={mode}
        setMode={setMode}
        onSearch={onSearch}
        loading={loading}
      />
      <main className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CounselingSection 
          error={error}
          counselingHtml={counselingText}
          counselingPlaintext={counselingPlaintext}
          loading={loading}
          data={data}
        />
        <ResearchSection 
          data={data}
          error={error}
          loading={loading}
        />
      </main>
      <footer className="mx-auto max-w-7xl px-4 pb-10 text-center text-xs text-gray-500">
        AI-generated content may be inaccurate. Verify all information with a qualified healthcare professional.
        <br />
        Sources: RxNorm, RxClass, MedlinePlus Connect, openFDA, MedlinePlus Web Service, Google Gemini.
      </footer>
    </div>
  );
}