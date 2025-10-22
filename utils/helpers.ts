import type { SectionKey } from '../constants';
import { SECTION_TITLE_MAP } from '../constants';
import DOMPurify from 'dompurify';

/**
 * Sanitizes HTML content to prevent XSS attacks.
 * Allows safe HTML tags and attributes while removing potentially malicious code.
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML string safe for rendering
 */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'u', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'a', 'div', 'span'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class'],
    ALLOW_DATA_ATTR: false,
  });
}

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

/**
 * Validates and sanitizes search query input
 * @param query - The raw search query string
 * @returns Object with validation result and cleaned query or error message
 */
export function validateSearchQuery(query: string): {
  isValid: boolean;
  cleanedQuery?: string;
  error?: string;
} {
  // Trim whitespace
  const trimmed = query.trim();

  // Check if empty
  if (!trimmed) {
    return {
      isValid: false,
      error: 'Please enter a medication or health topic.'
    };
  }

  // Check minimum length (at least 2 characters)
  if (trimmed.length < 2) {
    return {
      isValid: false,
      error: 'Search query must be at least 2 characters long.'
    };
  }

  // Check maximum length (reasonable limit of 100 characters)
  if (trimmed.length > 100) {
    return {
      isValid: false,
      error: 'Search query is too long. Please use 100 characters or less.'
    };
  }

  // Check for dangerous characters or patterns
  const dangerousPatterns = /<script|javascript:|onerror|onload/i;
  if (dangerousPatterns.test(trimmed)) {
    return {
      isValid: false,
      error: 'Invalid characters detected in search query.'
    };
  }

  // Only allow alphanumeric, spaces, hyphens, and common medical characters
  const validPattern = /^[a-zA-Z0-9\s\-',().]+$/;
  if (!validPattern.test(trimmed)) {
    return {
      isValid: false,
      error: 'Search query contains invalid characters. Please use only letters, numbers, spaces, and basic punctuation.'
    };
  }

  // Normalize multiple spaces to single space
  const cleaned = trimmed.replace(/\s+/g, ' ');

  return {
    isValid: true,
    cleanedQuery: cleaned
  };
}
