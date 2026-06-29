// src/mocks/clientMock.js
import { clients, nextId } from './data.js';
import { ok, fail } from './api.js';

export const mockGetAllClients = () =>
  ok(clients.filter((c) => !c.isDeleted).map((c) => ({ ...c })));

export const mockGetClientById = (id) => {
  const client = clients.find((c) => c.id === id && !c.isDeleted);
  return client ? ok({ ...client }) : fail(`Client ${id} not found`, 404);
};

export const mockGetClientByAccountId = (accountId) => {
  const client = clients.find((c) => c.accountId === accountId && !c.isDeleted);
  return client ? ok({ ...client }) : fail(`No client linked to account ${accountId}`, 404);
};

export const mockCanClientRent = (id) => {
  const client = clients.find((c) => c.id === id && !c.isDeleted);
  if (!client) return fail(`Client ${id} not found`, 404);
  const expiry = new Date(client.licenseExpiry);
  if (expiry < new Date()) return fail('Driver license has expired.');
  return ok(true);
};

export const mockCreateClient = (name, accountId, address, driverLicenseNumber, licenseExpiry) => {
  if (!name?.trim()) return fail('Name is required.');
  if (!driverLicenseNumber?.trim()) return fail('License number is required.');
  if (clients.some((c) => c.accountId === accountId && !c.isDeleted))
    return fail('Account already has a client profile.');
  const client = {
    id: nextId(clients),
    name: name.trim(),
    accountId,
    address,
    driverLicenseNumber: driverLicenseNumber.trim(),
    licenseExpiry,
    isDeleted: false,
  };
  clients.push(client);
  return ok(client.id);
};

export const mockUpdateClientName = (id, newName) => {
  const client = clients.find((c) => c.id === id && !c.isDeleted);
  if (!client) return fail(`Client ${id} does not exist`, 404);
  if (!newName?.trim()) return fail('Name cannot be empty.');
  client.name = newName.trim();
  return ok(null);
};

export const mockUpdateClientAddress = (id, newAddress) => {
  const client = clients.find((c) => c.id === id && !c.isDeleted);
  if (!client) return fail(`Client ${id} does not exist`, 404);
  client.address = newAddress;
  return ok(null);
};

export const mockUpdateClientLicenseNumber = (id, newLicenseNumber) => {
  const client = clients.find((c) => c.id === id && !c.isDeleted);
  if (!client) return fail(`Client ${id} does not exist`, 404);
  client.driverLicenseNumber = newLicenseNumber.trim();
  return ok(null);
};

export const mockUpdateClientLicenseExpiry = (id, newExpiryDate) => {
  const client = clients.find((c) => c.id === id && !c.isDeleted);
  if (!client) return fail(`Client ${id} does not exist`, 404);
  client.licenseExpiry = newExpiryDate;
  return ok(null);
};

export const mockDeleteClient = (id) => {
  const client = clients.find((c) => c.id === id && !c.isDeleted);
  if (!client) return fail(`Client ${id} not found`, 404);
  client.isDeleted = true;
  return ok(null);
};
