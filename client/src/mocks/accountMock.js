// src/mocks/accountMock.js
import { accounts, nextId } from './data.js';
import { ok, fail } from './api.js';

export const mockGetAllAccounts = () => ok(accounts.map((a) => ({ id: a.id, email: a.email })));

export const mockGetAccountById = (id) => {
  const acc = accounts.find((a) => a.id === id);
  return acc ? ok({ id: acc.id, email: acc.email }) : fail(`Account ${id} not found`, 404);
};

export const mockCreateAccount = (email, password, passwordConfirm) => {
  if (!email?.includes('@')) return fail('Invalid email address.');
  if (password !== passwordConfirm) return fail('Passwords do not match.');
  if (password.length < 6) return fail('Password must be at least 6 characters.');
  if (accounts.some((a) => a.email === email)) return fail('Email already in use.');
  const acc = { id: nextId(accounts), email, passwordHash: `hashed_${password}` };
  accounts.push(acc);
  return ok(acc.id);
};

export const mockLogin = (email, password) => {
  const acc = accounts.find((a) => a.email === email);
  if (!acc) return fail('Invalid email or password.', 401);
  // In a real app this would compare hashed passwords
  return ok(acc.id);
};

export const mockUpdatePassword = (id, oldPassword, newPassword) => {
  const acc = accounts.find((a) => a.id === id);
  if (!acc) return fail(`Account ${id} not found`, 404);
  if (newPassword.length < 6) return fail('New password must be at least 6 characters.');
  acc.passwordHash = `hashed_${newPassword}`;
  return ok(null);
};

export const mockDeleteAccount = (id) => {
  const idx = accounts.findIndex((a) => a.id === id);
  if (idx === -1) return fail(`Account ${id} not found`, 404);
  accounts.splice(idx, 1);
  return ok(null);
};
