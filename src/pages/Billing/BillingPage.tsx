import React, { useMemo, useState } from 'react';
import { Button, Card, Empty, Input, Select, Tag } from 'antd';
import {
  CreditCardOutlined,
  EditFilled,
  EuroOutlined,
  ExclamationCircleOutlined,
  FileTextOutlined,
  PlusOutlined,
  SearchOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useAsync } from 'react-async-states';
import { Link } from 'react-router-dom';
import BaseErrorAlert from '../../core/components/Errors/BaseErrorAlert';
import { LoadingPage } from '../../core/components/Loading';
import { PrivateRoutes } from '../../core/components/PrivateRoutes';
import { useModal } from '../../core/modals';
import { LOCAL_CURRENCY } from '../../utils/constants';
import { AddInvoiceModal } from './components/AddInvoice';
import { EditInvoiceModal } from './components/EditInvoice';
import { invoicesSource } from './data/producers';

const { Option } = Select;

// Data is fetched from invoicesSource

const statusMap: Record<string, { color: string; label: string }> = {
  DRAFT: { color: 'default', label: 'Draft' },
  SENT: { color: 'blue', label: 'Sent' },
  PAID: { color: 'green', label: 'Paid' },
  PARTIALLY_PAID: { color: 'orange', label: 'Partially Paid' },
  OVERDUE: { color: 'red', label: 'Overdue' },
  CANCELLED: { color: 'default', label: 'Cancelled' },
};

const statusOptions = ['All', ...Object.keys(statusMap)];

const BillingPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const { data, isSuccess, isPending, isError, error } = useAsync.auto({
    source: invoicesSource,
  });
  const modal = useModal();

  const filteredInvoices = useMemo(
    () =>
      (isSuccess ? data : []).filter((invoice) => {
        const matchesSearch =
          invoice.invoice_number
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          invoice.patient.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus =
          selectedStatus === 'All' || invoice.status === selectedStatus;

        return matchesSearch && matchesStatus;
      }),
    [data, isSuccess, searchTerm, selectedStatus],
  );

  const totalAmount = filteredInvoices.reduce(
    (sum, inv) => sum + parseFloat(inv.total_amount),
    0,
  );

  const totalPaid = filteredInvoices.reduce(
    (sum, inv) => sum + (inv.paid_date ? parseFloat(inv.total_amount) : 0),
    0,
  );
  const totalOutstanding = totalAmount - totalPaid;
  const overdueAmount = filteredInvoices
    .filter((inv) => inv.status === 'OVERDUE')
    .reduce((sum, inv) => sum + parseFloat(inv.patient_responsibility), 0);

  if (isPending) {
    return (
      <div className="flex h-[80vh] w-full items-center justify-center">
        <LoadingPage />
      </div>
    );
  }

  if (isError) return <BaseErrorAlert message={error.message} />;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
            Billing Management
          </h1>
        </div>
        <div className="flex gap-2">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => modal.open(AddInvoiceModal.key)}
          >
            New Invoice
          </Button>
        </div>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card>
          <div className="flex items-center gap-2">
            <EuroOutlined className="text-blue-600" />
            <div>
              <p className="text-2xl font-bold">
                {totalAmount ? totalAmount.toLocaleString() : 0}
                {LOCAL_CURRENCY}
              </p>
              <p className="text-sm text-gray-600">Total Amount</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-2">
            <CreditCardOutlined className="text-green-600" />
            <div>
              <p className="text-2xl font-bold">
                {totalPaid.toLocaleString()}
                {LOCAL_CURRENCY}{' '}
              </p>
              <p className="text-sm text-gray-600">Paid</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-2">
            <FileTextOutlined className="text-orange-600" />
            <div>
              <p className="text-2xl font-bold">
                {totalOutstanding ? totalOutstanding.toLocaleString() : 0}
                {LOCAL_CURRENCY}
              </p>
              <p className="text-sm text-gray-600">Outstanding</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-2">
            <ExclamationCircleOutlined className="text-red-600" />
            <div>
              <p className="text-2xl font-bold">
                {overdueAmount.toLocaleString()}
                {LOCAL_CURRENCY}
              </p>
              <p className="text-sm text-gray-600">Overdue</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search invoice or patient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <Select value={selectedStatus} onChange={setSelectedStatus}>
            {statusOptions.map((status) => (
              <Option key={status} value={status}>
                {status === 'All' ? 'All' : statusMap[status].label}
              </Option>
            ))}
          </Select>
        </div>
      </Card>

      {/* Invoices List */}
      <div className="space-y-4">
        {filteredInvoices.length === 0 ? (
          <Card className="py-10 text-center">
            <Empty description="No Invoices found." />
          </Card>
        ) : (
          filteredInvoices.map((invoice) => (
            <Card
              key={invoice.id}
              className="transition-shadow hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-3">
                    <h3 className="text-lg font-semibold">
                      Invoice #{invoice.invoice_number}
                    </h3>
                    <span>{invoice.patient_details.full_name}</span>
                    <Tag color={statusMap[invoice.status]?.color}>
                      {statusMap[invoice.status]?.label || invoice.status}
                    </Tag>
                  </div>

                  <div className="grid grid-cols-1 gap-4 text-sm md:grid-cols-3">
                    <div>
                      <p>
                        <strong>Issue Date:</strong>{' '}
                        {new Date(invoice.issue_date).toLocaleDateString(
                          'en-US',
                        )}
                      </p>
                      <p>
                        <strong>Due Date:</strong>{' '}
                        {new Date(invoice.due_date).toLocaleDateString('en-US')}
                      </p>
                      <p>
                        <strong>Payment Terms:</strong> {invoice.payment_terms}
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Insurance:</strong> {invoice.insurance_provider}
                      </p>
                      <p>
                        <strong>Coverage:</strong> {invoice.insurance_coverage}%
                      </p>
                      <p>
                        <strong>Insurance Amount:</strong>
                        {invoice.insurance_amount}
                        {LOCAL_CURRENCY}
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Total:</strong> {invoice.total_amount}
                        {LOCAL_CURRENCY}{' '}
                      </p>
                      <p>
                        <strong>Patient Responsibility:</strong>
                        {invoice.patient_responsibility}
                        {LOCAL_CURRENCY}
                      </p>
                      {/* {invoice.paid_date ? (
                        <p className="text-green-600">
                          <strong>Paid on:</strong>{' '}
                          {new Date(invoice.paid_date).toLocaleDateString(
                            'en-US',
                          )}
                        </p>
                      ) : (
                        <p className="text-orange-600">
                          <strong>Unpaid</strong>
                        </p>
                      )} */}
                    </div>
                  </div>
                </div>
                <div className="ml-4 flex flex-col gap-2">
                  <Button
                    icon={<EditFilled />}
                    onClick={() =>
                      modal.open(EditInvoiceModal.key, { invoice })
                    }
                  >
                    Edit
                  </Button>
                  <Link to={PrivateRoutes.BillingDetails.make(invoice.id)}>
                    <Button icon={<FileTextOutlined />}>View</Button>
                  </Link>
                  <Link to={PrivateRoutes.PatientDetails.make(invoice.patient)}>
                    <Button icon={<UserOutlined />}>Patient</Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default BillingPage;
