import { useState } from 'react';
import { Button, Card, Space, Typography, Select } from 'antd';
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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <div className="text-center">
          <Title level={1} className="text-blue-600 mb-6">
            {t('welcome')}
          </Title>

          <div className="mb-6">
            <Text className="text-gray-600 mb-2 block">Select Language:</Text>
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
            <Text className="text-lg mb-4 block">
              {t('hello')} - {t('goodbye')}
            </Text>
          </div>

          <Space direction="vertical" size="large">
            <div className="bg-white p-6 rounded-lg border">
              <Text className="text-2xl font-bold text-green-600 mb-4 block">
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

            <div className="bg-gradient-to-r from-purple-400 to-pink-400 p-6 rounded-lg text-white">
              <Text className="text-white text-lg">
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
