// src/mocks/carMock.js
import { cars, nextId } from './data.js';
import { ok, fail } from './api.js';

export const mockGetAllCars = () => ok(cars.filter((c) => !c.isDeleted).map((c) => ({ ...c })));

export const mockGetCarById = (id) => {
  const car = cars.find((c) => c.id === id && !c.isDeleted);
  return car ? ok({ ...car }) : fail(`Car ${id} not found`, 404);
};

export const mockCreateCar = (name, modelYear, licensePlate, currentFuel, categoryId) => {
  if (!name?.trim()) return fail('Name is required.');
  if (!licensePlate?.trim()) return fail('License plate is required.');
  if (cars.some((c) => c.licensePlate === licensePlate && !c.isDeleted))
    return fail('License plate already in use.');
  const car = {
    id: nextId(cars),
    name: name.trim(),
    modelYear,
    licensePlate: licensePlate.trim(),
    currentFuel,
    categoryId,
    isRented: false,
    isDeleted: false,
  };
  cars.push(car);
  return ok(car.id);
};

export const mockUpdateFuelLevel = (id, addedFuel) => {
  const car = cars.find((c) => c.id === id && !c.isDeleted);
  if (!car) return fail(`Car ${id} not found`, 404);
  if (addedFuel <= 0) return fail('Added fuel must be positive.');
  car.currentFuel = Math.min(100, car.currentFuel + addedFuel);
  return ok(null);
};

export const mockRentCar = (id) => {
  const car = cars.find((c) => c.id === id && !c.isDeleted);
  if (!car) return fail(`Car ${id} not found`, 404);
  if (car.isRented) return fail('Car is already rented.');
  car.isRented = true;
  return ok(null);
};

export const mockReturnCar = (id) => {
  const car = cars.find((c) => c.id === id && !c.isDeleted);
  if (!car) return fail(`Car ${id} not found`, 404);
  car.isRented = false;
  return ok(null);
};

export const mockDeleteCar = (id) => {
  const car = cars.find((c) => c.id === id && !c.isDeleted);
  if (!car) return fail(`Car ${id} not found`, 404);
  if (car.isRented) return fail('Cannot delete a car that is currently rented.');
  car.isDeleted = true;
  return ok(null);
};
