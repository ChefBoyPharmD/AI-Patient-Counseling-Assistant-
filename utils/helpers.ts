import type { SectionKey } from '../constants';
import { SECTION_TITLE_MAP } from '../constants';

export function extractOpenFdaSections(doc: any | null | undefined) {
  if (!doc) return null;
  const out: Partial<Record<SectionKey, any>> = {};
  for (const key of Object.keys(SECTION_TITLE_MAP) as SectionKey[]) {
    if (doc[key]) {
      out[key] = doc[key];
    }
  }
  return Object.keys(out).length ? out : null;
}

export function escapeHtml(str: string) {
  // Fix: Replace `replaceAll` with `replace` and a global regex for wider JavaScript environment compatibility.
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

let div: HTMLDivElement | null = null;
export function stripHtml(html: string): string {
  if (typeof window === 'undefined') return '';
  if (!div) {
    div = document.createElement("div");
  }
  div.innerHTML = html;
  return (div.textContent || div.innerText || "").trim();
}

export function stripEmojis(str: string): string {
  // Regex to remove a wide range of emoji characters
  const emojiRegex = /(\u00a9|\u00ae|[\u2000-\u3300]|\ud83c[\ud000-\udfff]|\ud83d[\ud000-\udfff]|\ud83e[\ud000-\udfff])/g;
  return str.replace(emojiRegex, '').replace(/\s+/g, ' ').trim();
}
