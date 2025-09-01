import { Button, Card, Checkbox, Form, Input, Space, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import LanguageSwitch from '../../core/components/LanguageSwitch';
import { PrivateRoutes } from '../../core/components/PrivateRoutes';
import Footer from '../../core/entrypoint/components/Footer';
import { messages } from './messages';
import type { LoginFormValues } from './types';
import './styles.scss';

const { Title, Text } = Typography;

export default function Login() {
  const { t } = useTranslation();
  const [form] = Form.useForm<LoginFormValues>();
  const navigate = useNavigate();

  const onFinish = (values: LoginFormValues) => {
    console.log('Form values:', values);
    navigate(PrivateRoutes.Dashboard.path);
  };

  return (
    <>
      <div className="login-container">
        {/* Header Section */}
        <div className="header">
          <div className="logo">
            <Title level={1} className="title">
              {t(messages.title)}
            </Title>
            <Text className="subtitle">{t(messages.subtitle)}</Text>
            <LanguageSwitch />
          </div>
        </div>

        <Card
          className="login-card border-b-0 p-5"
          title={
            <div className="card-header">
              <Title
                level={2}
                style={{
                  margin: 0,
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  color: '#1f2937',
                }}
              >
                {t(messages.signIn)}
              </Title>
              <Text style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                {t(messages.signInInstructions)}
              </Text>
            </div>
          }
        >
          <Form
            form={form}
            name="login"
            layout="vertical"
            onFinish={onFinish}
            size="large"
            style={{ gap: '1.25rem' }}
          >
            <Form.Item
              label={t(messages.emailAddress)}
              name="email"
              rules={[
                { required: true, message: 'Please enter your email!' },
                { type: 'email', message: 'Please enter a valid email!' },
              ]}
              style={{ marginBottom: '1.25rem' }}
            >
              <Input
                placeholder="doctor@clinic.fr"
                style={{
                  borderRadius: '8px',
                  border: '1px solid #d1d5db',
                  padding: '12px 16px',
                  fontSize: '0.875rem',
                }}
              />
            </Form.Item>

            <Form.Item
              label={t(messages.password)}
              name="password"
              rules={[
                { required: true, message: 'Please enter your password!' },
              ]}
              style={{ marginBottom: '1.25rem' }}
            >
              <Input.Password
                placeholder="Enter your password"
                style={{
                  borderRadius: '8px',
                  border: '1px solid #d1d5db',
                  padding: '12px 16px',
                  fontSize: '0.875rem',
                }}
              />
            </Form.Item>

            <div className="form-options">
              <Form.Item name="rememberMe" valuePropName="checked" noStyle>
                <Checkbox style={{ fontSize: '0.875rem', color: '#374151' }}>
                  {t(messages.rememberMe)}
                </Checkbox>
              </Form.Item>
              <a href="#" className="forgot-link">
                {t(messages.forgotPassword)}
              </a>
            </div>

            <Form.Item style={{ marginTop: '1rem' }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                style={{
                  background: '#000',
                  borderColor: '#000',
                  borderRadius: '8px',
                  padding: '12px',
                  fontSize: '1rem',
                  fontWeight: 600,
                  height: 'auto',
                }}
              >
                {t(messages.signIn)}
              </Button>
            </Form.Item>
          </Form>
        </Card>

        {/* Quick Access by Role Card */}
        <Card
          className="role-card border-b-0 p-5"
          title={
            <Title
              level={2}
              style={{
                margin: 0,
                fontSize: '1.25rem',
                fontWeight: 600,
                color: '#1f2937',
              }}
            >
              {t(messages.quickAccessByRole)}
            </Title>
          }
        >
          <Space wrap className="role-buttons">
            <Button
              className="role-button dentist"
              style={{
                background: '#dbeafe',
                color: '#1e40af',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              {t(messages.dentist)}
            </Button>
            <Button
              className="role-button secretary"
              style={{
                background: '#dcfce7',
                color: '#166534',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              {t(messages.secretary)}
            </Button>
            <Button
              className="role-button assistant"
              style={{
                background: '#e9d5ff',
                color: '#7c3aed',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              {t(messages.assistant)}
            </Button>
            <Button
              className="role-button admin"
              style={{
                background: '#fed7aa',
                color: '#c2410c',
                border: 'none',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              {t(messages.admin)}
            </Button>
          </Space>
        </Card>
      </div>
      <Footer />
    </>
  );
}
