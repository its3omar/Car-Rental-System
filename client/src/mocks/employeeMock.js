// src/mocks/employeeMock.js
import { employees, nextId } from './data.js';
import { ok, fail } from './api.js';

export const mockGetAllEmployees = () =>
  ok(employees.filter((e) => !e.isDeleted).map((e) => ({ ...e })));

export const mockGetEmployeeById = (id) => {
  const emp = employees.find((e) => e.id === id && !e.isDeleted);
  return emp ? ok({ ...emp }) : fail(`Employee ${id} not found`, 404);
};

export const mockGetEmployeeByAccountId = (accountId) => {
  const emp = employees.find((e) => e.accountId === accountId && !e.isDeleted);
  return emp ? ok({ ...emp }) : fail(`No employee linked to account ${accountId}`, 404);
};

export const mockCanEmployeeSign = (id) => {
  const emp = employees.find((e) => e.id === id && !e.isDeleted);
  if (!emp) return fail(`Employee ${id} not found`, 404);
  if (!emp.isActive) return fail('Employee is not active.');
  return ok(true);
};

export const mockCreateEmployee = (name, accountId) => {
  if (!name?.trim()) return fail('Name is required.');
  if (employees.some((e) => e.accountId === accountId && !e.isDeleted))
    return fail('Account already has an employee profile.');
  const emp = { id: nextId(employees), name: name.trim(), accountId, isActive: true, isDeleted: false };
  employees.push(emp);
  return ok(emp.id);
};

export const mockUpdateEmployeeName = (id, newName) => {
  const emp = employees.find((e) => e.id === id && !e.isDeleted);
  if (!emp) return fail(`Employee ${id} not found`, 404);
  if (!newName?.trim()) return fail('Name cannot be empty.');
  emp.name = newName.trim();
  return ok(null);
};

export const mockToggleEmployeeActive = (id) => {
  const emp = employees.find((e) => e.id === id && !e.isDeleted);
  if (!emp) return fail(`Employee ${id} not found`, 404);
  emp.isActive = !emp.isActive;
  return ok(emp.isActive);
};

export const mockDeleteEmployee = (id) => {
  const emp = employees.find((e) => e.id === id && !e.isDeleted);
  if (!emp) return fail(`Employee ${id} not found`, 404);
  emp.isDeleted = true;
  return ok(null);
};
