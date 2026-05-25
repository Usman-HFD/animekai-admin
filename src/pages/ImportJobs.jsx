import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import './ImportJobs.css';

const TABS = ['All', 'Processing', 'Pending', 'Completed', 'Failed'];

const statusColor = s => {
  if (s === 'Completed')  return 'green';
  if (s === 'Processing') return 'blue';
  if (s === 'Pending')    return 'yellow';
  if (s === 'Failed')     return 'red';
  return 'gray';
};

export default function ImportJobs() {
  const { importJobs, setImportJobs } = useApp();
  const [tab, setTab]         = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]       = useState({ malId: '', subCount: '', dubCount: '' });

  const tabCounts = {
    Processing: importJobs.filter(j => j.status === 'Processing').length,
    Pending:    importJobs.filter(j => j.status === 'Pending').length,
    Completed:  importJobs.filter(j => j.status === 'Completed').length,
    Failed:     importJobs.filter(j => j.status === 'Failed').length,
  };

  const filtered = tab === 'All' ? importJobs : importJobs.filter(j => j.status === tab);

  const nextId = () => importJobs.length ? Math.max(...importJobs.map(j => j.id)) + 1 : 1;

  const handleCreate = () => {
    if (!form.malId) return;
    const sub = Number(form.subCount) || 0;
    const dub = Number(form.dubCount) || 0;
    setImportJobs(prev => [...prev, {
      id: nextId(),
      startedBy: 'Admin',
      malId: `#${form.malId}`,
      sub, dub,
      progress: 0,
      status: 'Pending',
      started: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }),
    }]);
    setForm({ malId: '', subCount: '', dubCount: '' });
    setShowForm(false);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this import job?'))
      setImportJobs(prev => prev.filter(j => j.id !== id));
  };

  return (
    <div className="import-page">
      {/* Tabs + button */}
      <div className="import-toolbar">
        <div className="import-tabs">
          {TABS.map(t => (
            <button
              key={t}
              className={`import-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
              {tabCounts[t] !== undefined && (
                <span className="tab-count">({tabCounts[t]})</span>
              )}
            </button>
          ))}
          <select className="provider-select">
            <option>All Providers</option>
            <option>MyAnimeList</option>
            <option>AniList</option>
          </select>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={14} /> New Import Job
        </button>
      </div>

      {/* Table */}
      <div className="table-card">
        <div className="import-card-header">
          <div className="import-card-title">
            <span className="import-icon">≡</span> Import Jobs
          </div>
          <span className="total-badge">{filtered.length} total</span>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Started by</th>
              <th>MAL ID</th>
              <th>Sub / Dub</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Started</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(j => (
              <tr key={j.id}>
                <td className="started-by">{j.startedBy}</td>
                <td className="mal-id">{j.malId}</td>
                <td>
                  <span className="sub-link">Sub {j.sub}</span>
                  {' / '}
                  <span className="dub-link">Dub {j.dub}</span>
                </td>
                <td>
                  <div className="progress-wrap">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${j.progress}%` }} />
                    </div>
                    <span className="progress-pct">{j.progress}%</span>
                    <span className="progress-count text-muted">
                      {j.progress === 100 ? `${j.sub + j.dub}/${j.sub + j.dub}` : '0/0'}
                    </span>
                  </div>
                </td>
                <td><Badge text={j.status} color={statusColor(j.status)} /></td>
                <td className="text-muted text-sm">{j.started}</td>
                <td>
                  <button className="action-btn danger" onClick={() => handleDelete(j.id)}>
                    <Trash2 size={13} />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={7} className="empty-row">No import jobs found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* New import modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">New Import Job</h3>
              <button className="icon-btn" onClick={() => setShowForm(false)}><X size={14} /></button>
            </div>
            <div className="modal-body">
              <div className="field-group">
                <label className="field-label">MyAnimeList ID</label>
                <input value={form.malId} onChange={e => setForm(f => ({ ...f, malId: e.target.value }))} placeholder="e.g. 21" className="modal-input" type="number" />
              </div>
              <div className="modal-row">
                <div className="field-group">
                  <label className="field-label">Sub Episodes</label>
                  <input value={form.subCount} onChange={e => setForm(f => ({ ...f, subCount: e.target.value }))} placeholder="e.g. 1163" className="modal-input" type="number" />
                </div>
                <div className="field-group">
                  <label className="field-label">Dub Episodes</label>
                  <input value={form.dubCount} onChange={e => setForm(f => ({ ...f, dubCount: e.target.value }))} placeholder="e.g. 1133" className="modal-input" type="number" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-ghost-sm" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn-primary-sm" onClick={handleCreate}>Start Import</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
