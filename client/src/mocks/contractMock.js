// src/mocks/contractMock.js
import { contracts, clients, employees, cars, carCategories, invoices, nextId } from './data.js';
import { ok, fail } from './api.js';

export const mockGetAllContracts = () => ok(contracts.map((c) => ({ ...c })));

export const mockGetContractById = (id) => {
  const contract = contracts.find((c) => c.id === id);
  return contract ? ok({ ...contract }) : fail(`Contract ${id} not found`, 404);
};

export const mockCreateContract = (startDate, endDate, clientId, employeeId, carId, carCategoryId) => {
  const client = clients.find((c) => c.id === clientId && !c.isDeleted);
  if (!client) return fail('Client not found.');

  const expiry = new Date(client.licenseExpiry);
  if (expiry < new Date()) return fail('Client driver license has expired.');

  const emp = employees.find((e) => e.id === employeeId && !e.isDeleted);
  if (!emp) return fail('Employee not found.');
  if (!emp.isActive) return fail('Employee is not active.');

  const car = cars.find((c) => c.id === carId && !c.isDeleted);
  if (!car) return fail('Car not found.');
  if (car.isRented) return fail('Car is already rented.');

  const category = carCategories.find((c) => c.id === carCategoryId);
  if (!category) return fail('Car category not found.');

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (end <= start) return fail('End date must be after start date.');

  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  const totalAmount = +(days * category.dailyPrice).toFixed(2);
  const depositAmount = category.depositAmount;

  // Mark car as rented
  car.isRented = true;

  const contract = {
    id: nextId(contracts),
    startDate,
    endDate,
    clientId,
    employeeId,
    carId,
    carCategoryId,
    totalAmount,
    depositAmount,
    isActive: true,
  };
  contracts.push(contract);

  // Auto-generate invoices
  invoices.push({
    id: nextId(invoices),
    amount: totalAmount,
    clientId,
    contractId: contract.id,
    type: 'Payment',
    reason: 'Rental',
    isDeleted: false,
  });
  invoices.push({
    id: nextId(invoices),
    amount: depositAmount,
    clientId,
    contractId: contract.id,
    type: 'Payment',
    reason: 'Deposit',
    isDeleted: false,
  });

  return ok({ ...contract });
};
