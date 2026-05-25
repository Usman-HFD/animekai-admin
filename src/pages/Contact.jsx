import { useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './Contact.css';

const statusOpts = ['New', 'In Progress', 'Resolved', 'Closed'];

const statusColor = s => {
  if (s === 'New')         return 'color-red';
  if (s === 'In Progress') return 'color-yellow';
  if (s === 'Resolved')    return 'color-green';
  return 'color-gray';
};

export default function Contact() {
  const { contacts, setContacts } = useApp();
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');

  const newCount = contacts.filter(c => c.status === 'New').length;

  const filtered = contacts.filter(c => {
    const matchStatus = !statusFilter || c.status === statusFilter;
    const matchSearch = !search
      || c.email.toLowerCase().includes(search.toLowerCase())
      || c.subject.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const setStatus = (id, status) =>
    setContacts(prev => prev.map(c => c.id === id ? { ...c, status } : c));

  const deleteContact = id => {
    if (window.confirm('Delete this submission?'))
      setContacts(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h2 className="page-title">Contact Submissions</h2>
        {newCount > 0 && <span className="new-badge">{newCount} new</span>}
      </div>

      <div className="contact-toolbar">
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="req-select"
        >
          <option value="">All Status</option>
          {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <div className="contact-search-wrap">
          <input
            type="text"
            placeholder="Search email or subject..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="req-search"
          />
        </div>
        <button className="search-btn">Search</button>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Subject</th>
              <th>Message</th>
              <th>Status</th>
              <th>Date</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td>
                  <div className="contact-email">{c.email}</div>
                  <div className="contact-ip">{c.ip}</div>
                </td>
                <td className="contact-subject">{c.subject}</td>
                <td>
                  <div className="message-preview">
                    {c.message}
                  </div>
                </td>
                <td>
                  <select
                    value={c.status}
                    onChange={e => setStatus(c.id, e.target.value)}
                    className={`status-select-contact ${statusColor(c.status)}`}
                  >
                    {statusOpts.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="text-muted text-sm">{c.date}</td>
                <td>
                  <button className="action-btn danger" onClick={() => deleteContact(c.id)}>
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="empty-row">No contact submissions found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
