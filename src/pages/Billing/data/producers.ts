/* eslint-disable @typescript-eslint/no-explicit-any */
import { type Producer, createSource } from 'async-states';
import { API, type ApiError } from '../../../config/api';
import { ADMIN_API_PATHS } from '../../../utils/apiPaths';
import type { Invoice } from '../../BillingDetails/types';
import type { InvoicePayload, PaymentPayload } from '../types';

export const invoicesSource = createSource<Invoice[], [], ApiError>({
  key: 'billing-invoices',
  producer: async () => {
    const response = (await API.get(ADMIN_API_PATHS.billing.invoices.base)) as {
      results: Invoice[];
    };
    return response.results;
  },
});

export const addInvoiceProducer: Producer<
  Invoice,
  [InvoicePayload],
  ApiError
> = async ({ args: [payload] }) =>
  await API.post(ADMIN_API_PATHS.billing.invoices.base, payload);

export const updateInvoiceProducer: Producer<
  Invoice,
  [InvoicePayload],
  ApiError
> = async ({ args: [payload] }) =>
  await API.put(ADMIN_API_PATHS.billing.invoices.update(payload.id), payload);

export const deleteInvoiceProducer: Producer<
  void,
  [{ id: string }],
  ApiError
> = async ({ args: [{ id }] }) =>
  await API.delete(ADMIN_API_PATHS.billing.invoices.delete(id));

export const addPaymentProducer: Producer<
  unknown,
  [PaymentPayload],
  ApiError
> = async ({ args: [payload] }) =>
  await API.post(ADMIN_API_PATHS.billing.payment.base, payload);
