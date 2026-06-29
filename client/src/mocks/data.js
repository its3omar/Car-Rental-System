// src/mocks/data.js
// Central store for all mock data. Mutations operate on these arrays directly.

export const carCategories = [
  { id: 1, name: 'Economy',   dailyPrice: 29.99,  depositAmount: 200.00 },
  { id: 2, name: 'Compact',   dailyPrice: 44.99,  depositAmount: 300.00 },
  { id: 3, name: 'SUV',       dailyPrice: 74.99,  depositAmount: 500.00 },
  { id: 4, name: 'Luxury',    dailyPrice: 129.99, depositAmount: 1000.00 },
  { id: 5, name: 'Van',       dailyPrice: 89.99,  depositAmount: 600.00 },
];

export const cars = [
  { id: 1, name: 'Toyota Yaris',       modelYear: 2022, licensePlate: 'ABC-1234', currentFuel: 45, categoryId: 1, isRented: false, isDeleted: false },
  { id: 2, name: 'Honda Civic',         modelYear: 2023, licensePlate: 'XYZ-5678', currentFuel: 60, categoryId: 2, isRented: true,  isDeleted: false },
  { id: 3, name: 'Nissan Kicks',        modelYear: 2022, licensePlate: 'DEF-9012', currentFuel: 30, categoryId: 3, isRented: false, isDeleted: false },
  { id: 4, name: 'BMW 5 Series',        modelYear: 2024, licensePlate: 'GHI-3456', currentFuel: 55, categoryId: 4, isRented: false, isDeleted: false },
  { id: 5, name: 'Ford Transit',        modelYear: 2021, licensePlate: 'JKL-7890', currentFuel: 80, categoryId: 5, isRented: true,  isDeleted: false },
  { id: 6, name: 'Hyundai Elantra',     modelYear: 2023, licensePlate: 'MNO-2345', currentFuel: 40, categoryId: 2, isRented: false, isDeleted: false },
  { id: 7, name: 'Kia Sportage',        modelYear: 2022, licensePlate: 'PQR-6789', currentFuel: 50, categoryId: 3, isRented: false, isDeleted: false },
  { id: 8, name: 'Mercedes E-Class',    modelYear: 2024, licensePlate: 'STU-0123', currentFuel: 70, categoryId: 4, isRented: false, isDeleted: false },
];

export const accounts = [
  { id: 1, email: 'alice@example.com',  passwordHash: 'hashed_pw_1' },
  { id: 2, email: 'bob@example.com',    passwordHash: 'hashed_pw_2' },
  { id: 3, email: 'carol@example.com',  passwordHash: 'hashed_pw_3' },
  { id: 4, email: 'emp1@drivefleet.com',passwordHash: 'hashed_pw_4' },
  { id: 5, email: 'emp2@drivefleet.com',passwordHash: 'hashed_pw_5' },
];

export const clients = [
  { id: 1, name: 'Alice Johnson',  accountId: 1, address: '12 Oak Street, Springfield',    driverLicenseNumber: 'DL-112233', licenseExpiry: '2026-08-15', isDeleted: false },
  { id: 2, name: 'Bob Martinez',   accountId: 2, address: '45 Maple Ave, Shelbyville',     driverLicenseNumber: 'DL-445566', licenseExpiry: '2025-03-20', isDeleted: false },
  { id: 3, name: 'Carol Williams', accountId: 3, address: '88 Pine Blvd, Capital City',    driverLicenseNumber: 'DL-778899', licenseExpiry: '2027-11-30', isDeleted: false },
];

export const employees = [
  { id: 1, name: 'James Rivera',  accountId: 4, isActive: true,  isDeleted: false },
  { id: 2, name: 'Sophia Chen',   accountId: 5, isActive: true,  isDeleted: false },
];

export const contracts = [
  {
    id: 1,
    startDate: '2024-11-01', endDate: '2024-11-05',
    clientId: 1, employeeId: 1, carId: 2, carCategoryId: 2,
    totalAmount: 179.96, depositAmount: 300.00,
    isActive: false,
  },
  {
    id: 2,
    startDate: '2024-12-10', endDate: '2024-12-17',
    clientId: 3, employeeId: 2, carId: 5, carCategoryId: 5,
    totalAmount: 629.93, depositAmount: 600.00,
    isActive: true,
  },
];

// InvoiceType: 'Payment' | 'Refund'
// InvoiceReason: 'Rental' | 'Deposit' | 'LateFee' | 'DepositReturn' | 'AdHoc'
export const invoices = [
  { id: 1, amount: 179.96, clientId: 1, contractId: 1, type: 'Payment', reason: 'Rental',        isDeleted: false },
  { id: 2, amount: 300.00, clientId: 1, contractId: 1, type: 'Payment', reason: 'Deposit',       isDeleted: false },
  { id: 3, amount: 300.00, clientId: 1, contractId: 1, type: 'Refund',  reason: 'DepositReturn', isDeleted: false },
  { id: 4, amount: 629.93, clientId: 3, contractId: 2, type: 'Payment', reason: 'Rental',        isDeleted: false },
  { id: 5, amount: 600.00, clientId: 3, contractId: 2, type: 'Payment', reason: 'Deposit',       isDeleted: false },
];

// Auto-increment helpers
export const nextId = (arr) => (arr.length === 0 ? 1 : Math.max(...arr.map((x) => x.id)) + 1);
