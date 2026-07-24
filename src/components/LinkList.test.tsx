import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LinkList } from './LinkList';

describe('LinkList', () => {
  it('shows an empty state with no links', () => {
    render(<LinkList links={[]} onRefresh={vi.fn()} onDelete={vi.fn()} />);
    expect(screen.getByText(/no links yet/i)).toBeInTheDocument();
  });

  it('renders a short link as a clickable link when shortUrl is present', () => {
    render(
      <LinkList
        links={[{ code: 'abc', url: 'https://example.com', shortUrl: 'http://x/abc' }]}
        onRefresh={vi.fn()}
        onDelete={vi.fn()}
      />
    );
    const link = screen.getByRole('link', { name: 'http://x/abc' });
    expect(link).toHaveAttribute('href', 'http://x/abc');
  });

  it('falls back to plain text code when shortUrl is absent', () => {
    render(
      <LinkList links={[{ code: 'abc', url: 'https://example.com' }]} onRefresh={vi.fn()} onDelete={vi.fn()} />
    );
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
    expect(screen.getByText('abc')).toBeInTheDocument();
  });

  it('shows a dash when clickCount is missing, the real count otherwise', () => {
    render(
      <LinkList
        links={[
          { code: 'a', url: 'https://x', clickCount: 5 },
          { code: 'b', url: 'https://y' },
        ]}
        onRefresh={vi.fn()}
        onDelete={vi.fn()}
      />
    );
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();
  });

  it('calls onRefresh and onDelete with the right code', () => {
    const onRefresh = vi.fn();
    const onDelete = vi.fn();
    render(
      <LinkList
        links={[{ code: 'abc', url: 'https://example.com' }]}
        onRefresh={onRefresh}
        onDelete={onDelete}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /refresh/i }));
    fireEvent.click(screen.getByRole('button', { name: /delete/i }));

    expect(onRefresh).toHaveBeenCalledWith('abc');
    expect(onDelete).toHaveBeenCalledWith('abc');
  });
});
