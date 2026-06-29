// src/components/layout/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Car, Users, FileText, Receipt, Tag, UserCog, ChevronRight
} from 'lucide-react';

const NAV = [
  { to: '/',             icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/cars',         icon: Car,             label: 'Fleet' },
  { to: '/categories',   icon: Tag,             label: 'Categories' },
  { to: '/clients',      icon: Users,           label: 'Clients' },
  { to: '/employees',    icon: UserCog,         label: 'Employees' },
  { to: '/contracts',    icon: FileText,        label: 'Contracts' },
  { to: '/invoices',     icon: Receipt,         label: 'Invoices' },
];

export default function Sidebar() {
  return (
    <aside style={{
      width: 220, flexShrink: 0,
      background: 'var(--surface)', borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column', padding: '24px 12px',
    }}>
      <div style={{ padding: '0 8px 28px', borderBottom: '1px solid var(--border)', marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--accent)' }}>
          DriveFleet
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-faint)', marginTop: 2 }}>Management Console</div>
      </div>

      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 12px', borderRadius: 'var(--radius)',
              fontSize: 13, fontWeight: 500,
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              background: isActive ? 'var(--accent-dim)' : 'transparent',
              transition: 'all var(--transition)',
              textDecoration: 'none',
            })}
          >
            {({ isActive }) => (
              <>
                <Icon size={16} />
                <span style={{ flex: 1 }}>{label}</span>
                {isActive && <ChevronRight size={13} />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div style={{ padding: '12px 8px 0', borderTop: '1px solid var(--border)', marginTop: 16 }}>
        <div style={{ fontSize: 11, color: 'var(--text-faint)' }}>v1.0.0 · Mock Mode</div>
      </div>
    </aside>
  );
}
