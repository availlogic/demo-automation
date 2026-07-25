import { renderHook } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { useIframeAutoHeight } from '../../src/hooks/useIframeAutoHeight';

describe('useIframeAutoHeight', () => {
  const originalParent = window.parent;

  afterEach(() => {
    Object.defineProperty(window, 'parent', {
      writable: true,
      value: originalParent,
    });
    vi.restoreAllMocks();
  });

  it('should not postMessage when window is top-level (not in an iframe)', () => {
    const postMessageSpy = vi.fn();
    Object.defineProperty(window, 'parent', {
      writable: true,
      value: window,
    });
    window.postMessage = postMessageSpy;

    renderHook(() => useIframeAutoHeight());
    expect(postMessageSpy).not.toHaveBeenCalled();
  });

  it('should postMessage with AVAILLOGIC_DEMO_RESIZE and height when in an iframe', () => {
    const postMessageSpy = vi.fn();
    const mockParent = {
      postMessage: postMessageSpy,
    };

    Object.defineProperty(window, 'parent', {
      writable: true,
      value: mockParent,
    });

    renderHook(() => useIframeAutoHeight());

    expect(postMessageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      }),
      '*'
    );
  });

  it('should send updated height on window resize', () => {
    const postMessageSpy = vi.fn();
    const mockParent = {
      postMessage: postMessageSpy,
    };

    Object.defineProperty(window, 'parent', {
      writable: true,
      value: mockParent,
    });

    renderHook(() => useIframeAutoHeight());
    postMessageSpy.mockClear();

    window.dispatchEvent(new Event('resize'));

    expect(postMessageSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      }),
      '*'
    );
  });

  it('should observe ResizeObserver and clean up on unmount', () => {
    const postMessageSpy = vi.fn();
    const mockParent = {
      postMessage: postMessageSpy,
    };

    Object.defineProperty(window, 'parent', {
      writable: true,
      value: mockParent,
    });

    const disconnectSpy = vi.fn();
    const observeSpy = vi.fn();

    const MockResizeObserver = vi.fn().mockImplementation(() => ({
      observe: observeSpy,
      disconnect: disconnectSpy,
      unobserve: vi.fn(),
    }));

    vi.stubGlobal('ResizeObserver', MockResizeObserver);

    const { unmount } = renderHook(() => useIframeAutoHeight());

    expect(observeSpy).toHaveBeenCalledWith(document.body);

    unmount();

    expect(disconnectSpy).toHaveBeenCalled();
  });
});
