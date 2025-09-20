import { App, Button, Card, Checkbox, Form, Input, Typography } from 'antd';
import { useAsync } from 'react-async-states';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PrivateRoutes } from '../../core/components/PrivateRoutes';
import Footer from '../../core/entrypoint/components/Footer';
import { userRoles } from '../../utils/constants';
import { ERROR_CODES } from '../../utils/validation/errorCodes';
import { FormRules } from '../../utils/validation/rules';
import { loginSource } from './data/producers';
import { messages } from './messages';
import type { LoginFormValues } from './types';
import './styles.scss';

const { Title, Text } = Typography;

export default function Login() {
  const { t } = useTranslation();
  const [form] = Form.useForm<LoginFormValues>();
  const navigate = useNavigate();
  const { isPending } = useAsync(loginSource);
  const { notification } = App.useApp();

  const onFinish = (values: LoginFormValues) => {
    loginSource.runc({
      args: [values],
      onError: ({ data: error }) => {
        notification.error({
          message:
            error.code === ERROR_CODES.ERR_BAD_REQUEST
              ? 'username or password is incorrect, please try again'
              : 'Error occurred, please try again',
        });
      },
      onSuccess: ({ data: userData }) => {
        if (userData.role === userRoles.ADMIN && !userData.cabinet) {
          notification.error({
            message:
              'Access Denied: You do not have permission to access this resource.',
          });
        }
        navigate(PrivateRoutes.Dashboard.path);
      },
    });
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
            <Text className="subtitle">
              Login to your account to get access to your dashboard successfully
            </Text>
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
              label="User name"
              name="email"
              rules={[FormRules.required()]}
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
              rules={[FormRules.required()]}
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
                disabled={isPending}
              >
                {t(messages.signIn)}
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
      <Footer />
    </>
  );
}
