
import React from 'react';
import type { HealthTopic } from '../types';
import { sanitizeHtml } from '../utils/helpers';

const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="rounded-lg border border-gray-800 bg-gray-900/50 p-4">
    <h3 className="text-base font-semibold text-orange-400">{title}</h3>
    <div className="mt-2">{children}</div>
  </div>
);

export default function TopicResearchView({ topic }: { topic: HealthTopic }) {
  return (
    <div className="space-y-4">
      <InfoCard title="Topic">
        <div className="text-sm text-gray-200 font-semibold">{topic.title}</div>
        {topic.group?.length ? (
          <div className="text-xs text-gray-400 mt-1">Groups: {topic.group.join(", ")}</div>
        ) : null}
      </InfoCard>

      <InfoCard title="MedlinePlus Summary">
        <div
          className="prose prose-invert prose-sm max-w-none text-gray-300"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(topic.summaryHtml) }}
        />
        <p className="text-sm mt-3">
          <a className="text-orange-500 hover:text-orange-400 hover:underline" href={topic.url} target="_blank" rel="noreferrer">
            View full topic on MedlinePlus →
          </a>
        </p>
      </InfoCard>
    </div>
  );
}
