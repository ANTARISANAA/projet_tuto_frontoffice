import type { ErrorInfo, ReactNode } from 'react';
import React from 'react';
import DevFallback from './Fallbacks/DevFallback';
import './style.scss';

type State = {
  counter: number;
  error: Error | null;
  errorInfo: ErrorInfo | null;
};

interface DefaultErrorBoundaryProps {
  children: ReactNode;
}

/* @Credit: Mohamed El Ayadi (modified) */

const automaticRecoverStorageKey = 'automatic-recover-from-chunk-error';

function checkIfErrorIsChunkError(error: Error | null): boolean {
  if (!error) {
    return false;
  }

  const errorMessage = error.message;
  if (!errorMessage) {
    return false;
  }

  return errorMessage
    .toLowerCase()
    .includes('failed to fetch dynamically imported module');
}
export default class DefaultErrorBoundary extends React.PureComponent<
  DefaultErrorBoundaryProps,
  State
> {
  constructor(props: DefaultErrorBoundaryProps) {
    super(props);
    this.state = {
      counter: 0,
      error: null,
      errorInfo: null,
    };
    this.retry = this.retry.bind(this);
  }

  componentDidCatch(error: Error | null, errorInfo: ErrorInfo) {
    this.setState((old) => ({
      ...old,
      error,
      errorInfo,
    }));
    const isChunkFailingError = checkIfErrorIsChunkError(error);
    if (isChunkFailingError) {
      console.error(
        'Application cannot find an important file to operate. ' +
          'Reloading the app to try to find it',
        error,
      );
      let currentReloadCount: string | null = localStorage.getItem(
        automaticRecoverStorageKey,
      );
      if (!currentReloadCount) {
        currentReloadCount = '1';
      } else {
        currentReloadCount = `${+currentReloadCount + 1}`;
      }
      localStorage.setItem(automaticRecoverStorageKey, currentReloadCount);

      if (+currentReloadCount >= 2) {
        // when we attain 2, we remove from storage
        localStorage.removeItem(automaticRecoverStorageKey);
        console.log('Attained maximum reloads');
        return;
      }
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  }

  retry() {
    this.setState((old) => ({
      error: null,
      errorInfo: null,
      counter: old.counter + 1,
    }));
  }

  render() {
    const { children } = this.props;
    const { error, errorInfo, counter } = this.state;

    if (errorInfo) {
      const props = {
        error: error?.message,
        onCopy: () => copyErrorInfo(this.state),
        stackTrace: stripTheComponentStack(errorInfo.componentStack),
        onRetry: () => this.retry(),
      };

      return <DevFallback {...props} />;
    }
    return <Ghost key={counter}>{children}</Ghost>;
  }
}

function stripTheComponentStack(stack: string | null | undefined) {
  if (!stack) {
    return stack;
  }
  return stack.replace(/\s+\(.*?\)/g, '').replace(/^\s+/gm, '');
}

function Ghost({ children }: { children: ReactNode }) {
  return children;
}

function copyErrorInfo(state: State) {
  if (!state.error) {
    return;
  }

  try {
    const messageToCopy = JSON.stringify(
      {
        app: navigator.platform,
        userAgent: navigator.userAgent,
        componentName: resolveComponentNameFromStackTrace(
          state.errorInfo?.componentStack ?? '',
        ),
        ...state,
      },
      null,
      4,
    );
    navigator.clipboard.writeText(messageToCopy);
  } catch (e) {
    console.error("couldn't copy error info to clipboard", e);
  }
}

function resolveComponentNameFromStackTrace(stack: string, level = 0) {
  if (!stack) {
    return undefined;
  }
  const regex = new RegExp(/at.(\w+).*$/, 'gm');

  let levelsCount = 0;

  let match = regex.exec(stack);

  while (levelsCount < level && match) {
    match = regex.exec(stack);

    levelsCount += 1;
  }

  return match?.[1];
}
