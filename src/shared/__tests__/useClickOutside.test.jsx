import React, { StrictMode, useRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useClickOutside } from '../hooks/useClickOutside.js';

function Surface({ onOutside, enabled = true }) {
  const first = useRef(null);
  const second = useRef(null);
  useClickOutside([first, second], onOutside, enabled);
  return <><div ref={first}>First</div><div ref={second}>Second</div></>;
}

afterEach(() => vi.restoreAllMocks());

describe('shared outside interaction', () => {
  it('ignores every registered surface and handles mouse and touch outside', () => {
    const onOutside = vi.fn();
    render(<Surface onOutside={onOutside} />);
    fireEvent.mouseDown(screen.getByText('First'));
    fireEvent.touchStart(screen.getByText('Second'));
    expect(onOutside).not.toHaveBeenCalled();
    fireEvent.mouseDown(document.body);
    fireEvent.touchStart(document.body);
    expect(onOutside).toHaveBeenCalledTimes(2);
  });

  it('uses the latest callback without subscribing again on every render', () => {
    const add = vi.spyOn(document, 'addEventListener');
    const original = vi.fn();
    const latest = vi.fn();
    const { rerender } = render(<Surface onOutside={original} />);
    const subscriptions = () => add.mock.calls.filter(([name]) => name === 'mousedown').length;
    const before = subscriptions();
    rerender(<Surface onOutside={latest} />);
    expect(subscriptions()).toBe(before);
    fireEvent.mouseDown(document.body);
    expect(original).not.toHaveBeenCalled();
    expect(latest).toHaveBeenCalledOnce();
  });

  it('cleans up subscriptions when disabled or unmounted under StrictMode', () => {
    const onOutside = vi.fn();
    const { rerender, unmount } = render(<StrictMode><Surface onOutside={onOutside} /></StrictMode>);
    fireEvent.mouseDown(document.body);
    expect(onOutside).toHaveBeenCalledOnce();
    rerender(<StrictMode><Surface onOutside={onOutside} enabled={false} /></StrictMode>);
    fireEvent.mouseDown(document.body);
    unmount();
    fireEvent.mouseDown(document.body);
    expect(onOutside).toHaveBeenCalledOnce();
  });
});
