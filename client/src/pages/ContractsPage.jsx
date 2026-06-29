// src/pages/ContractsPage.jsx
import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useAsync } from '../hooks/useAsync.js';
import { contractService } from '../services/contractService.js';
import { clientService } from '../services/clientService.js';
import { employeeService } from '../services/employeeService.js';
import { carService } from '../services/carService.js';
import { carCategoryService } from '../services/carCategoryService.js';
import { Spinner, Alert, Modal, FormGroup, Badge, EmptyState } from '../components/ui/index.jsx';
import { Plus, FileText } from 'lucide-react';

function CreateContractModal({ clients, employees, cars, categories, onClose, onCreated }) {
  const today = new Date().toISOString().slice(0, 10);
  const availableCars = cars.filter((c) => !c.isRented);

  const [form, setForm] = useState({
    startDate: today,
    endDate: '',
    clientId: clients[0]?.id ?? '',
    employeeId: employees[0]?.id ?? '',
    carId: availableCars[0]?.id ?? '',
    carCategoryId: '',
  });

  // Auto-fill category when car changes
  const selectedCar = cars.find((c) => c.id === +form.carId);
  const effectiveCategoryId = form.carCategoryId || selectedCar?.categoryId || '';

  const { execute, loading, error } = useAsync(() =>
    contractService.create(form.startDate, form.endDate, +form.clientId, +form.employeeId, +form.carId, +(effectiveCategoryId))
  );

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // Calculate preview amount
  const preview = useMemo(() => {
    if (!form.startDate || !form.endDate || !effectiveCategoryId) return null;
    const cat = categories.find((c) => c.id === +effectiveCategoryId);
    if (!cat) return null;
    const days = Math.ceil((new Date(form.endDate) - new Date(form.startDate)) / 86400000);
    if (days <= 0) return null;
    return { days, rental: (days * cat.dailyPrice).toFixed(2), deposit: cat.depositAmount };
  }, [form.startDate, form.endDate, effectiveCategoryId, categories]);

  const handleSubmit = async () => {
    const res = await execute();
    if (res?.success) onCreated();
  };

  return (
    <Modal title="New Rental Contract" onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <Spinner size={14} /> : 'Create Contract'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="form-grid">
          <FormGroup label="Start Date">
            <input className="form-input" type="date" value={form.startDate} onChange={set('startDate')} />
          </FormGroup>
          <FormGroup label="End Date">
            <input className="form-input" type="date" value={form.endDate} onChange={set('endDate')} />
          </FormGroup>
        </div>
        <div className="form-grid">
          <FormGroup label="Client">
            <select className="form-select" value={form.clientId} onChange={set('clientId')}>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Employee (signing)">
            <select className="form-select" value={form.employeeId} onChange={set('employeeId')}>
              {employees.map((e) => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </FormGroup>
        </div>
        <div className="form-grid">
          <FormGroup label="Car (available only)">
            <select className="form-select" value={form.carId} onChange={(e) => {
              const car = cars.find((c) => c.id === +e.target.value);
              setForm((f) => ({ ...f, carId: e.target.value, carCategoryId: String(car?.categoryId ?? '') }));
            }}>
              {availableCars.map((c) => <option key={c.id} value={c.id}>{c.name} ({c.licensePlate})</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Category">
            <select className="form-select" value={effectiveCategoryId} onChange={set('carCategoryId')}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name} — ${c.dailyPrice}/day</option>)}
            </select>
          </FormGroup>
        </div>
        {preview && (
          <div style={{ background: 'var(--accent-dim)', border: '1px solid var(--accent)', borderRadius: 'var(--radius)', padding: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, textAlign: 'center' }}>
            <div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Duration</div><div style={{ fontWeight: 700 }}>{preview.days} days</div></div>
            <div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Rental</div><div style={{ fontWeight: 700, color: 'var(--success)' }}>${preview.rental}</div></div>
            <div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Deposit</div><div style={{ fontWeight: 700 }}>${preview.deposit}</div></div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default function ContractsPage() {
  const { data: contracts, loading, error, refetch } = useFetch(contractService.getAll);
  const { data: clients } = useFetch(clientService.getAll);
  const { data: employees } = useFetch(employeeService.getAll);
  const { data: cars } = useFetch(carService.getAll);
  const { data: categories } = useFetch(carCategoryService.getAll);
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState('all');

  const clientMap = useMemo(() => { const m = {}; (clients ?? []).forEach((c) => (m[c.id] = c.name)); return m; }, [clients]);
  const empMap = useMemo(() => { const m = {}; (employees ?? []).forEach((e) => (m[e.id] = e.name)); return m; }, [employees]);
  const carMap = useMemo(() => { const m = {}; (cars ?? []).forEach((c) => (m[c.id] = c.name)); return m; }, [cars]);

  const filtered = useMemo(() => (contracts ?? []).filter((c) =>
    filter === 'all' || (filter === 'active' && c.isActive) || (filter === 'closed' && !c.isActive)
  ), [contracts, filter]);

  const allDataReady = clients && employees && cars && categories;

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><Spinner size={32} /></div>;
  if (error) return <Alert type="error">{error}</Alert>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Rental Contracts</h1>
          <div className="page-subtitle">{contracts?.length ?? 0} total contracts</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)} disabled={!allDataReady}>
          <Plus size={15} /> New Contract
        </button>
      </div>

      <div className="tabs">
        {['all', 'active', 'closed'].map((f) => (
          <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>Client</th><th>Employee</th><th>Car</th><th>Period</th><th>Rental</th><th>Deposit</th><th>Status</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={8}><EmptyState icon={<FileText size={40} />} message="No contracts found." /></td></tr>}
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td style={{ color: 'var(--text-faint)' }}>#{c.id}</td>
                  <td style={{ fontWeight: 500 }}>{clientMap[c.clientId] ?? `#${c.clientId}`}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{empMap[c.employeeId] ?? `#${c.employeeId}`}</td>
                  <td>{carMap[c.carId] ?? `#${c.carId}`}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.startDate} → {c.endDate}</td>
                  <td style={{ color: 'var(--success)', fontWeight: 600 }}>${c.totalAmount}</td>
                  <td>${c.depositAmount}</td>
                  <td><Badge variant={c.isActive ? 'green' : 'gray'}>{c.isActive ? 'Active' : 'Closed'}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && allDataReady && (
        <CreateContractModal
          clients={clients} employees={employees} cars={cars} categories={categories}
          onClose={() => setShowCreate(false)}
          onCreated={() => { setShowCreate(false); refetch(); }}
        />
      )}
    </div>
  );
}
