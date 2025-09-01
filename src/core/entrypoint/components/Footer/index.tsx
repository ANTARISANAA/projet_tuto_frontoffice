import { useTranslation } from 'react-i18next';
import { messages } from '../../messages';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-gray-800 py-4 text-white">
      <div className="container mx-auto text-center">
        <p>
          &copy; {new Date().getFullYear()} {t(messages.copyright)}
        </p>
        <p>
          <a href="#" className="text-gray-400 hover:text-white">
            {t(messages.privacyPolicy)}
          </a>{' '}
          |
          <a href="#" className="text-gray-400 hover:text-white">
            {' '}
            {t(messages.termsOfService)}
          </a>
        </p>
      </div>
    </footer>
  );
}
