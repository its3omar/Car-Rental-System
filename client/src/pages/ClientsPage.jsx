// src/pages/ClientsPage.jsx
import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useAsync } from '../hooks/useAsync.js';
import { clientService } from '../services/clientService.js';
import { accountService } from '../services/accountService.js';
import { Spinner, Alert, Modal, ConfirmDialog, FormGroup, Badge, EmptyState } from '../components/ui/index.jsx';
import { Plus, Search, Trash2, Pencil, Users } from 'lucide-react';

function isExpired(dateStr) {
  return new Date(dateStr) < new Date();
}

function CreateClientModal({ accounts, onClose, onCreated }) {
  const [form, setForm] = useState({ name: '', accountId: accounts[0]?.id ?? '', address: '', driverLicenseNumber: '', licenseExpiry: '' });
  const { execute, loading, error } = useAsync(
    () => clientService.create(form.name, +form.accountId, form.address, form.driverLicenseNumber, form.licenseExpiry)
  );
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const handleSubmit = async () => { const res = await execute(); if (res?.success) onCreated(); };

  return (
    <Modal title="New Client" onClose={onClose} actions={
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
          <input className="form-input" value={form.name} onChange={set('name')} placeholder="Jane Doe" />
        </FormGroup>
        <FormGroup label="Account">
          <select className="form-select" value={form.accountId} onChange={set('accountId')}>
            {accounts.map((a) => <option key={a.id} value={a.id}>{a.email}</option>)}
          </select>
        </FormGroup>
        <FormGroup label="Address">
          <input className="form-input" value={form.address} onChange={set('address')} placeholder="123 Main St, City" />
        </FormGroup>
        <div className="form-grid">
          <FormGroup label="License Number">
            <input className="form-input" value={form.driverLicenseNumber} onChange={set('driverLicenseNumber')} placeholder="DL-000000" />
          </FormGroup>
          <FormGroup label="License Expiry">
            <input className="form-input" type="date" value={form.licenseExpiry} onChange={set('licenseExpiry')} />
          </FormGroup>
        </div>
      </div>
    </Modal>
  );
}

function EditClientModal({ client, onClose, onSaved }) {
  const [tab, setTab] = useState('name');
  const [name, setName] = useState(client.name);
  const [address, setAddress] = useState(client.address);
  const [licNum, setLicNum] = useState(client.driverLicenseNumber);
  const [licExp, setLicExp] = useState(client.licenseExpiry);

  const nameAsync = useAsync(() => clientService.updateName(client.id, name));
  const addrAsync = useAsync(() => clientService.updateAddress(client.id, address));
  const licNumAsync = useAsync(() => clientService.updateLicenseNumber(client.id, licNum));
  const licExpAsync = useAsync(() => clientService.updateLicenseExpiry(client.id, licExp));

  const handlers = { name: [nameAsync, () => nameAsync.execute()], address: [addrAsync, () => addrAsync.execute()], licNum: [licNumAsync, () => licNumAsync.execute()], licExp: [licExpAsync, () => licExpAsync.execute()] };

  const handleSave = async () => {
    const [asyncObj, fn] = handlers[tab];
    const res = await fn();
    if (res?.success) onSaved();
  };

  const currentAsync = handlers[tab][0];

  return (
    <Modal title={`Edit ${client.name}`} onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSave} disabled={currentAsync.loading}>
          {currentAsync.loading ? <Spinner size={14} /> : 'Save'}
        </button>
      </>
    }>
      {currentAsync.error && <Alert type="error">{currentAsync.error}</Alert>}
      <div className="tabs" style={{ marginBottom: 16 }}>
        {[['name','Name'],['address','Address'],['licNum','License #'],['licExp','Expiry']].map(([k,l]) => (
          <button key={k} className={`tab ${tab===k?'active':''}`} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>
      {tab === 'name'    && <FormGroup label="Full Name"><input className="form-input" value={name} onChange={(e) => setName(e.target.value)} /></FormGroup>}
      {tab === 'address' && <FormGroup label="Address"><input className="form-input" value={address} onChange={(e) => setAddress(e.target.value)} /></FormGroup>}
      {tab === 'licNum'  && <FormGroup label="License Number"><input className="form-input" value={licNum} onChange={(e) => setLicNum(e.target.value)} /></FormGroup>}
      {tab === 'licExp'  && <FormGroup label="License Expiry"><input className="form-input" type="date" value={licExp} onChange={(e) => setLicExp(e.target.value)} /></FormGroup>}
    </Modal>
  );
}

export default function ClientsPage() {
  const { data: clients, loading, error, refetch } = useFetch(clientService.getAll);
  const { data: accounts } = useFetch(accountService.getAll);
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const deleteAsync = useAsync(() => clientService.delete(deleteTarget?.id));

  const filtered = useMemo(() => (clients ?? []).filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.driverLicenseNumber.toLowerCase().includes(search.toLowerCase())
  ), [clients, search]);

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
          <h1>Clients</h1>
          <div className="page-subtitle">{clients?.length ?? 0} registered clients</div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)}>
          <Plus size={15} /> New Client
        </button>
      </div>

      <div className="action-row">
        <div className="search-bar">
          <Search size={14} />
          <input className="form-input" placeholder="Search by name or license…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Name</th><th>Address</th><th>License #</th><th>Expiry</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={6}><EmptyState icon={<Users size={40} />} message="No clients found." /></td></tr>}
              {filtered.map((c) => {
                const expired = isExpired(c.licenseExpiry);
                return (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 500 }}>{c.name}</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 13 }}>{c.address}</td>
                    <td><code style={{ background: 'var(--surface2)', padding: '2px 8px', borderRadius: 4, fontSize: 12 }}>{c.driverLicenseNumber}</code></td>
                    <td style={{ color: expired ? 'var(--danger)' : 'var(--text-muted)', fontSize: 13 }}>{c.licenseExpiry}</td>
                    <td><Badge variant={expired ? 'red' : 'green'}>{expired ? 'Expired' : 'Valid'}</Badge></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm" onClick={() => setEditTarget(c)}><Pencil size={13} /></button>
                        <button className="btn btn-danger btn-sm" onClick={() => setDeleteTarget(c)}><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && accounts && (
        <CreateClientModal accounts={accounts} onClose={() => setShowCreate(false)} onCreated={() => { setShowCreate(false); refetch(); }} />
      )}
      {editTarget && (
        <EditClientModal client={editTarget} onClose={() => setEditTarget(null)} onSaved={() => { setEditTarget(null); refetch(); }} />
      )}
      {deleteTarget && (
        <ConfirmDialog
          message={`Delete client "${deleteTarget.name}"?`}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteAsync.loading}
        />
      )}
    </div>
  );
}
