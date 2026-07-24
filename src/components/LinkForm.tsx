import { useState } from 'react';

interface Props {
  onSubmit: (url: string) => Promise<void>;
}

function isHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false; // not even a url
  }
}

export function LinkForm({ onSubmit }: Props) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isHttpUrl(url)) {
      setError('enter a valid http or https URL');
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(url);
      setUrl('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'failed to create link');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="link-form">
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com/some/long/page"
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Creating...' : 'Shorten'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
