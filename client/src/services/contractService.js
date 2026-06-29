// src/services/contractService.js
import * as m from '../mocks/contractMock.js';
export const contractService = {
  getAll: () => m.mockGetAllContracts(),
  getById: (id) => m.mockGetContractById(id),
  create: (startDate, endDate, clientId, employeeId, carId, carCategoryId) =>
    m.mockCreateContract(startDate, endDate, clientId, employeeId, carId, carCategoryId),
};
