import { describe, it, expect } from 'vitest';
import { CATEGORIES, getCategoryBySlug } from '@/data/products';

describe('products data', () => {
  it('exposes 5 categories', () => {
    expect(CATEGORIES).toHaveLength(5);
    expect(CATEGORIES.map((c) => c.slug).sort()).toEqual(
      ['etc', 'heavy', 'horizontal', 'vacuum', 'vertical']
    );
  });

  it('finds a category by slug', () => {
    const horizontal = getCategoryBySlug('horizontal');
    expect(horizontal).toBeDefined();
    expect(horizontal?.models.length).toBeGreaterThan(0);
  });

  it('returns undefined for an unknown slug', () => {
    expect(getCategoryBySlug('unknown')).toBeUndefined();
  });

  it('every category carries dropdown group labels', () => {
    expect(CATEGORIES.every((c) => c.groupLabel.length > 0 && c.groupLabelEn.length > 0)).toBe(
      true
    );
  });

  it('each horizontal model has features', () => {
    const horizontal = getCategoryBySlug('horizontal');
    expect(horizontal?.models.every((m) => m.features.length > 0)).toBe(true);
  });

  it('horizontal category has a spec table', () => {
    const horizontal = getCategoryBySlug('horizontal');
    expect(horizontal?.specs?.rows.length).toBeGreaterThan(0);
  });
});
