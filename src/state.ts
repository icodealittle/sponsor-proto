import { seedItems } from './data';
import type { AppState, Filters, TrackedItem } from './types';

const KEY = 'sponsor-proto:v1';

export const emptyFilters = (): Filters => ({ q: '', industries: [], availability: [], engagement: [], sort: 'name' });

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...JSON.parse(raw), filters: emptyFilters() } as AppState;
  } catch {
    /* storage unavailable — fall through to defaults */
  }
  return { user: null, items: seedItems(), view: 'table', filters: emptyFilters() };
}

export const state: AppState = load();

export function save(): void {
  try {
    const { filters: _f, ...persisted } = state;
    localStorage.setItem(KEY, JSON.stringify(persisted));
  } catch {
    /* ignore */
  }
}

export function addItem(item: TrackedItem): void {
  state.items.unshift(item);
  save();
}

export function findItem(id: string): TrackedItem | undefined {
  return state.items.find((i) => i.id === id);
}

export function resetDemo(empty = false): void {
  state.items = empty ? [] : seedItems();
  state.filters = emptyFilters();
  save();
}

export const newId = (prefix: string): string => `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
