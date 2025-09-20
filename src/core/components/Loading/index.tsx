import { Spin, type SpinProps } from 'antd';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { messages } from './messages';

export function LoadingPage({
  children,
  className,
  ...props
}: Readonly<SpinProps>) {
  const { t } = useTranslation();

  return (
    <div className="flex h-screen w-full items-center justify-center">
      <Spin
        {...props}
        className={clsx(className, 'spinner-container')}
        tip={t(messages.loading)}
      >
        {children}
      </Spin>
    </div>
  );
}
