import type { LinkRecord } from './api';

const SETTINGS_KEY = 'tinylink.settings';
const LINKS_KEY = 'tinylink.links';

export interface Settings {
  baseUrl: string;
  apiKey: string;
}

// Only the base URL has a build-time default. The API key is never read
// from an import.meta.env.VITE_* var: Vite inlines those into the client
// bundle at build time, so anything put there ships in plain text to
// every visitor. The key is entered by hand in the settings form instead
// and kept in localStorage for convenience across reloads.
function defaultSettings(): Settings {
  return {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:3000',
    apiKey: '',
  };
}

export function loadSettings(): Settings {
  const raw = localStorage.getItem(SETTINGS_KEY);
  if (!raw) return defaultSettings();
  try {
    return JSON.parse(raw);
  } catch {
    return defaultSettings(); // corrupt storage, reset
  }
}

export function saveSettings(settings: Settings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function loadLinks(): LinkRecord[] {
  const raw = localStorage.getItem(LINKS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveLinks(links: LinkRecord[]): void {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
}
