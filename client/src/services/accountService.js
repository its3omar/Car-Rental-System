// src/services/accountService.js
import * as m from '../mocks/accountMock.js';
export const accountService = {
  getAll: () => m.mockGetAllAccounts(),
  getById: (id) => m.mockGetAccountById(id),
  register: (email, password, passwordConfirm) => m.mockCreateAccount(email, password, passwordConfirm),
  login: (email, password) => m.mockLogin(email, password),
  updatePassword: (id, oldPw, newPw) => m.mockUpdatePassword(id, oldPw, newPw),
  delete: (id) => m.mockDeleteAccount(id),
};
