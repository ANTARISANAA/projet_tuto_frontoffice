import { useMemo } from 'react';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { appLanguages } from '../../../i18n';
import { messages } from './messages';

export default function LanguageSwitch() {
  const { t, i18n } = useTranslation();

  const selectLanguagesOptions = useMemo(
    () => [
      { value: appLanguages.en, label: t(messages.english) },
      { value: appLanguages.fr, label: t(messages.french) },
    ],
    [t],
  );

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };
  return (
    <Select
      value={i18n.language}
      onChange={changeLanguage}
      options={selectLanguagesOptions}
      className="w-32"
    />
  );
}
