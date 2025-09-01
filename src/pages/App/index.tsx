import { useState } from 'react';
import { Button, Card, Select, Space, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import '../../i18n';

const { Title, Text } = Typography;

function App() {
  const [count, setCount] = useState(0);
  const [language, setLanguage] = useState('en');
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    setLanguage(lng);
    i18n.changeLanguage(lng);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <div className="text-center">
          <Title level={1} className="mb-6 text-blue-600">
            {t('welcome')}
          </Title>

          <div className="mb-6">
            <Text className="mb-2 block text-gray-600">Select Language:</Text>
            <Select
              value={language}
              onChange={changeLanguage}
              options={[
                { value: 'en', label: 'English' },
                { value: 'fr', label: 'Français' },
              ]}
              className="w-32"
            />
          </div>

          <div className="mb-6">
            <Text className="mb-4 block text-lg">
              {t('hello')} - {t('goodbye')}
            </Text>
          </div>

          <Space direction="vertical" size="large">
            <div className="rounded-lg border bg-white p-6">
              <Text className="mb-4 block text-2xl font-bold text-green-600">
                Count: {count}
              </Text>
              <Button
                type="primary"
                size="large"
                onClick={() => setCount((count) => count + 1)}
                className="bg-blue-500 hover:bg-blue-600"
              >
                Increment
              </Button>
            </div>

            <div className="rounded-lg bg-gradient-to-r from-purple-400 to-pink-400 p-6 text-white">
              <Text className="text-lg text-white">
                This is a beautiful gradient card using Tailwind CSS!
              </Text>
            </div>
          </Space>
        </div>
      </Card>
    </div>
  );
}

export default App;
