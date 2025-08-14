import { Typography, Card, Row, Col } from 'antd';

const { Title, Paragraph } = Typography;

export default function AboutPage() {
  return (
    <div className="text-center">
      <Title level={1} className="text-blue-600 mb-6">
        About
      </Title>

      <Card className="max-w-4xl mx-auto">
        <Row gutter={[24, 24]}>
          <Col xs={24} md={12}>
            <div className="text-left">
              <Title level={3}>Our Mission</Title>
              <Paragraph>
                We are dedicated to creating innovative solutions that help
                businesses and individuals achieve their goals through
                cutting-edge technology.
              </Paragraph>
            </div>
          </Col>
          <Col xs={24} md={12}>
            <div className="text-left">
              <Title level={3}>Our Vision</Title>
              <Paragraph>
                To become the leading platform for modern web development,
                providing tools and resources that empower developers worldwide.
              </Paragraph>
            </div>
          </Col>
        </Row>

        <div className="mt-8 text-center">
          <Paragraph className="text-lg">
            This application demonstrates modern React development practices
            including:
          </Paragraph>
          <ul className="text-left max-w-md mx-auto">
            <li>React Router for navigation</li>
            <li>Ant Design components</li>
            <li>Tailwind CSS for styling</li>
            <li>Internationalization (i18n)</li>
            <li>TypeScript for type safety</li>
          </ul>
        </div>
      </Card>
    </div>
  );
}
