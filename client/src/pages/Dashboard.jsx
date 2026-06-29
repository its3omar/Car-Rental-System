// src/pages/Dashboard.jsx
import { useFetch } from '../hooks/useFetch.js';
import { carService } from '../services/carService.js';
import { clientService } from '../services/clientService.js';
import { contractService } from '../services/contractService.js';
import { invoiceService } from '../services/invoiceService.js';
import { employeeService } from '../services/employeeService.js';
import { Car, Users, FileText, Receipt, UserCog, TrendingUp } from 'lucide-react';
import { Spinner } from '../components/ui/index.jsx';
import { Link } from 'react-router-dom';

function StatCard({ icon: Icon, label, value, color = 'var(--accent)', to }) {
  const card = (
    <div className="stat-card" style={{ '--accent': color }}>
      <div className="stat-icon" style={{ background: `${color}22`, color }}>
        <Icon size={18} />
      </div>
      <div className="stat-value">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
  return to ? <Link to={to} style={{ textDecoration: 'none' }}>{card}</Link> : card;
}

export default function Dashboard() {
  const cars      = useFetch(carService.getAll);
  const clients   = useFetch(clientService.getAll);
  const contracts = useFetch(contractService.getAll);
  const invoices  = useFetch(invoiceService.getAll);
  const employees = useFetch(employeeService.getAll);

  const rentedCars    = cars.data?.filter((c) => c.isRented).length ?? 0;
  const availableCars = cars.data?.filter((c) => !c.isRented).length ?? 0;
  const activeContracts = contracts.data?.filter((c) => c.isActive).length ?? 0;
  const totalRevenue  = invoices.data?.filter((i) => i.type === 'Payment' && i.reason === 'Rental')
    .reduce((sum, i) => sum + i.amount, 0) ?? 0;

  const loading = cars.loading || clients.loading || contracts.loading;

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
        <Spinner size={32} />
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <div className="page-subtitle">Fleet overview at a glance</div>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard icon={Car}    label="Total Fleet"      value={cars.data?.length}   to="/cars" />
        <StatCard icon={Car}    label="Available"        value={availableCars}        color="var(--success)" to="/cars" />
        <StatCard icon={Car}    label="Currently Rented" value={rentedCars}           color="var(--warning)" />
        <StatCard icon={Users}  label="Clients"          value={clients.data?.length} color="#a78bfa" to="/clients" />
        <StatCard icon={UserCog} label="Employees"       value={employees.data?.length} color="#38bdf8" to="/employees" />
        <StatCard icon={FileText} label="Active Contracts" value={activeContracts}    color="var(--warning)" to="/contracts" />
        <StatCard icon={Receipt} label="Total Invoices"  value={invoices.data?.length} color="#f472b6" to="/invoices" />
        <StatCard icon={TrendingUp} label="Rental Revenue" value={`$${totalRevenue.toFixed(2)}`} color="var(--success)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Recent contracts */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: 16, fontSize: 15 }}>
            Recent Contracts
          </h3>
          <table>
            <thead>
              <tr>
                <th>#</th><th>Client</th><th>Dates</th><th>Amount</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(contracts.data ?? []).slice(-5).reverse().map((c) => (
                <tr key={c.id}>
                  <td style={{ color: 'var(--text-faint)' }}>#{c.id}</td>
                  <td>Client #{c.clientId}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.startDate} → {c.endDate}</td>
                  <td style={{ color: 'var(--success)', fontWeight: 600 }}>${c.totalAmount}</td>
                  <td><span className={`badge ${c.isActive ? 'badge-green' : 'badge-gray'}`}>{c.isActive ? 'Active' : 'Closed'}</span></td>
                </tr>
              ))}
              {!contracts.data?.length && (
                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 24 }}>No contracts yet</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Fleet status */}
        <div className="card">
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: 16, fontSize: 15 }}>
            Fleet Status
          </h3>
          <table>
            <thead>
              <tr><th>Car</th><th>Year</th><th>Plate</th><th>Fuel</th><th>Status</th></tr>
            </thead>
            <tbody>
              {(cars.data ?? []).slice(0, 6).map((car) => (
                <tr key={car.id}>
                  <td style={{ fontWeight: 500 }}>{car.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{car.modelYear}</td>
                  <td style={{ fontSize: 12, fontFamily: 'monospace', color: 'var(--text-muted)' }}>{car.licensePlate}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 48, height: 4, background: 'var(--surface2)', borderRadius: 2, overflow: 'hidden' }}>
                        <div style={{ width: `${car.currentFuel}%`, height: '100%', background: car.currentFuel > 30 ? 'var(--success)' : 'var(--danger)', transition: 'width 0.3s' }} />
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{car.currentFuel}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${car.isRented ? 'badge-yellow' : 'badge-green'}`}>{car.isRented ? 'Rented' : 'Free'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
