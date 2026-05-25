import { useState } from 'react';
import { MoreHorizontal, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import SelectDropdown from '../components/ui/SelectDropdown';
import './Users.css';

const roleOptions = [
  { value: '', label: 'All Roles' },
  { value: 'Admin', label: 'Admin' },
  { value: 'Moderator', label: 'Moderator' },
  { value: 'User', label: 'User' },
];

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'Active', label: 'Active' },
  { value: 'Banned', label: 'Banned' },
  { value: 'Inactive', label: 'Inactive' },
];

export default function Users() {
  const { users } = useApp();
  const [search, setSearch]       = useState('');
  const [roleFilter, setRoleFilter]     = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [openMenu, setOpenMenu]   = useState(null);

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase())
      || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole   = !roleFilter   || u.role   === roleFilter;
    const matchStatus = !statusFilter || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  return (
    <div className="users-page">
      <div className="page-top">
        <h2 className="page-title">All Users</h2>
        <span className="total-badge">{filtered.length} total</span>
      </div>

      {/* Filters */}
      <div className="filters-row">
        <div className="search-box">
          <Search size={14} className="search-ico" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="filter-search"
          />
        </div>
        <SelectDropdown value={roleFilter}   onChange={setRoleFilter}   options={roleOptions} />
        <SelectDropdown value={statusFilter} onChange={setStatusFilter} options={statusOptions} />
      </div>

      {/* Table */}
      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Status</th>
              <th>Joined</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="user-cell">
                    <div className="user-avatar">{u.name[0]}</div>
                    <div>
                      <div className="user-name">{u.name}</div>
                      <div className="user-email">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td><Badge text={u.role} color="green" /></td>
                <td><Badge text={u.status} color="green" /></td>
                <td className="text-muted text-sm">{u.joined}</td>
                <td>
                  <div style={{ position: 'relative', display: 'inline-block' }}>
                    <button
                      className="action-btn"
                      onClick={() => setOpenMenu(openMenu === u.id ? null : u.id)}
                    >
                      <MoreHorizontal size={15} />
                    </button>
                    {openMenu === u.id && (
                      <div className="user-dropdown">
                        <button className="user-dd-item">View Profile</button>
                        <button className="user-dd-item">Edit Role</button>
                        <div className="dd-divider" />
                        <button className="user-dd-item danger">Ban User</button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={5} className="empty-row">No users found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
