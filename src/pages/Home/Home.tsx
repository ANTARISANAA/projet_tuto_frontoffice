import { useTranslation } from 'react-i18next';
import { Card, Space, Typography, Button } from 'antd';
import { useState } from 'react';

const { Title, Text } = Typography;

export default function HomePage() {
  const { t } = useTranslation();
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <Title level={1} className="text-blue-600 mb-6">
        {t('welcome', 'Welcome to My App')}
      </Title>

      <Space direction="vertical" size="large" className="w-full">
        <Card className="max-w-2xl mx-auto">
          <div className="bg-white p-6 rounded-lg">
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
        </Card>

        <Card className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-purple-400 to-pink-400 p-6 rounded-lg text-white">
            <Text className="text-white text-lg">
              This is a beautiful gradient card using Tailwind CSS!
            </Text>
          </div>
        </Card>
      </Space>
    </div>
  );
}
