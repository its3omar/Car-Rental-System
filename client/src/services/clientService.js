// src/services/clientService.js
import * as m from '../mocks/clientMock.js';
export const clientService = {
  getAll: () => m.mockGetAllClients(),
  getById: (id) => m.mockGetClientById(id),
  getByAccountId: (accountId) => m.mockGetClientByAccountId(accountId),
  canRent: (id) => m.mockCanClientRent(id),
  create: (name, accountId, address, licenseNumber, licenseExpiry) =>
    m.mockCreateClient(name, accountId, address, licenseNumber, licenseExpiry),
  updateName: (id, name) => m.mockUpdateClientName(id, name),
  updateAddress: (id, address) => m.mockUpdateClientAddress(id, address),
  updateLicenseNumber: (id, number) => m.mockUpdateClientLicenseNumber(id, number),
  updateLicenseExpiry: (id, date) => m.mockUpdateClientLicenseExpiry(id, date),
  delete: (id) => m.mockDeleteClient(id),
};
