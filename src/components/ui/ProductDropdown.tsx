'use client';
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type FocusEvent as ReactFocusEvent } from 'react';

export interface ProductOption {
  value: string;
  label: string;
  caption?: string;
}

export interface ProductOptionGroup {
  label: string;
  labelEn: string;
  items: ProductOption[];
}

export const PRODUCT_GROUPS: ProductOptionGroup[] = [
  {
    label: '수평형',
    labelEn: 'Horizontal',
    items: [
      { value: 'HB-104', label: 'HB-104' },
      { value: 'HB-102', label: 'HB-102', caption: '탈기모터' },
    ],
  },
  {
    label: '수직형',
    labelEn: 'Vertical',
    items: [
      { value: 'HB-104V', label: 'HB-104V' },
    ],
  },
  {
    label: '중량물용',
    labelEn: 'Heavy Duty',
    items: [
      { value: 'HB-104-20K', label: 'HB-104-20K' },
      { value: 'HB-3620A', label: 'HB-3620A' },
    ],
  },
  {
    label: '진공포장',
    labelEn: 'Vacuum',
    items: [
      { value: 'M-22', label: 'M-22'},
      { value: 'M-33', label: 'M-33'},
      { value: 'M-430', label: 'M-430', caption: '벨트식' },
    ],
  },
  {
    label: '기타',
    labelEn: 'Etc',
    items: [
      { value: '컨베이어', label: '컨베이어' },
      { value: '계량기', label: '계량기' },
    ],
  },
  {
    label: '일반 문의',
    labelEn: 'General',
    items: [
      { value: '일반 문의 (부품 및 A/S)', label: '일반 문의', caption: '부품 및 A/S 등' },
    ],
  },
];

const MODEL_ALIASES: Record<string, string> = {
  CONVEYOR: '컨베이어',
};

export function normalizeModelValue(input: string | undefined | null): string | undefined {
  if (!input) return undefined;
  const candidate = MODEL_ALIASES[input] ?? input;
  const exists = PRODUCT_GROUPS.some((group) =>
    group.items.some((item) => item.value === candidate),
  );
  return exists ? candidate : undefined;
}

interface ProductDropdownProps {
  id?: string;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  name?: string;
}

export function ProductDropdown({
  id,
  value = '',
  onChange,
  placeholder = '관심 있는 제품 또는 문의 유형을 선택해 주세요',
  name,
}: ProductDropdownProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const generatedId = useId();
  const triggerId = id ?? `pd-${generatedId}`;
  const listboxId = `${triggerId}-listbox`;
  const optionId = (idx: number) => `${triggerId}-opt-${idx}`;

  const flatOptions = useMemo(() => {
    const items: { group: ProductOptionGroup; option: ProductOption }[] = [];
    PRODUCT_GROUPS.forEach((group) => {
      group.items.forEach((option) => items.push({ group, option }));
    });
    return items;
  }, []);

  const indexByValue = useMemo(() => {
    const map = new Map<string, number>();
    flatOptions.forEach((entry, idx) => map.set(entry.option.value, idx));
    return map;
  }, [flatOptions]);

  const selected = useMemo(
    () => flatOptions.find((entry) => entry.option.value === value),
    [flatOptions, value],
  );

  function closeAndRefocus() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  useEffect(() => {
    if (!open) return;
    function onDocClick(e: MouseEvent) {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  useEffect(() => {
    if (open && listRef.current && activeIndex >= 0) {
      const el = listRef.current.querySelector<HTMLElement>(
        `[data-pd-index="${activeIndex}"]`,
      );
      el?.scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, open]);

  function toggle() {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        const idx = flatOptions.findIndex((entry) => entry.option.value === value);
        setActiveIndex(idx >= 0 ? idx : 0);
      }
      return next;
    });
  }

  function selectOption(option: ProductOption) {
    onChange(option.value);
    closeAndRefocus();
  }

  function onWrapperKeyDown(e: ReactKeyboardEvent<HTMLDivElement>) {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAndRefocus();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(flatOptions.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i <= 0 ? 0 : i - 1));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      const chosen = flatOptions[activeIndex];
      if (chosen) selectOption(chosen.option);
    }
  }

  function onWrapperBlur(e: ReactFocusEvent<HTMLDivElement>) {
    if (!open) return;
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setOpen(false);
  }

  return (
    <div
      ref={wrapperRef}
      className={`pd ${open ? 'pd--open' : ''} ${selected ? 'pd--filled' : ''}`}
      onKeyDown={onWrapperKeyDown}
      onBlur={onWrapperBlur}
    >
      {name && <input type="hidden" name={name} value={value} readOnly />}
      <button
        ref={triggerRef}
        type="button"
        id={triggerId}
        className="pd__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={open && activeIndex >= 0 ? optionId(activeIndex) : undefined}
        onClick={toggle}
      >
        <span className="pd__trigger-inner">
          {selected ? (
            <>
              <span className="pd__trigger-eyebrow">
                {selected.group.label} · {selected.group.labelEn}
              </span>
              <span className="pd__trigger-value">
                <span className="pd__trigger-code">{selected.option.label}</span>
                {selected.option.caption && (
                  <span className="pd__trigger-caption">{selected.option.caption}</span>
                )}
              </span>
            </>
          ) : (
            <span className="pd__trigger-placeholder">{placeholder}</span>
          )}
        </span>
        <span className="pd__chevron" aria-hidden="true">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path
              d="M1 1.5L6 6.5L11 1.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      <div
        ref={listRef}
        id={listboxId}
        role="listbox"
        aria-labelledby={triggerId}
        className="pd__panel"
        hidden={!open}
      >
        <div className="pd__panel-inner" data-lenis-prevent>
          {PRODUCT_GROUPS.map((group) => (
            <div className="pd__group" key={group.label}>
              <div className="pd__group-head">
                <span className="pd__group-label">{group.label}</span>
                <span className="pd__group-en">{group.labelEn}</span>
              </div>
              <ul className="pd__list" role="presentation">
                {group.items.map((option) => {
                  const idx = indexByValue.get(option.value) ?? -1;
                  const isActive = activeIndex === idx;
                  const isSelected = value === option.value;
                  return (
                    <li key={option.value} role="presentation">
                      <button
                        type="button"
                        role="option"
                        id={optionId(idx)}
                        tabIndex={-1}
                        aria-selected={isSelected}
                        data-pd-index={idx}
                        className={`pd__item ${isActive ? 'pd__item--active' : ''} ${isSelected ? 'pd__item--selected' : ''}`}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => selectOption(option)}
                      >
                        <span className="pd__item-bar" aria-hidden="true" />
                        <span className="pd__item-code">{option.label}</span>
                        {option.caption && (
                          <span className="pd__item-caption">{option.caption}</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
