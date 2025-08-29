
export type SearchMode = "auto" | "drug" | "topic";

export interface MedlineLink {
  title: string;
  url: string;
  author?: string;
}

export interface HealthTopic {
  title: string;
  summaryHtml: string;
  url:string;
  group?: string[];
}

export interface DrugData {
  resolvedType: "drug";
  rxcui?: string | null;
  rxClass?: string[];
  openFda?: any | null;
  medlineDrugLink?: MedlineLink | null;
}

export interface TopicData {
  resolvedType: "topic";
  topic: HealthTopic | null;
}

export type AppData = (DrugData | TopicData) & { resolvedType: "drug" | "topic" | null };
