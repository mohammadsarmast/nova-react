import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadTableState, saveTableState } from '../utils/storage.js';

afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
  localStorage.clear();
});

describe('table persistence', () => {
  it.each(['local', 'session'])('round trips %s state', (storage) => {
    saveTableState('orders', { first: 20, rows: 10 }, storage);
    expect(loadTableState('orders', storage)).toEqual({ first: 20, rows: 10 });
  });

  it.each(['localStorage', 'sessionStorage'])('tolerates access denied to %s', (property) => {
    vi.spyOn(window, property, 'get').mockImplementation(() => {
      throw new DOMException('Access denied', 'SecurityError');
    });
    const storage = property === 'localStorage' ? 'local' : 'session';
    expect(loadTableState('orders', storage)).toBeNull();
    expect(() => saveTableState('orders', {}, storage)).not.toThrow();
  });

  it.each(['invalid json', 'null', '42', '"text"', '[]'])('ignores malformed saved state: %s', (raw) => {
    sessionStorage.setItem('orders', raw);
    expect(loadTableState('orders')).toBeNull();
  });
});
