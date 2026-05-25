import { useState } from 'react';
import { Search, Trash2, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Requests.css';

const statusOpts = ['New', 'Pending', 'Completed', 'Rejected'];

const statusColor = s => {
  if (s === 'New')       return 'red';
  if (s === 'Pending')   return 'yellow';
  if (s === 'Completed') return 'green';
  if (s === 'Rejected')  return 'gray';
  return 'gray';
};

export default function Requests() {
  const { requests, setRequests } = useApp();
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');

  const newCount = requests.filter(r => r.status === 'New').length;

  const filtered = requests.filter(r => {
    const matchStatus = !statusFilter || r.status === statusFilter;
    const matchSearch = !search
      || r.title.toLowerCase().includes(search.toLowerCase())
      || r.details.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const setStatus = (id, status) =>
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));

  const deleteRequest = id => {
    if (window.confirm('Delete this request?'))
      setRequests(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="requests-page">
      <div className="req-header">
        <h2 className="page-title">Anime Requests</h2>
        {newCount > 0 && <span className="new-badge">{newCount} new</span>}
      </div>

      <div className="req-toolbar">
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="req-select"
        >
          <option value="">All Status</option>
          {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="req-search"
        />
        <button className="search-btn">Search</button>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Anime Title</th>
              <th>Reference</th>
              <th>Details</th>
              <th>Status</th>
              <th>Submitted</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}>
                <td>
                  <div className="req-title">{r.title}</div>
                  <div className="req-ip">{r.ip}</div>
                </td>
                <td>
                  <a
                    href={`https://myanimelist.net/anime/${r.reference}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ref-link"
                  >
                    <ExternalLink size={12} /> {r.reference}
                  </a>
                </td>
                <td className="text-muted">{r.details}</td>
                <td>
                  <select
                    value={r.status}
                    onChange={e => setStatus(r.id, e.target.value)}
                    className={`status-select status-${statusColor(r.status)}`}
                  >
                    {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="text-muted text-sm">{r.submitted}</td>
                <td>
                  <button className="action-btn danger" onClick={() => deleteRequest(r.id)}>
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="empty-row">No requests found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
