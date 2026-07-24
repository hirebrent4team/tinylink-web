import { describe, expect, it, beforeEach } from 'vitest';
import { loadSettings, saveSettings, loadLinks, saveLinks } from './storage';

beforeEach(() => {
  localStorage.clear();
});

describe('settings', () => {
  it('returns a sane default when nothing is stored', () => {
    const settings = loadSettings();
    expect(settings.baseUrl).toBe('http://127.0.0.1:3000');
    expect(settings.apiKey).toBe('');
  });

  it('round-trips through localStorage', () => {
    saveSettings({ baseUrl: 'http://example.com', apiKey: 'k' });
    expect(loadSettings()).toEqual({ baseUrl: 'http://example.com', apiKey: 'k' });
  });

  it('falls back to defaults on corrupt stored data', () => {
    localStorage.setItem('tinylink.settings', 'not json');
    expect(loadSettings().baseUrl).toBe('http://127.0.0.1:3000');
  });
});

describe('links', () => {
  it('starts empty', () => {
    expect(loadLinks()).toEqual([]);
  });

  it('round-trips through localStorage', () => {
    const links = [{ code: 'abc', url: 'https://example.com' }];
    saveLinks(links);
    expect(loadLinks()).toEqual(links);
  });
});
