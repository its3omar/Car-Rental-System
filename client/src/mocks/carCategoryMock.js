// src/mocks/carCategoryMock.js
import { carCategories, nextId } from './data.js';
import { ok, fail } from './api.js';

export const mockGetAllCategories = () => ok([...carCategories]);

export const mockGetCategoryById = (id) => {
  const cat = carCategories.find((c) => c.id === id);
  return cat ? ok({ ...cat }) : fail(`Category ${id} not found`, 404);
};

export const mockGetCategoryDailyPrice = (id) => {
  const cat = carCategories.find((c) => c.id === id);
  return cat ? ok(cat.dailyPrice) : fail(`Category ${id} not found`, 404);
};

export const mockGetCategoryDeposit = (id) => {
  const cat = carCategories.find((c) => c.id === id);
  return cat ? ok(cat.depositAmount) : fail(`Category ${id} not found`, 404);
};

export const mockUpdateCategoryDailyPrice = (id, newDailyRate) => {
  if (newDailyRate <= 0) return fail('Daily rate must be positive.');
  const cat = carCategories.find((c) => c.id === id);
  if (!cat) return fail(`Category ${id} not found`, 404);
  cat.dailyPrice = newDailyRate;
  return ok(null);
};

export const mockCreateCategory = (name, dailyPrice, depositAmount) => {
  if (!name?.trim()) return fail('Name is required.');
  if (dailyPrice <= 0) return fail('Daily price must be positive.');
  const cat = { id: nextId(carCategories), name: name.trim(), dailyPrice, depositAmount };
  carCategories.push(cat);
  return ok(cat.id);
};
