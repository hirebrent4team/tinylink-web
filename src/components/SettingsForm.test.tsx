import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SettingsForm } from './SettingsForm';

describe('SettingsForm', () => {
  it('starts pre-filled with the given settings', () => {
    render(
      <SettingsForm settings={{ baseUrl: 'http://example.com', apiKey: 'k' }} onChange={vi.fn()} />
    );
    expect((screen.getByPlaceholderText(/127\.0\.0\.1/) as HTMLInputElement).value).toBe(
      'http://example.com'
    );
    expect((screen.getByLabelText(/API key/i) as HTMLInputElement).value).toBe('k');
  });

  it('calls onChange with the trimmed base url and entered key on submit', () => {
    const onChange = vi.fn();
    render(<SettingsForm settings={{ baseUrl: '', apiKey: '' }} onChange={onChange} />);

    fireEvent.change(screen.getByPlaceholderText(/127\.0\.0\.1/), {
      target: { value: '  http://example.com  ' },
    });
    fireEvent.change(screen.getByLabelText(/API key/i), {
      target: { value: 'secret' },
    });
    fireEvent.click(screen.getByRole('button', { name: /save/i }));

    expect(onChange).toHaveBeenCalledWith({ baseUrl: 'http://example.com', apiKey: 'secret' });
  });

  it('does not call onChange before submit', () => {
    const onChange = vi.fn();
    render(<SettingsForm settings={{ baseUrl: '', apiKey: '' }} onChange={onChange} />);

    fireEvent.change(screen.getByPlaceholderText(/127\.0\.0\.1/), {
      target: { value: 'http://example.com' },
    });

    expect(onChange).not.toHaveBeenCalled();
  });
});
