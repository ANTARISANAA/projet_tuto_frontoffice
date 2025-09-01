import { Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import ErrorVector from '../../../assets/icons/ErrorVector';
import { PrivateRoutes } from '../PrivateRoutes';
import { messages } from './messages';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 text-center">
      <h1 className="mb-2 text-5xl font-[900] text-primary">
        {t(messages.errorCode)}
      </h1>
      <ErrorVector />
      <Typography.Title className="mb-2 text-3xl font-bold text-primary">
        {t(messages.title)}
      </Typography.Title>
      <Typography.Text className="mb-6 text-xl">
        {t(messages.description)}
      </Typography.Text>
      <Link
        to={PrivateRoutes.Dashboard.path}
        className="rounded bg-black px-4 py-2 font-semibold text-white duration-200 hover:text-white hover:opacity-50"
      >
        {t(messages.buttonDescription)}
      </Link>
    </div>
  );
}
