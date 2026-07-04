import '@testing-library/jest-dom';

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver = ResizeObserverMock;

Object.defineProperty(window, 'scrollY', { writable: true, value: 0 });

jest.mock('framer-motion', () => {
  const mockReact = require('react');
  const handler = {
    get: (_target: Record<string, unknown>, prop: string) =>
      mockReact.forwardRef(({ children, ...props }: Record<string, unknown>, ref: unknown) =>
        mockReact.createElement(prop, { ...props, ref }, children)
      ),
  };
  const motion = new Proxy({}, handler);

  return {
    motion,
    AnimatePresence: ({ children }: { children: unknown }) =>
      mockReact.createElement(mockReact.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});
