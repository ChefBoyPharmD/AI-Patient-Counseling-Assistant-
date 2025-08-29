
import React from 'react';
import type { DrugData } from '../types';
import { SECTION_TITLE_MAP, SectionKey } from '../constants';
import { extractOpenFdaSections } from '../utils/helpers';

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
    <h3 className="text-base font-semibold text-orange-400">{title}</h3>
    <div className="mt-2">{children}</div>
  </div>
);

export default function DrugResearchView({ data }: { data: DrugData }) {
  const { rxcui, rxClass, openFda, medlineDrugLink } = data;
  const sections = extractOpenFdaSections(openFda);

  return (
    <div className="space-y-4">
      <InfoCard title="Identity">
        <div className="text-sm text-gray-300 grid grid-cols-1 md:grid-cols-2 gap-y-1 gap-x-4">
          <div><span className="text-gray-500 font-medium">RxCUI:</span> {rxcui || "—"}</div>
          <div><span className="text-gray-500 font-medium">Class:</span> {rxClass?.join(", ") || "—"}</div>
        </div>
      </InfoCard>

      <InfoCard title="Label Sections (openFDA)">
        {sections ? (
          <div className="space-y-2">
            {Object.entries(sections).map(([key, value]) => (
              <details key={key} className="rounded-md border border-gray-700/50 bg-gray-800/50 overflow-hidden">
                <summary className="cursor-pointer select-none px-3 py-2 text-sm font-medium text-gray-200 hover:bg-gray-700/50 transition-colors">
                  {SECTION_TITLE_MAP[key as SectionKey] || key}
                </summary>
                <div className="px-3 py-2 text-sm text-gray-300 whitespace-pre-wrap bg-gray-900/30 border-t border-gray-700/50">
                  {Array.isArray(value) ? value.join("\n\n") : String(value)}
                </div>
              </details>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">No structured label sections found for this product.</p>
        )}
      </InfoCard>

      {medlineDrugLink && (
        <InfoCard title="MedlinePlus (Consumer Resource)">
          <p className="text-sm text-gray-300">
            <a className="text-orange-500 hover:text-orange-400 hover:underline" href={medlineDrugLink.url} target="_blank" rel="noreferrer">
              {medlineDrugLink.title}
            </a>
          </p>
        </InfoCard>
      )}
    </div>
  );
}
