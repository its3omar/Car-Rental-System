// src/app/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.jsx';
import Dashboard from '../pages/Dashboard.jsx';
import CarsPage from '../pages/CarsPage.jsx';
import CategoriesPage from '../pages/CategoriesPage.jsx';
import ClientsPage from '../pages/ClientsPage.jsx';
import EmployeesPage from '../pages/EmployeesPage.jsx';
import ContractsPage from '../pages/ContractsPage.jsx';
import InvoicesPage from '../pages/InvoicesPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />
        <div className="main-content">
          <div className="page-container">
            <Routes>
              <Route path="/"           element={<Dashboard />} />
              <Route path="/cars"       element={<CarsPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/clients"    element={<ClientsPage />} />
              <Route path="/employees"  element={<EmployeesPage />} />
              <Route path="/contracts"  element={<ContractsPage />} />
              <Route path="/invoices"   element={<InvoicesPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
