import { useState } from 'react';
import type { Settings } from '../storage';

interface Props {
  settings: Settings;
  onChange: (settings: Settings) => void;
}

export function SettingsForm({ settings, onChange }: Props) {
  const [baseUrl, setBaseUrl] = useState(settings.baseUrl);
  const [apiKey, setApiKey] = useState(settings.apiKey);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onChange({ baseUrl: baseUrl.trim(), apiKey });
  }

  return (
    <form onSubmit={handleSubmit} className="settings-form">
      <label>
        API base URL
        <input
          type="text"
          value={baseUrl}
          onChange={(e) => setBaseUrl(e.target.value)}
          placeholder="http://127.0.0.1:3000"
        />
      </label>
      <label>
        API key
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          autoComplete="off"
        />
      </label>
      <button type="submit">Save</button>
    </form>
  );
}
