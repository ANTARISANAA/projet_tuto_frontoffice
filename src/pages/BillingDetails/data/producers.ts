import { type Producer, createSource } from 'async-states';
import { API, type ApiError } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { Invoice, Payment, PaymentFormValues } from '../types';

export const invoiceDetailsProducer: Producer<
  Invoice,
  [{ invoiceId: string }],
  ApiError
> = async ({ args: [{ invoiceId }] }) =>
  await API.get(ADMIN_API_PATHS.billing.invoices.getById(invoiceId));

export const invoicePaymentsProducer: Producer<
  Payment[],
  { invoiceId: string }[],
  ApiError
> = async ({ args: [{ invoiceId }] }) => {
  const response = (await API.get(
    `${ADMIN_API_PATHS.billing.payment.base}?invoice=${invoiceId}`,
  )) as {
    results: Payment[];
  };
  return response.results;
};

export const invoicePaymentsSource = createSource<
  Payment[],
  { invoiceId: string }[],
  ApiError
>({
  key: 'slots',
  producer: invoicePaymentsProducer,
});

export const exportInvoiceProducer: Producer<
  void,
  [{ invoiceId: string; invoiceNumber: string }],
  ApiError
> = async ({ args: [{ invoiceId, invoiceNumber }] }) => {
  const response = (await API.get(
    ADMIN_API_PATHS.billing.invoices.csv(invoiceId),
    { responseType: 'blob' },
  )) as Blob;

  const url = window.URL.createObjectURL(
    new Blob([response], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    }),
  );

  const link = document.createElement('a');
  link.href = url;
  const downloadedFileName = `Invoice ${invoiceNumber}-${new Date().toISOString()}.xlsx`;
  link.setAttribute('download', downloadedFileName);
  document.body.appendChild(link);
  link.click();
  if (link.parentNode) {
    link.parentNode.removeChild(link);
  }
};

export const addInvoicePaymentProducer: Producer<
  Payment,
  [PaymentFormValues],
  ApiError
> = async ({ args: [payment] }) =>
  await API.post(ADMIN_API_PATHS.billing.payment.base, payment);

export const updateInvoicePaymentProducer: Producer<
  Payment,
  [PaymentFormValues],
  ApiError
> = async ({ args: [payment] }) =>
  await API.put(ADMIN_API_PATHS.billing.payment.update(payment.id), payment);

export const deleteInvoicePaymentProducer: Producer<
  void,
  [{ id: string }],
  ApiError
> = async ({ args: [{ id }] }) =>
  await API.delete(ADMIN_API_PATHS.billing.payment.delete(id));
