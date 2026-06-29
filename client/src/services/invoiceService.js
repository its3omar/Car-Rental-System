// src/services/invoiceService.js
import * as m from '../mocks/invoiceMock.js';
export const invoiceService = {
  getAll: () => m.mockGetAllInvoices(),
  getById: (id) => m.mockGetInvoiceById(id),
  create: (amount, clientId, contractId, type, reason) =>
    m.mockCreateInvoice(amount, clientId, contractId, type, reason),
  updateReason: (id, reason) => m.mockUpdateInvoiceReason(id, reason),
};
