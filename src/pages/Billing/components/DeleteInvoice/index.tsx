import React from 'react';
import { Button, Popconfirm } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import { useProducer } from 'react-async-states';
import { deleteInvoiceProducer } from '../../data/producers';

interface Props {
  invoiceId: string;
}

const DeleteInvoice: React.FC<Props> = ({ invoiceId }) => {
  const deleteInvoice = useProducer(deleteInvoiceProducer);

  return (
    <Popconfirm
      title="Supprimer la facture"
      description="Êtes-vous sûr de vouloir supprimer cette facture ?"
      okText="Oui"
      cancelText="Non"
      onConfirm={async () => {
        await deleteInvoice.run({ id: invoiceId });
      }}
    >
      <Button danger icon={<DeleteOutlined />}>
        Supprimer
      </Button>
    </Popconfirm>
  );
};

export default DeleteInvoice;
