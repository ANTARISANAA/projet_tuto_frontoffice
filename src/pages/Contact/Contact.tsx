import { Typography, Card, Form, Input, Button, message } from 'antd';
import { useState } from 'react';

const { Title, Paragraph } = Typography;
const { TextArea } = Input;

export default function ContactPage() {
  const [loading, setLoading] = useState(false);

  const onFinish = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    message.success(
      'Thank you for your message! We will get back to you soon.'
    );
    setLoading(false);
  };

  return (
    <div className="text-center">
      <Title level={1} className="text-blue-600 mb-6">
        Contact Us
      </Title>

      <Card className="max-w-2xl mx-auto">
        <Paragraph className="text-lg mb-8">
          Have a question or want to get in touch? Send us a message and we'll
          respond as soon as possible.
        </Paragraph>

        <Form
          name="contact"
          layout="vertical"
          onFinish={onFinish}
          className="text-left"
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: 'Please enter your name!' }]}
          >
            <Input placeholder="Your full name" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please enter your email!' },
              { type: 'email', message: 'Please enter a valid email!' },
            ]}
          >
            <Input placeholder="your.email@example.com" />
          </Form.Item>

          <Form.Item
            label="Subject"
            name="subject"
            rules={[{ required: true, message: 'Please enter a subject!' }]}
          >
            <Input placeholder="What is this about?" />
          </Form.Item>

          <Form.Item
            label="Message"
            name="message"
            rules={[{ required: true, message: 'Please enter your message!' }]}
          >
            <TextArea
              rows={4}
              placeholder="Tell us more about your inquiry..."
            />
          </Form.Item>

          <Form.Item className="text-center">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={loading}
              className="bg-blue-500 hover:bg-blue-600"
            >
              Send Message
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
