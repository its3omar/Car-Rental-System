# 🚗 Car Rental System

A full-stack Car Rental Management System built using **React**, **.NET 10 Web API**, **Entity Framework Core**, and **SQL Server**, following a **3-Tier Architecture**.

---

## 📌 Project Overview

This system manages the complete lifecycle of a car rental business, including:

- Managing cars and categories
- Handling clients and employees
- Creating rental contracts
- Generating invoices
- Managing user accounts

The project is designed with scalability, maintainability, and clean separation of concerns in mind using a **3-tier architecture**.

---

## 🏗️ Architecture

The system is structured into three main layers:

### 1. Presentation Layer (Frontend)
- Built with **React**
- Provides UI for managing cars, clients, contracts, and invoices
- Communicates with backend via REST API

### 2. Business Logic Layer (API)
- Built with **ASP.NET Core (.NET 10) Web API**
- Handles business rules and validation
- Exposes RESTful endpoints for frontend consumption

### 3. Data Access Layer
- Implemented using **Entity Framework Core**
- Communicates with **SQL Server**
- Handles database operations and ORM mapping

---

## 🧱 Entities

The system includes the following core entities:

- **Account** – User authentication and system access
- **Car** – Stores car details available for rental
- **CarCategories** – Classification of cars
- **Client** – Customers renting cars
- **Employee** – System employees handling operations
- **Contract** – Rental agreements between client and system
- **Invoice** – Billing and payment records

---

## 🛠️ Technologies Used

- React.js
- ASP.NET Core Web API (.NET 10)
- Entity Framework Core
- SQL Server
- RESTful API
- 3-Tier Architecture

---

## 🚀 Features

- CRUD operations for all entities
- Car rental contract management
- Invoice generation and tracking
- Client and employee management
- Structured and scalable architecture
- Separation of concerns between layers

---

## ⚙️ Setup Instructions

### Backend (.NET API)

```bash
cd Backend
dotnet restore
dotnet ef database update
dotnet run
````

### Frontend (React)

```bash
cd Frontend
npm install
npm start
```

---

## 🗄️ Database

* SQL Server is used as the primary database
* Entity Framework Core handles migrations and schema generation

---

## 📁 Project Structure (Simplified)

```
CarRentalSystem/
│
├── Entities/
├── API/
├── BusinessLogic/
├── DataAccess/
├── Frontend/
└── README.md
```

---

## 📌 Notes

This project is designed for learning and demonstrating full-stack development skills using modern technologies and clean architecture principles.

---

## 📄 License

This project is open for educational purposes.

```

