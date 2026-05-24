/** @vitest-environment jsdom */
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import { ContactForm } from '@/components/ui/ContactForm';

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams('model=HB-104'),
}));

afterEach(() => cleanup());

describe('ContactForm prefill', () => {
  it('prefills productInterest when defaultModel matches an option', () => {
    render(<ContactForm defaultModel="HB-104" />);
    const trigger = screen.getByLabelText(/관심 제품/);
    expect(within(trigger).queryByText('HB-104')).not.toBeNull();
  });

  it('normalizes alias defaultModel (CONVEYOR → 컨베이어)', () => {
    render(<ContactForm defaultModel="CONVEYOR" />);
    const trigger = screen.getByLabelText(/관심 제품/);
    expect(within(trigger).queryByText('컨베이어')).not.toBeNull();
  });

  it('ignores unknown defaultModel and shows placeholder', () => {
    render(<ContactForm defaultModel="HB-NOPE" />);
    const trigger = screen.getByLabelText(/관심 제품/);
    expect(trigger.textContent).toMatch(/관심 있는 제품/);
  });

  it('renders placeholder when defaultModel is not provided', () => {
    render(<ContactForm />);
    const trigger = screen.getByLabelText(/관심 제품/);
    expect(trigger.textContent).toMatch(/관심 있는 제품/);
  });
});
