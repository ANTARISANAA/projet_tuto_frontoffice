import type { ReactNode } from 'react';
import { App } from 'antd';
import DefaultErrorBoundary from '../../config/error-boundary/DefaultErrorBoundary';
import ThemeProvider from '../theme';

type AppProvidersProps = {
  children: ReactNode;
};

export default function AppProviders({
  children,
}: Readonly<AppProvidersProps>) {
  return (
    <App notification={{ placement: 'bottomRight' }}>
      <DefaultErrorBoundary>
        <ThemeProvider>{children}</ThemeProvider>
      </DefaultErrorBoundary>
    </App>
  );
}
