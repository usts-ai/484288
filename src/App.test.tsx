import React from 'react';
import { render } from '@testing-library/react';
import App from './App';

jest.mock('framer-motion', () => {
  const React = require('react');
  const motionProxy = new Proxy(
    {},
    {
      get: (_target, prop: string) =>
        React.forwardRef(
          ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>, ref: React.Ref<HTMLElement>) =>
            React.createElement(prop, { ...props, ref }, children)
        ),
    }
  );

  return {
    motion: motionProxy,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});

test('le composant App se monte sans erreur', () => {
  const { container } = render(<App />);
  expect(container.querySelector('header')).toBeTruthy();
});
