import { Button, Table, Tag } from 'antd';
import { CreditCardOutlined } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import BaseErrorAlert from '../../../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../../../core/components/Loading';
import { useModal } from '../../../../core/modals';
import { formatDate } from '../../../../utils';
import { LOCAL_CURRENCY } from '../../../../utils/constants';
import { invoicePaymentsSource } from '../../data/producers';
import type { Payment } from '../../types';
import TableActions from './TableActions';
import { AddPaymentModal } from './components/AddPayment';

const paymentStatusMap: Record<string, { color: string; label: string }> = {
  PENDING: { color: 'orange', label: 'En attente' },
  COMPLETED: { color: 'green', label: 'Complété' },
  FAILED: { color: 'red', label: 'Échoué' },
  CANCELLED: { color: 'default', label: 'Annulé' },
};

const paymentColumns = [
  {
    title: 'Date de paiement',
    dataIndex: 'payment_date',
    key: 'payment_date',
    render: (date: string) => formatDate(date),
  },
  {
    title: 'Montant',
    dataIndex: 'amount',
    key: 'amount',
    render: (amount: string) =>
      `${parseFloat(amount).toFixed(2)}${LOCAL_CURRENCY}`,
  },
  {
    title: 'Méthode',
    dataIndex: 'method',
    key: 'method',
  },
  {
    title: 'Référence',
    dataIndex: 'reference_number',
    key: 'reference_number',
  },
  {
    title: 'Statut',
    dataIndex: 'status',
    key: 'status',
    render: (status: string) => (
      <Tag color={paymentStatusMap[status]?.color}>
        {paymentStatusMap[status]?.label || status}
      </Tag>
    ),
  },
  {
    title: 'Date de traitement',
    dataIndex: 'processed_date',
    key: 'processed_date',
    render: (date: string) => (date ? formatDate(date) : '-'),
  },
  {
    title: 'Notes',
    dataIndex: 'notes',
    key: 'notes',
    render: (notes: string) => (notes && notes.trim() !== '' ? notes : '-'),
  },
  {
    title: 'Actions',
    key: 'actions',
    render: (record: Payment) => <TableActions payment={record} />,
  },
];
export default function Payments({
  invoiceId,
  data: invoiceData,
}: Readonly<{
  invoiceId: string;
  data: { patientId: string; cabinetId: string };
}>) {
  const { data, isSuccess, isPending, isError, error } = useAsync.auto(
    {
      source: invoicePaymentsSource,
      autoRunArgs: [{ invoiceId }],
      condition: !!invoiceId,
    },
    [invoiceId],
  );
  const modal = useModal();

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }
  if (isError) return <BaseErrorAlert message={error.message} />;

  return (
    isSuccess && (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
              Payments
            </h1>
          </div>
          <div className="flex gap-2">
            <Button
              type="primary"
              icon={<CreditCardOutlined />}
              onClick={() =>
                modal.open(AddPaymentModal.key, { invoiceId, ...invoiceData })
              }
            >
              Record Payment
            </Button>
          </div>
        </div>
        <Table
          rowKey="id"
          columns={paymentColumns}
          dataSource={data}
          pagination={false}
        />
      </div>
    )
  );
}
