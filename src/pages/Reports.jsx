import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import SelectDropdown from '../components/ui/SelectDropdown';
import './Reports.css';

const statusOpts = [
  { value: '', label: 'All Status' },
  { value: 'Open', label: 'Open' },
  { value: 'Fixed', label: 'Fixed' },
  { value: 'Closed', label: 'Closed' },
];

const typeOpts = [
  { value: '', label: 'All Types' },
  { value: 'Wrong Skip Time', label: 'Wrong Skip Time' },
  { value: 'Audio Not Synced', label: 'Audio Not Synced' },
  { value: 'Video Quality', label: 'Video Quality' },
  { value: 'Missing Episode', label: 'Missing Episode' },
  { value: 'Other', label: 'Other' },
];

export default function Reports() {
  const { reports, setReports } = useApp();
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter]     = useState('');

  const openCount = reports.filter(r => r.status === 'Open').length;

  const filtered = reports.filter(r => {
    const matchStatus = !statusFilter || r.status === statusFilter;
    const matchType   = !typeFilter   || r.issueType === typeFilter;
    return matchStatus && matchType;
  });

  const setStatus = (id, status) =>
    setReports(prev => prev.map(r => r.id === id ? { ...r, status } : r));

  const statusColor = s => {
    if (s === 'Open')   return 'red';
    if (s === 'Fixed')  return 'green';
    if (s === 'Closed') return 'gray';
    return 'gray';
  };

  return (
    <div className="reports-page">
      <div className="reports-header">
        <h2 className="page-title">Issue Reports</h2>
        {openCount > 0 && (
          <span className="open-count-badge">{openCount} open</span>
        )}
      </div>

      <div className="filters-row">
        <SelectDropdown value={statusFilter} onChange={setStatusFilter} options={statusOpts} />
        <SelectDropdown value={typeFilter}   onChange={setTypeFilter}   options={typeOpts} />
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-icon"></th>
              <th>Anime / Episode</th>
              <th>Issue Type</th>
              <th>Reports</th>
              <th>Status</th>
              <th>Last Reported</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}>
                <td className="col-icon">
                  <div className={`report-dot ${r.status === 'Open' ? 'dot-open' : 'dot-fixed'}`} />
                </td>
                <td>
                  <div className="report-anime">{r.anime}</div>
                  <div className="report-ep">{r.episode}</div>
                </td>
                <td className="issue-type">{r.issueType}</td>
                <td>
                  <span className={`report-count ${r.reports > 0 ? 'count-red' : ''}`}>
                    {r.reports}
                  </span>
                </td>
                <td><Badge text={r.status} color={statusColor(r.status)} /></td>
                <td className="text-muted text-sm">{r.lastReported}</td>
                <td>
                  {r.status === 'Open' ? (
                    <div className="action-btns">
                      <button
                        className="action-btn success"
                        title="Mark Fixed"
                        onClick={() => setStatus(r.id, 'Fixed')}
                      >
                        <Check size={14} />
                      </button>
                      <button
                        className="action-btn danger"
                        title="Close"
                        onClick={() => setStatus(r.id, 'Closed')}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <span className="text-muted text-sm">—</span>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="empty-row">No reports found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
