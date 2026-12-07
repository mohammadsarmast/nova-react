import React from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AutoComplete } from '../AutoComplete.jsx';

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}

async function search(query) {
  fireEvent.change(screen.getByRole('combobox'), { target: { value: query } });
  await act(() => vi.advanceTimersByTimeAsync(50));
}

describe('AutoComplete async lifecycle', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('invalidates an old response immediately while a new query is debouncing', async () => {
    const old = deferred();
    const completeMethod = vi.fn(() => old.promise);
    render(<AutoComplete completeMethod={completeMethod} delay={50} />);
    await search('old');
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'new' } });
    expect(completeMethod.mock.calls[0][0].signal.aborted).toBe(true);
    await act(async () => old.resolve(['Stale result']));
    expect(screen.queryByRole('option', { name: 'Stale result' })).not.toBeInTheDocument();
  });

  it('distinguishes separate requests with identical query text', async () => {
    const first = deferred();
    const second = deferred();
    const third = deferred();
    const completeMethod = vi.fn()
      .mockReturnValueOnce(first.promise)
      .mockReturnValueOnce(second.promise)
      .mockReturnValueOnce(third.promise);
    render(<AutoComplete completeMethod={completeMethod} delay={50} />);
    await search('a');
    await search('b');
    await search('a');
    await act(async () => third.resolve(['Fresh result']));
    await act(async () => first.resolve(['Stale result']));
    expect(screen.getByRole('option', { name: 'Fresh result' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Stale result' })).not.toBeInTheDocument();
  });

  it('reports request failures and allows the next search to succeed', async () => {
    const error = new Error('Offline');
    const onError = vi.fn();
    const completeMethod = vi.fn().mockRejectedValueOnce(error).mockResolvedValueOnce(['Recovered']);
    render(<AutoComplete completeMethod={completeMethod} onError={onError} delay={50} />);
    await search('fail');
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ error, query: 'fail' }));
    expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
    await search('retry');
    expect(screen.getByRole('option', { name: 'Recovered' })).toBeInTheDocument();
  });

  it('does not report errors from superseded requests', async () => {
    const old = deferred();
    const onError = vi.fn();
    render(<AutoComplete completeMethod={() => old.promise} onError={onError} delay={50} />);
    await search('old');
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'new' } });
    await act(async () => old.reject(new Error('Aborted')));
    expect(onError).not.toHaveBeenCalled();
  });

  it('aborts in-flight work on unmount', async () => {
    const pending = deferred();
    const completeMethod = vi.fn(() => pending.promise);
    const { unmount } = render(<AutoComplete completeMethod={completeMethod} delay={50} />);
    await search('query');
    const { signal } = completeMethod.mock.calls[0][0];
    unmount();
    expect(signal.aborted).toBe(true);
    await act(async () => pending.resolve(['Late result']));
  });
});
