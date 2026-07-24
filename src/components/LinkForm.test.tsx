import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { LinkForm } from './LinkForm';

describe('LinkForm', () => {
  it('rejects a non-http url without calling onSubmit', async () => {
    const onSubmit = vi.fn();
    render(<LinkForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByPlaceholderText(/example.com/i), {
      target: { value: 'javascript:alert(1)' },
    });
    fireEvent.click(screen.getByRole('button', { name: /shorten/i }));

    await waitFor(() => {
      expect(screen.getByText(/valid http or https/i)).toBeInTheDocument();
    });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('calls onSubmit with a valid url and clears the input', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(<LinkForm onSubmit={onSubmit} />);

    const input = screen.getByPlaceholderText(/example.com/i) as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'https://example.com/page' } });
    fireEvent.click(screen.getByRole('button', { name: /shorten/i }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith('https://example.com/page');
    });
    await waitFor(() => {
      expect(input.value).toBe('');
    });
  });

  it('shows the error message when onSubmit rejects', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('server exploded'));
    render(<LinkForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByPlaceholderText(/example.com/i), {
      target: { value: 'https://example.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /shorten/i }));

    await waitFor(() => {
      expect(screen.getByText('server exploded')).toBeInTheDocument();
    });
  });
});
