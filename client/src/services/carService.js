// src/services/carService.js
// Service layer — swap mock imports for real fetch calls to go live.
import {
  mockGetAllCars,
  mockGetCarById,
  mockCreateCar,
  mockUpdateFuelLevel,
  mockRentCar,
  mockReturnCar,
  mockDeleteCar,
} from '../mocks/carMock.js';

export const carService = {
  getAll: () => mockGetAllCars(),
  getById: (id) => mockGetCarById(id),
  create: (name, modelYear, licensePlate, currentFuel, categoryId) =>
    mockCreateCar(name, modelYear, licensePlate, currentFuel, categoryId),
  updateFuel: (id, addedFuel) => mockUpdateFuelLevel(id, addedFuel),
  rent: (id) => mockRentCar(id),
  return: (id) => mockReturnCar(id),
  delete: (id) => mockDeleteCar(id),
};
