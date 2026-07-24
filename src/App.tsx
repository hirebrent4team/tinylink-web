import { useState } from 'react';
import { createLink, deleteLink, getLink, ApiError, type LinkRecord } from './api';
import { loadSettings, saveSettings, loadLinks, saveLinks, type Settings } from './storage';
import { SettingsForm } from './components/SettingsForm';
import { LinkForm } from './components/LinkForm';
import { LinkList } from './components/LinkList';

export function App() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [links, setLinks] = useState<LinkRecord[]>(loadLinks);
  const [notice, setNotice] = useState<string | null>(null);

  function updateLinks(next: LinkRecord[]) {
    setLinks(next);
    saveLinks(next);
  }

  function updateSettings(next: Settings) {
    setSettings(next);
    saveSettings(next);
  }

  async function handleCreate(url: string) {
    const created = await createLink(settings.baseUrl, settings.apiKey, url);
    updateLinks([created, ...links]); // newest first
  }

  async function handleRefresh(code: string) {
    try {
      const updated = await getLink(settings.baseUrl, settings.apiKey, code);
      updateLinks(links.map((l) => (l.code === code ? updated : l)));
    } catch (err) {
      setNotice(err instanceof ApiError ? err.message : 'refresh failed');
    }
  }

  async function handleDelete(code: string) {
    try {
      await deleteLink(settings.baseUrl, settings.apiKey, code);
      updateLinks(links.filter((l) => l.code !== code));
    } catch (err) {
      setNotice(err instanceof ApiError ? err.message : 'delete failed');
    }
  }

  return (
    <main className="app">
      <h1>tinylink</h1>
      <SettingsForm settings={settings} onChange={updateSettings} />
      <LinkForm onSubmit={handleCreate} />
      {notice && <p className="error">{notice}</p>}
      <LinkList links={links} onRefresh={handleRefresh} onDelete={handleDelete} />
    </main>
  );
}
