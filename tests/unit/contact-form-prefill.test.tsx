/** @vitest-environment jsdom */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { ContactForm } from '@/components/ui/ContactForm';

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams('model=HB-104'),
}));

afterEach(() => cleanup());

describe('ContactForm prefill', () => {
  it('prefills productInterest when defaultModel matches an option', () => {
    render(<ContactForm defaultModel="HB-104" />);
    const select = screen.getByLabelText(/관심 제품/) as HTMLSelectElement;
    expect(select.value).toBe('HB-104');
  });

  it('renders normally when defaultModel is not provided', () => {
    render(<ContactForm />);
    const select = screen.getByLabelText(/관심 제품/) as HTMLSelectElement;
    expect(select.value).toBe('');
  });
});
