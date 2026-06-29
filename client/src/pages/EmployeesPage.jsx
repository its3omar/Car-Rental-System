// src/pages/EmployeesPage.jsx
import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useAsync } from '../hooks/useAsync.js';
import { employeeService } from '../services/employeeService.js';
import { accountService } from '../services/accountService.js';
import { Spinner, Alert, Modal, ConfirmDialog, FormGroup, Badge, EmptyState } from '../components/ui/index.jsx';
import { Plus, Search, Trash2, Pencil, Power, UserCog } from 'lucide-react';

function CreateEmployeeModal({ accounts, onClose, onCreated }) {
  const [form, setForm] = useState({ name: '', accountId: accounts[0]?.id ?? '' });
  const { execute, loading, error } = useAsync(() => employeeService.create(form.name, +form.accountId));
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const handleSubmit = async () => { const res = await execute(); if (res?.success) onCreated(); };

  return (
    <Modal title="New Employee" onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <Spinner size={14} /> : 'Create'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <FormGroup label="Full Name">
          <input className="form-input" value={form.name} onChange={set('name')} placeholder="John Smith" />
        </FormGroup>
        <FormGroup label="Account">
          <select className="form-select" value={form.accountId} onChange={set('accountId')}>
            {accounts.map((a) => <option key={a.id} value={a.id}>{a.email}</option>)}
          </select>
        </FormGroup>
      </div>
    </Modal>
  );
}

function EditNameModal({ employee, onClose, onSaved }) {
  const [name, setName] = useState(employee.name);
  const { execute, loading, error } = useAsync(() => employeeService.updateName(employee.id, name));
  const handleSubmit = async () => { const res = await execute(); if (res?.success) onSaved(); };

  return (
    <Modal title="Edit Name" onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <Spinner size={14} /> : 'Save'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <FormGroup label="Full Name">
        <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
      </FormGroup>
    </Modal>
  );
}

export default function EmployeesPage() {
  const { data: employees, loading, error, refetch } = useFetch(employeeService.getAll);
  const { data: accounts } = useFetch(accountService.getAll);
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const deleteAsync = useAsync(() => employeeService.delete(deleteTarget?.id));
  const toggleAsync = useAsync((id) => employeeService.toggleActive(id));

  const filtered = useMemo(() => (employees ?? []).filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  ), [employees, search]);

  const handleDelete = async () => {
    const res = await deleteAsync.execute();
    if (res?.success) { setDeleteTarget(null); refetch(); }
  };

  const handleToggle = async (id) => {
    await toggleAsync.execute(id);
    refetch();
  };

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><Spinner size={32} /></div>;
  if (error) return <Alert type="error">{error}</Alert>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Employees</h1>
          <div className="page-subtitle">{employees?.length ?? 0} staff members</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <Plus size={15} /> New Employee
        </button>
      </div>

      <div className="action-row">
        <div className="search-bar">
          <Search size={14} />
          <input className="form-input" placeholder="Search by name…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Account ID</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={4}><EmptyState icon={<UserCog size={40} />} message="No employees found." /></td></tr>}
              {filtered.map((emp) => (
                <tr key={emp.id}>
                  <td style={{ fontWeight: 500 }}>{emp.name}</td>
                  <td style={{ color: 'var(--text-muted)' }}>#{emp.accountId}</td>
                  <td><Badge variant={emp.isActive ? 'green' : 'gray'}>{emp.isActive ? 'Active' : 'Inactive'}</Badge></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-ghost btn-sm" onClick={() => setEditTarget(emp)} title="Edit name"><Pencil size={13} /></button>
                      <button className={`btn btn-sm ${emp.isActive ? 'btn-danger' : 'btn-success'}`} onClick={() => handleToggle(emp.id)} title={emp.isActive ? 'Deactivate' : 'Activate'}>
                        <Power size={13} />
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(emp)}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && accounts && (
        <CreateEmployeeModal accounts={accounts} onClose={() => setShowCreate(false)} onCreated={() => { setShowCreate(false); refetch(); }} />
      )}
      {editTarget && (
        <EditNameModal employee={editTarget} onClose={() => setEditTarget(null)} onSaved={() => { setEditTarget(null); refetch(); }} />
      )}
      {deleteTarget && (
        <ConfirmDialog
          message={`Delete employee "${deleteTarget.name}"?`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteAsync.loading}
        />
      )}
    </div>
  );
}
