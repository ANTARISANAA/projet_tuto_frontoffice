import React from 'react';
import { App, Button, Card, Descriptions, Tabs, Tag } from 'antd';
import { FileTextOutlined } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { useParams } from 'react-router-dom';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { formatDate } from '../../utils';
import { LOCAL_CURRENCY } from '../../utils/constants';
import {
  exportInvoiceProducer,
  invoiceDetailsProducer,
} from './data/producers';
import Payments from './features/Payments';

const { TabPane } = Tabs;

const statusMap: Record<string, { color: string; label: string }> = {
  DRAFT: { color: 'default', label: 'Draft' },
  SENT: { color: 'blue', label: 'Sent' },
  PAID: { color: 'green', label: 'Paid' },
  PARTIALLY_PAID: { color: 'orange', label: 'Partially Paid' },
  OVERDUE: { color: 'red', label: 'Overdue' },
  CANCELLED: { color: 'default', label: 'Cancelled' },
};

const InvoiceDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data, isSuccess, isPending, isError, error } = useAsync.auto(
    {
      producer: invoiceDetailsProducer,
      autoRunArgs: [{ invoiceId: id as string }],
      condition: !!id,
    },
    [id],
  );
  const {
    isPending: isExportPending,
    source: { runc },
  } = useAsync({
    producer: exportInvoiceProducer,
  });
  const { notification } = App.useApp();

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  if (isError) return <BaseErrorAlert message={error.message} />;

  const onExportClick = () => {
    runc({
      args: [
        {
          invoiceId: id as string,
          invoiceNumber: data?.invoice_number as string,
        },
      ],
      onError: () => {
        notification.error({
          message: 'Error while exporting this invoice invoice',
        });
      },
      onSuccess: () => {
        notification.success({
          message: 'Invoice exported successfully!',
        });
      },
    });
  };

  return (
    isSuccess && (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              Invoice #{data.invoice_number}
            </h1>
            <Tag color={statusMap[data.status]?.color}>
              {statusMap[data.status]?.label || data.status}
            </Tag>
          </div>
          <div className="flex gap-2">
            <Button
              icon={<FileTextOutlined />}
              onClick={onExportClick}
              disabled={isExportPending}
            >
              Export
            </Button>
          </div>
        </div>

        {/* Invoice Info */}
        <Card>
          <Descriptions bordered column={2} size="middle">
            <Descriptions.Item label="Invoice Number">
              {data.invoice_number}
            </Descriptions.Item>
            <Descriptions.Item label="Patient">
              {data.patient}
            </Descriptions.Item>
            <Descriptions.Item label="Issue Date">
              {formatDate(data.issue_date)}
            </Descriptions.Item>
            <Descriptions.Item label="Due Date">
              {formatDate(data.due_date)}
            </Descriptions.Item>
            <Descriptions.Item label="Payment Terms" span={2}>
              {data.payment_terms}
            </Descriptions.Item>

            <Descriptions.Item label="Subtotal">
              {data.subtotal}
              {LOCAL_CURRENCY}
            </Descriptions.Item>
            <Descriptions.Item label="Tax">
              {data.tax_rate}% ({data.tax_amount}){LOCAL_CURRENCY}
            </Descriptions.Item>
            <Descriptions.Item label="Discount">
              {data.discount_rate}% ({data.discount_amount}){LOCAL_CURRENCY}
            </Descriptions.Item>
            <Descriptions.Item label="Total">
              <strong>{data.total_amount}</strong>
              {LOCAL_CURRENCY}
            </Descriptions.Item>

            <Descriptions.Item label="Insurance Provider">
              {data.insurance_provider}
            </Descriptions.Item>
            <Descriptions.Item label="Policy Number">
              {data.insurance_policy_number}
            </Descriptions.Item>
            <Descriptions.Item label="Coverage">
              {data.insurance_coverage}%
            </Descriptions.Item>
            <Descriptions.Item label="Insurance Amount">
              {data.insurance_amount}
              {LOCAL_CURRENCY}
            </Descriptions.Item>
            <Descriptions.Item label="Patient Responsibility" span={2}>
              <strong>
                {data.patient_responsibility}
                {LOCAL_CURRENCY}
              </strong>
            </Descriptions.Item>

            <Descriptions.Item label="Sent Date">
              {formatDate(data.sent_date)}
            </Descriptions.Item>
            <Descriptions.Item label="Paid Date">
              {data.paid_date ? formatDate(data.paid_date) : 'Not Paid'}
            </Descriptions.Item>
          </Descriptions>
          <div className="my-4">
            <p>
              Notes:{' '}
              {data.notes && data.notes.trim() !== ''
                ? data.notes
                : 'No notes.'}
            </p>
            <p>
              Internal Notes:{' '}
              {data.internal_notes && data.internal_notes.trim() !== ''
                ? data.internal_notes
                : 'No internal notes.'}
            </p>
          </div>
        </Card>

        {/* Tabs */}
        <Card>
          <Tabs defaultActiveKey="1">
            <TabPane tab="Payments" key="1">
              <div className="p-4">
                <Payments
                  invoiceId={id as string}
                  data={{ cabinetId: data.cabinet, patientId: data.patient }}
                />
              </div>
            </TabPane>
          </Tabs>
        </Card>
      </div>
    )
  );
};

export default InvoiceDetailsPage;
