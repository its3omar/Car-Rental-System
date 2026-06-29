// src/services/employeeService.js
import * as m from '../mocks/employeeMock.js';
export const employeeService = {
  getAll: () => m.mockGetAllEmployees(),
  getById: (id) => m.mockGetEmployeeById(id),
  getByAccountId: (accountId) => m.mockGetEmployeeByAccountId(accountId),
  canSign: (id) => m.mockCanEmployeeSign(id),
  create: (name, accountId) => m.mockCreateEmployee(name, accountId),
  updateName: (id, name) => m.mockUpdateEmployeeName(id, name),
  toggleActive: (id) => m.mockToggleEmployeeActive(id),
  delete: (id) => m.mockDeleteEmployee(id),
};
