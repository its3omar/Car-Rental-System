// src/pages/CarsPage.jsx
import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useAsync } from '../hooks/useAsync.js';
import { carService } from '../services/carService.js';
import { carCategoryService } from '../services/carCategoryService.js';
import { Spinner, Alert, Modal, ConfirmDialog, FormGroup, Badge, EmptyState } from '../components/ui/index.jsx';
import { Plus, Search, Fuel, Trash2, Car } from 'lucide-react';

function FuelBar({ value }) {
  const color = value > 60 ? 'var(--success)' : value > 30 ? 'var(--warning)' : 'var(--danger)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ width: 64, height: 5, background: 'var(--surface2)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ width: `${value}%`, height: '100%', background: color, transition: 'width 0.3s' }} />
      </div>
      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{value}%</span>
    </div>
  );
}

function CreateCarModal({ categories, onClose, onCreated }) {
  const [form, setForm] = useState({ name: '', modelYear: new Date().getFullYear(), licensePlate: '', currentFuel: 100, categoryId: categories[0]?.id ?? '' });
  const { execute, loading, error } = useAsync(
    () => carService.create(form.name, +form.modelYear, form.licensePlate, +form.currentFuel, +form.categoryId)
  );
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    const res = await execute();
    if (res?.success) onCreated();
  };

  return (
    <Modal title="Add New Car" onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <Spinner size={14} /> : 'Create Car'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <FormGroup label="Car Name">
          <input className="form-input" value={form.name} onChange={set('name')} placeholder="e.g. Toyota Corolla" />
        </FormGroup>
        <div className="form-grid">
          <FormGroup label="Model Year">
            <input className="form-input" type="number" value={form.modelYear} onChange={set('modelYear')} />
          </FormGroup>
          <FormGroup label="License Plate">
            <input className="form-input" value={form.licensePlate} onChange={set('licensePlate')} placeholder="ABC-1234" />
          </FormGroup>
        </div>
        <div className="form-grid">
          <FormGroup label="Current Fuel (%)">
            <input className="form-input" type="number" min="0" max="100" value={form.currentFuel} onChange={set('currentFuel')} />
          </FormGroup>
          <FormGroup label="Category">
            <select className="form-select" value={form.categoryId} onChange={set('categoryId')}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </FormGroup>
        </div>
      </div>
    </Modal>
  );
}

function AddFuelModal({ car, onClose, onUpdated }) {
  const [amount, setAmount] = useState('');
  const { execute, loading, error } = useAsync(() => carService.updateFuel(car.id, +amount));

  const handleSubmit = async () => {
    const res = await execute();
    if (res?.success) onUpdated();
  };

  return (
    <Modal title={`Top Up Fuel — ${car.name}`} onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-success" onClick={handleSubmit} disabled={loading || !amount}>
          {loading ? <Spinner size={14} /> : 'Add Fuel'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <p style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
        Current level: <strong style={{ color: 'var(--text)' }}>{car.currentFuel}%</strong>
      </p>
      <FormGroup label="Amount to Add (%)">
        <input className="form-input" type="number" min="1" max="100" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 30" />
      </FormGroup>
    </Modal>
  );
}

export default function CarsPage() {
  const { data: cars, loading, error, refetch } = useFetch(carService.getAll);
  const { data: categories } = useFetch(carCategoryService.getAll);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [showCreate, setShowCreate] = useState(false);
  const [fuelTarget, setFuelTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const deleteAsync = useAsync(() => carService.delete(deleteTarget?.id));

  const filtered = useMemo(() => {
    if (!cars) return [];
    return cars.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.licensePlate.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === 'all' || (filter === 'available' && !c.isRented) || (filter === 'rented' && c.isRented);
      return matchSearch && matchFilter;
    });
  }, [cars, search, filter]);

  const catMap = useMemo(() => {
    const m = {};
    (categories ?? []).forEach((c) => (m[c.id] = c.name));
    return m;
  }, [categories]);

  const handleDelete = async () => {
    const res = await deleteAsync.execute();
    if (res?.success) { setDeleteTarget(null); refetch(); }
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><Spinner size={32} /></div>;
  if (error) return <Alert type="error">{error}</Alert>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Fleet Management</h1>
          <div className="page-subtitle">{cars?.length ?? 0} vehicles registered</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <Plus size={15} /> Add Car
        </button>
      </div>

      <div className="action-row">
        <div className="search-bar" style={{ flex: 1, minWidth: 200 }}>
          <Search size={14} />
          <input className="form-input" placeholder="Search by name or plate…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="tabs" style={{ borderBottom: 'none', marginBottom: 0 }}>
          {['all', 'available', 'rented'].map((f) => (
            <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Vehicle</th><th>Year</th><th>Plate</th><th>Category</th><th>Fuel</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={7}><EmptyState icon={<Car size={40} />} message="No cars match your search." /></td></tr>
              )}
              {filtered.map((car) => (
                <tr key={car.id}>
                  <td style={{ fontWeight: 500 }}>{car.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>{car.modelYear}</td>
                  <td><code style={{ background: 'var(--surface2)', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>{car.licensePlate}</code></td>
                  <td>{catMap[car.categoryId] ?? `#${car.categoryId}`}</td>
                  <td><FuelBar value={car.currentFuel} /></td>
                  <td><Badge variant={car.isRented ? 'yellow' : 'green'}>{car.isRented ? 'Rented' : 'Available'}</Badge></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => setFuelTarget(car)} title="Top up fuel">
                        <Fuel size={13} />
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(car)} disabled={car.isRented} title={car.isRented ? 'Cannot delete a rented car' : 'Delete'}>
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && categories && (
        <CreateCarModal categories={categories} onClose={() => setShowCreate(false)} onCreated={() => { setShowCreate(false); refetch(); }} />
      )}
      {fuelTarget && (
        <AddFuelModal car={fuelTarget} onClose={() => setFuelTarget(null)} onUpdated={() => { setFuelTarget(null); refetch(); }} />
      )}
      {deleteTarget && (
        <ConfirmDialog
          message={`Delete "${deleteTarget.name}"? This action cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteAsync.loading}
        />
      )}
    </div>
  );
}
