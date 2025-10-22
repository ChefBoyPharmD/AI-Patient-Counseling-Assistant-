/**
 * API Service
 *
 * Centralized service for fetching drug and health topic data from multiple
 * authoritative medical sources:
 * - RxNorm API (NIH) - Drug name resolution and RxCUI identifiers
 * - RxClass API (NIH) - Drug classification
 * - openFDA API - FDA drug labels and adverse reactions
 * - MedlinePlus Connect - Consumer-friendly drug information
 * - MedlinePlus Web Service - Health topic searches
 *
 * All API calls are cached in memory to improve performance and reduce
 * redundant network requests.
 */

import type { MedlineLink, HealthTopic } from '../types';

// In-memory cache for API responses
const memCache = new Map<string, any>();

/**
 * Generic caching wrapper for API calls
 * @param key - Unique cache key for the request
 * @param fn - Async function to execute if cache miss
 * @returns Cached or freshly fetched data
 */
async function cached<T,>(key: string, fn: () => Promise<T>): Promise<T> {
  if (memCache.has(key)) return memCache.get(key);
  const val = await fn();
  memCache.set(key, val);
  return val;
}

/**
 * Resolves a drug name to its RxCUI identifier using RxNorm API
 *
 * Tries two search strategies:
 * 1. Normalized search (search=2)
 * 2. Approximate match fallback
 *
 * @param name - Drug name (brand or generic)
 * @returns RxCUI string or null if not found
 */
export async function fetchRxCuiByName(name: string): Promise<string | null> {
  const key = `rxcui:${name.toLowerCase()}`;
  return cached(key, async () => {
    const rxnavUrl = new URL("https://rxnav.nlm.nih.gov/REST/rxcui.json");
    rxnavUrl.searchParams.set("name", name);
    rxnavUrl.searchParams.set("search", "2");

    const res = await fetch(rxnavUrl.toString());
    if (!res.ok) return null;
    const json = await res.json();
    const id = json?.idGroup?.rxnormId?.[0] ?? null;

    if (!id) {
      const approx = new URL("https://rxnav.nlm.nih.gov/REST/rxcui.json");
      approx.searchParams.set("name", name);
      const r2 = await fetch(approx.toString());
      if(!r2.ok) return null;
      const j2 = await r2.json();
      return j2?.idGroup?.rxnormId?.[0] ?? null;
    }
    return id;
  });
}

/** RxClass: get drug classes for a given RxCUI */
export async function fetchRxClass(rxcui: string): Promise<string[]> {
  const key = `rxclass:${rxcui}`;
  return cached(key, async () => {
    const rxclassUrl = new URL("https://rxnav.nlm.nih.gov/REST/rxclass/class/byRxcui.json");
    rxclassUrl.searchParams.set("rxcui", rxcui);

    const res = await fetch(rxclassUrl.toString());
    if (!res.ok) return [];
    const json = await res.json();
    const classes: string[] = json?.rxclassDrugInfoList?.rxclassDrugInfo
      ?.map((x: any) => x?.rxclassMinConceptItem?.className)
      ?.filter(Boolean) || [];
    return Array.from(new Set(classes));
  });
}

/** MedlinePlus Connect (Drugs): prefer RxCUI → consumer page title & link */
export async function fetchMedlinePlusDrugByRxCui(rxcui: string): Promise<MedlineLink | null> {
  const key = `mpl-drug:${rxcui}`;
  return cached(key, async () => {
    const mplConnectUrl = new URL("https://connect.medlineplus.gov/service");
    mplConnectUrl.searchParams.set("mainSearchCriteria.v.cs", "2.16.840.1.113883.6.88");
    mplConnectUrl.searchParams.set("mainSearchCriteria.v.c", rxcui);
    mplConnectUrl.searchParams.set("informationRecipient.languageCode.c", "en");
    mplConnectUrl.searchParams.set("knowledgeResponseType", "application/json");

    const res = await fetch(mplConnectUrl.toString());
    if (!res.ok) return null;
    const json = await res.json();
    const first = json?.feed?.entry?.[0];
    if (!first) return null;
    return {
      title: first?.title?._value ?? "MedlinePlus Drug",
      url: first?.link?.[0]?.href ?? "",
      author: first?.author?.[0]?.name?._value,
    };
  });
}

/** openFDA label: try by RxCUI, else fall back to brand/generic search */
export async function fetchOpenFdaLabelByQuery({ name, rxcui }: { name: string; rxcui?: string | null }): Promise<any | null> {
  const key = `openfda:${(rxcui || name).toLowerCase()}`;
  return cached(key, async () => {
    const base = "https://api.fda.gov/drug/label.json";
    const tryUrls: string[] = [];
    if (rxcui) {
      tryUrls.push(`${base}?search=openfda.rxcui:"${encodeURIComponent(rxcui)}"&limit=1`);
    }
    const encoded = encodeURIComponent(`"${name}"`);
    tryUrls.push(`${base}?search=openfda.brand_name:${encoded}&limit=1`);
    tryUrls.push(`${base}?search=openfda.generic_name:${encoded}&limit=1`);

    for (const u of tryUrls) {
      try {
        const res = await fetch(u);
        if (res.ok) {
          const j = await res.json();
          if (j?.results?.[0]) return j.results[0];
        }
      } catch (e) {
        console.warn(`Failed to fetch from ${u}`, e);
      }
    }
    return null;
  });
}

/** MedlinePlus Web Service (Health Topics): query → XML → summary & url */
export async function fetchMedlinePlusTopic(term: string): Promise<HealthTopic | null> {
  const key = `mpl-topic:${term.toLowerCase()}`;
  return cached(key, async () => {
    const apiUrl = new URL("https://wsearch.nlm.nih.gov/ws/query");
    apiUrl.searchParams.set("db", "healthTopics");
    apiUrl.searchParams.set("term", term);
    apiUrl.searchParams.set("rettype", "topic");
    apiUrl.searchParams.set("retmax", "1");

    const res = await fetch(apiUrl.toString());
    if (!res.ok) return null;
    const xml = await res.text();
    const doc = new window.DOMParser().parseFromString(xml, "text/xml");
    const content = doc.querySelector("document > content[name='healthTopic']");
    if (!content) return null;

    const title = content.querySelector("title")?.textContent || "Health topic";
    const summaryNode = content.querySelector("full-summary") || content.querySelector("summary");
    const summaryHtml = summaryNode?.innerHTML || "No summary available.";
    const pageUrl = doc.querySelector("document")?.getAttribute("url") || "";
    const groups = Array.from(content.querySelectorAll("group")).map((g) => g.textContent || "").filter(Boolean);

    return { title, summaryHtml, url: pageUrl, group: groups };
  });
}
