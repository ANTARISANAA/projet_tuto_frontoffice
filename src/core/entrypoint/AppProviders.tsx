import type { ReactNode } from 'react';
import { App } from 'antd';
import DefaultErrorBoundary from '../../config/error-boundary/DefaultErrorBoundary';
import { ModalProvider } from '../modals';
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
        <ModalProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </ModalProvider>
      </DefaultErrorBoundary>
    </App>
  );
}
