/* eslint-disable @typescript-eslint/no-explicit-any */
import { type ComponentType, type ReactNode, Suspense, lazy } from 'react';

const loadable = (
  importFunc: () => Promise<{ default: ComponentType<any> }>,
  { fallback = null }: { fallback: ReactNode },
) => {
  const LazyComponent = lazy(importFunc);
  return function LazyComp(props: any) {
    return (
      <Suspense fallback={fallback}>
        <LazyComponent {...props} />
      </Suspense>
    );
  };
};

export default loadable;
