import { describe, it, expect } from 'vitest';
import { escapeHtml } from '@/lib/escape-html';

describe('escapeHtml', () => {
  it('escapes basic HTML metacharacters', () => {
    expect(escapeHtml('<script>alert(1)</script>')).toBe(
      '&lt;script&gt;alert(1)&lt;/script&gt;'
    );
  });

  it('escapes ampersand', () => {
    expect(escapeHtml('A & B')).toBe('A &amp; B');
  });

  it('escapes both quote types', () => {
    expect(escapeHtml(`"hi" 'there'`)).toBe('&quot;hi&quot; &#39;there&#39;');
  });

  it('returns empty string for null/undefined', () => {
    expect(escapeHtml(null)).toBe('');
    expect(escapeHtml(undefined)).toBe('');
  });

  it('passes through plain text unchanged', () => {
    expect(escapeHtml('안녕하세요 123')).toBe('안녕하세요 123');
  });
});
