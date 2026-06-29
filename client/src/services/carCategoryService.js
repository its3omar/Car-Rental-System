// src/services/carCategoryService.js
import {
  mockGetAllCategories,
  mockGetCategoryById,
  mockGetCategoryDailyPrice,
  mockGetCategoryDeposit,
  mockUpdateCategoryDailyPrice,
  mockCreateCategory,
} from '../mocks/carCategoryMock.js';

export const carCategoryService = {
  getAll: () => mockGetAllCategories(),
  getById: (id) => mockGetCategoryById(id),
  getDailyPrice: (id) => mockGetCategoryDailyPrice(id),
  getDeposit: (id) => mockGetCategoryDeposit(id),
  updateDailyPrice: (id, rate) => mockUpdateCategoryDailyPrice(id, rate),
  create: (name, dailyPrice, depositAmount) => mockCreateCategory(name, dailyPrice, depositAmount),
};
