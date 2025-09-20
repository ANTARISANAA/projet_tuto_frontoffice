import { App, Button, Popconfirm, Tooltip } from 'antd';
import { DeleteFilled, EditOutlined } from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { useModal } from '../../../../core/modals';
import {
  deleteInvoicePaymentProducer,
  invoicePaymentsSource,
} from '../../data/producers';
import type { Payment } from '../../types';
import { EditPaymentModal } from './components/EditPayment';

export default function TableActions({
  payment,
}: Readonly<{ payment: Payment }>) {
  const {
    source: { runc },
  } = useAsync.auto({
    producer: deleteInvoicePaymentProducer,
  });
  const { notification } = App.useApp();
  const modal = useModal();
  const handleDeletePayment = () => {
    runc({
      args: [{ id: payment.id }],
      onSuccess: () => {
        notification.success({
          message: 'Payment deleted successfully',
        });
        invoicePaymentsSource.run();
      },
      onError: () => {
        notification.error({
          message: 'Failed to delete payment',
        });
      },
    });
  };

  return (
    <div className="flex gap-2">
      <Tooltip title="Edit payment">
        <Button
          type="text"
          icon={<EditOutlined />}
          className="text-blue-600 hover:text-blue-800"
          onClick={() => modal.open(EditPaymentModal.key, { payment })}
        />
      </Tooltip>{' '}
      <Tooltip title="Delete payment">
        <Popconfirm
          title="Delete the payment"
          description={`Are you sure you want to delete this payment?`}
          onConfirm={handleDeletePayment}
          okText="Yes"
          cancelText="No"
        >
          <Button
            type="text"
            icon={<DeleteFilled />}
            className="text-blue-600 hover:text-blue-800"
          />
        </Popconfirm>
      </Tooltip>
    </div>
  );
}
