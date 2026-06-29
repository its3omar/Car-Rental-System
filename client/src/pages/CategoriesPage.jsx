// src/pages/CategoriesPage.jsx
import { useState } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useAsync } from '../hooks/useAsync.js';
import { carCategoryService } from '../services/carCategoryService.js';
import { Spinner, Alert, Modal, FormGroup } from '../components/ui/index.jsx';
import { Plus, Pencil, Tag } from 'lucide-react';

function CategoryModal({ category, onClose, onSaved }) {
  const isEdit = !!category;
  const [form, setForm] = useState({
    name: category?.name ?? '',
    dailyPrice: category?.dailyPrice ?? '',
    depositAmount: category?.depositAmount ?? '',
  });
  const { execute: createExec, loading: cLoading, error: cError } = useAsync(
    () => carCategoryService.create(form.name, +form.dailyPrice, +form.depositAmount)
  );
  const { execute: updateExec, loading: uLoading, error: uError } = useAsync(
    () => carCategoryService.updateDailyPrice(category?.id, +form.dailyPrice)
  );
  const loading = cLoading || uLoading;
  const error = cError || uError;
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    const res = isEdit ? await updateExec() : await createExec();
    if (res?.success) onSaved();
  };

  return (
    <Modal title={isEdit ? `Edit ${category.name}` : 'New Category'} onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <Spinner size={14} /> : isEdit ? 'Save' : 'Create'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {!isEdit && (
          <FormGroup label="Category Name">
            <input className="form-input" value={form.name} onChange={set('name')} placeholder="e.g. Economy" />
          </FormGroup>
        )}
        <div className="form-grid">
          <FormGroup label="Daily Price ($)">
            <input className="form-input" type="number" step="0.01" value={form.dailyPrice} onChange={set('dailyPrice')} />
          </FormGroup>
          {!isEdit && (
            <FormGroup label="Deposit Amount ($)">
              <input className="form-input" type="number" step="0.01" value={form.depositAmount} onChange={set('depositAmount')} />
            </FormGroup>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default function CategoriesPage() {
  const { data: categories, loading, error, refetch } = useFetch(carCategoryService.getAll);
  const [modal, setModal] = useState(null); // null | { category? }

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><Spinner size={32} /></div>;
  if (error) return <Alert type="error">{error}</Alert>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Car Categories</h1>
          <div className="page-subtitle">Manage rental tiers and pricing</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({})}>
          <Plus size={15} /> New Category
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {categories?.map((cat) => (
          <div key={cat.id} className="card" style={{ position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--accent-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                  <Tag size={16} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16 }}>{cat.name}</h3>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setModal({ category: cat })}>
                <Pencil size={13} />
              </button>
            </div>
            <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Daily Rate</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--success)' }}>${cat.dailyPrice}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Deposit</span>
                <span style={{ fontWeight: 600 }}>${cat.depositAmount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modal !== null && (
        <CategoryModal
          category={modal.category ?? null}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); refetch(); }}
        />
      )}
    </div>
  );
}
