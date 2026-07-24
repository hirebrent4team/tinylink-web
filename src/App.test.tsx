import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { App } from './App';
import { ApiError } from './api';

vi.mock('./api', async () => {
  const actual = await vi.importActual<typeof import('./api')>('./api');
  return {
    ...actual,
    createLink: vi.fn(),
    getLink: vi.fn(),
    deleteLink: vi.fn(),
  };
});

import { createLink, getLink, deleteLink } from './api';

const mockedCreateLink = vi.mocked(createLink);
const mockedGetLink = vi.mocked(getLink);
const mockedDeleteLink = vi.mocked(deleteLink);

beforeEach(() => {
  localStorage.clear();
  mockedCreateLink.mockReset();
  mockedGetLink.mockReset();
  mockedDeleteLink.mockReset();
});

describe('App', () => {
  it('starts with the empty-state message', () => {
    render(<App />);
    expect(screen.getByText(/no links yet/i)).toBeInTheDocument();
  });

  it('creating a link adds it to the list and persists it', async () => {
    mockedCreateLink.mockResolvedValue({
      code: 'abc',
      url: 'https://example.com',
      shortUrl: 'http://127.0.0.1:3000/abc',
    });
    render(<App />);

    fireEvent.change(screen.getByPlaceholderText(/example.com/i), {
      target: { value: 'https://example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /shorten/i }));

    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'http://127.0.0.1:3000/abc' })).toBeInTheDocument();
    });

    // persisted, not just held in component state
    expect(JSON.parse(localStorage.getItem('tinylink.links')!)).toHaveLength(1);
  });

  it('refreshing a link updates its click count', async () => {
    localStorage.setItem(
      'tinylink.links',
      JSON.stringify([{ code: 'abc', url: 'https://example.com', clickCount: 0 }])
    );
    mockedGetLink.mockResolvedValue({
      code: 'abc',
      url: 'https://example.com',
      clickCount: 3,
    });
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /refresh/i }));

    await waitFor(() => {
      expect(screen.getByText('3')).toBeInTheDocument();
    });
  });

  it('deleting a link removes it from the list', async () => {
    localStorage.setItem(
      'tinylink.links',
      JSON.stringify([{ code: 'abc', url: 'https://example.com' }])
    );
    mockedDeleteLink.mockResolvedValue(undefined);
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /delete/i }));

    await waitFor(() => {
      expect(screen.getByText(/no links yet/i)).toBeInTheDocument();
    });
  });

  it('shows the server error message when refresh fails', async () => {
    localStorage.setItem(
      'tinylink.links',
      JSON.stringify([{ code: 'abc', url: 'https://example.com' }])
    );
    mockedGetLink.mockRejectedValue(new ApiError(404, 'link not found'));
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /refresh/i }));

    await waitFor(() => {
      expect(screen.getByText('link not found')).toBeInTheDocument();
    });
  });
});
