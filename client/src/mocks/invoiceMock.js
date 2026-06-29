// src/mocks/invoiceMock.js
import { invoices, clients, contracts, nextId } from './data.js';
import { ok, fail } from './api.js';

export const mockGetAllInvoices = () =>
  ok(invoices.filter((i) => !i.isDeleted).map((i) => ({ ...i })));

export const mockGetInvoiceById = (id) => {
  const inv = invoices.find((i) => i.id === id && !i.isDeleted);
  return inv ? ok({ ...inv }) : fail(`Invoice ${id} not found`, 404);
};

export const mockCreateInvoice = (amount, clientId, contractId, type, reason) => {
  if (amount <= 0) return fail('Amount must be positive.');
  if (!clients.find((c) => c.id === clientId && !c.isDeleted))
    return fail('Client not found.');
  if (!contracts.find((c) => c.id === contractId))
    return fail('Contract not found.');

  // Business rule: refund invoices may only carry DepositReturn
  if (type === 'Refund' && reason !== 'DepositReturn')
    return fail('Refund invoices may only have DepositReturn reason.');
  // Business rule: payment invoices may not carry DepositReturn
  if (type === 'Payment' && reason === 'DepositReturn')
    return fail('Payment invoices cannot have DepositReturn reason.');

  const inv = { id: nextId(invoices), amount, clientId, contractId, type, reason, isDeleted: false };
  invoices.push(inv);
  return ok({ ...inv });
};

export const mockUpdateInvoiceReason = (id, reason) => {
  const inv = invoices.find((i) => i.id === id && !i.isDeleted);
  if (!inv) return fail(`Invoice ${id} not found`, 404);

  if (inv.type === 'Refund' && reason !== 'DepositReturn')
    return fail('Refund invoices may only have DepositReturn reason.');
  if (inv.type === 'Payment' && reason === 'DepositReturn')
    return fail('Payment invoices cannot have DepositReturn reason.');

  inv.reason = reason;
  return ok(null);
};
