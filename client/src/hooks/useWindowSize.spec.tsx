import { renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useWindowSize } from './useWindowSize';

describe('useWindowSize', () => {
  it('adds one resize listener and removes it when the component closes', () => {
    const addListener = vi.spyOn(window, 'addEventListener');
    const removeListener = vi.spyOn(window, 'removeEventListener');

    const { rerender, unmount } = renderHook(() => useWindowSize());
    rerender();
    rerender();

    const resizeCalls = addListener.mock.calls.filter(
      ([eventName]) => eventName === 'resize',
    );
    expect(resizeCalls).toHaveLength(1);

    unmount();

    const [, listener] = resizeCalls[0];
    expect(removeListener).toHaveBeenCalledWith('resize', listener);
  });
});
