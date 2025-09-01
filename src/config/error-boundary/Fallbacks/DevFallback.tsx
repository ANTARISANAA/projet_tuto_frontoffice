import type { MouseEventHandler } from 'react';
import { Button } from 'antd';

type DevFallbackProps = {
  error?: string;
  stackTrace?: string | null;
  onCopy?: MouseEventHandler;
  onRetry?: MouseEventHandler;
};
export default function DevFallback({
  error,
  stackTrace,
  onCopy,
  onRetry,
}: DevFallbackProps) {
  return (
    <section className="err-root">
      <section className="err-oops">
        <h1>OOPS! An unknown error occurred</h1>
        <span className="err-desc">{error}</span>

        <section className="err-content">
          <details open className="err-details">
            <summary className="err-details-summary">
              <span>Stack trace</span>

              <div className="flex">
                <Button className="mr-2" onClick={onCopy}>
                  <i className="fas fa-copy" />
                  <span>Copy Error</span>
                </Button>

                <Button type="primary" onClick={onRetry}>
                  Retry
                </Button>
              </div>
            </summary>
            <pre className="err-pre">{stackTrace}</pre>
          </details>
        </section>
        <div className="err-retry"></div>
      </section>
    </section>
  );
}
