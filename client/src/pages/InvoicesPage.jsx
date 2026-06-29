// src/pages/InvoicesPage.jsx
import { useState, useMemo } from 'react';
import { useFetch } from '../hooks/useFetch.js';
import { useAsync } from '../hooks/useAsync.js';
import { invoiceService } from '../services/invoiceService.js';
import { clientService } from '../services/clientService.js';
import { contractService } from '../services/contractService.js';
import { Spinner, Alert, Modal, FormGroup, Badge, EmptyState } from '../components/ui/index.jsx';
import { Plus, Pencil, Receipt } from 'lucide-react';

const INVOICE_TYPES = ['Payment', 'Refund'];
const INVOICE_REASONS = ['Rental', 'Deposit', 'LateFee', 'DepositReturn', 'AdHoc'];

function CreateInvoiceModal({ clients, contracts, onClose, onCreated }) {
  const [form, setForm] = useState({ amount: '', clientId: clients[0]?.id ?? '', contractId: contracts[0]?.id ?? '', type: 'Payment', reason: 'Rental' });
  const { execute, loading, error } = useAsync(
    () => invoiceService.create(+form.amount, +form.clientId, +form.contractId, form.type, form.reason)
  );
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const handleSubmit = async () => { const res = await execute(); if (res?.success) onCreated(); };

  return (
    <Modal title="Create Invoice" onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <Spinner size={14} /> : 'Create'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <FormGroup label="Amount ($)">
          <input className="form-input" type="number" step="0.01" value={form.amount} onChange={set('amount')} placeholder="0.00" />
        </FormGroup>
        <div className="form-grid">
          <FormGroup label="Client">
            <select className="form-select" value={form.clientId} onChange={set('clientId')}>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Contract">
            <select className="form-select" value={form.contractId} onChange={set('contractId')}>
              {contracts.map((c) => <option key={c.id} value={c.id}>Contract #{c.id}</option>)}
            </select>
          </FormGroup>
        </div>
        <div className="form-grid">
          <FormGroup label="Type">
            <select className="form-select" value={form.type} onChange={set('type')}>
              {INVOICE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Reason">
            <select className="form-select" value={form.reason} onChange={set('reason')}>
              {INVOICE_REASONS.map((r) => <option key={r}>{r}</option>)}
            </select>
          </FormGroup>
        </div>
      </div>
    </Modal>
  );
}

function EditReasonModal({ invoice, onClose, onSaved }) {
  const [reason, setReason] = useState(invoice.reason);
  const { execute, loading, error } = useAsync(() => invoiceService.updateReason(invoice.id, reason));
  const handleSubmit = async () => { const res = await execute(); if (res?.success) onSaved(); };

  return (
    <Modal title={`Edit Reason — Invoice #${invoice.id}`} onClose={onClose} actions={
      <>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? <Spinner size={14} /> : 'Save'}
        </button>
      </>
    }>
      {error && <Alert type="error">{error}</Alert>}
      <FormGroup label="Reason">
        <select className="form-select" value={reason} onChange={(e) => setReason(e.target.value)}>
          {INVOICE_REASONS.map((r) => <option key={r}>{r}</option>)}
        </select>
      </FormGroup>
      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10 }}>
        Note: Refund invoices only allow DepositReturn. Payment invoices cannot use DepositReturn.
      </p>
    </Modal>
  );
}

const reasonVariant = { Rental: 'blue', Deposit: 'yellow', LateFee: 'red', DepositReturn: 'green', AdHoc: 'gray' };

export default function InvoicesPage() {
  const { data: invoices, loading, error, refetch } = useFetch(invoiceService.getAll);
  const { data: clients } = useFetch(clientService.getAll);
  const { data: contracts } = useFetch(contractService.getAll);
  const [filter, setFilter] = useState('all');
  const [showCreate, setShowCreate] = useState(false);
  const [editTarget, setEditTarget] = useState(null);

  const clientMap = useMemo(() => { const m = {}; (clients ?? []).forEach((c) => (m[c.id] = c.name)); return m; }, [clients]);

  const filtered = useMemo(() => (invoices ?? []).filter((i) =>
    filter === 'all' || i.type === filter
  ), [invoices, filter]);

  const totalPayments = (invoices ?? []).filter((i) => i.type === 'Payment').reduce((s, i) => s + i.amount, 0);
  const totalRefunds  = (invoices ?? []).filter((i) => i.type === 'Refund').reduce((s, i) => s + i.amount, 0);

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}><Spinner size={32} /></div>;
  if (error) return <Alert type="error">{error}</Alert>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Invoices</h1>
          <div className="page-subtitle">
            Payments: <strong style={{ color: 'var(--success)' }}>${totalPayments.toFixed(2)}</strong>
            {' '}· Refunds: <strong style={{ color: 'var(--danger)' }}>${totalRefunds.toFixed(2)}</strong>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => setShowCreate(true)} disabled={!clients || !contracts}>
          <Plus size={15} /> New Invoice
        </button>
      </div>

      <div className="tabs">
        {['all', 'Payment', 'Refund'].map((f) => (
          <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>Client</th><th>Contract</th><th>Amount</th><th>Type</th><th>Reason</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan={7}><EmptyState icon={<Receipt size={40} />} message="No invoices found." /></td></tr>}
              {filtered.map((inv) => (
                <tr key={inv.id}>
                  <td style={{ color: 'var(--text-faint)' }}>#{inv.id}</td>
                  <td>{clientMap[inv.clientId] ?? `#${inv.clientId}`}</td>
                  <td style={{ color: 'var(--text-muted)' }}>#{inv.contractId}</td>
                  <td style={{ fontWeight: 600, color: inv.type === 'Payment' ? 'var(--success)' : 'var(--danger)' }}>
                    {inv.type === 'Refund' ? '−' : '+'}${inv.amount.toFixed(2)}
                  </td>
                  <td><Badge variant={inv.type === 'Payment' ? 'blue' : 'red'}>{inv.type}</Badge></td>
                  <td><Badge variant={reasonVariant[inv.reason] ?? 'gray'}>{inv.reason}</Badge></td>
                  <td>
                    <button className="btn btn-ghost btn-sm" onClick={() => setEditTarget(inv)} title="Edit reason">
                      <Pencil size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && clients && contracts && (
        <CreateInvoiceModal clients={clients} contracts={contracts} onClose={() => setShowCreate(false)} onCreated={() => { setShowCreate(false); refetch(); }} />
      )}
      {editTarget && (
        <EditReasonModal invoice={editTarget} onClose={() => setEditTarget(null)} onSaved={() => { setEditTarget(null); refetch(); }} />
      )}
    </div>
  );
}
