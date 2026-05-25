import { useState } from 'react';
import { Trash2, Plus, Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './SplitPanel.css';

function slugify(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function Producers() {
  const { producers, setProducers, nextId } = useApp();
  const [name, setName] = useState('');

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (producers.find(p => p.name.toLowerCase() === trimmed.toLowerCase())) {
      alert('Producer already exists');
      return;
    }
    setProducers(prev => [
      ...prev,
      { id: nextId(prev), name: trimmed, slug: slugify(trimmed), anime: 0 },
    ]);
    setName('');
  };

  const handleDelete = id => {
    if (window.confirm('Delete this producer?'))
      setProducers(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="split-page">
      <div className="split-left">
        <div className="split-card">
          <div className="split-card-title">
            <Building2 size={15} style={{ color: 'var(--green-light)' }} />
            Add Producer
          </div>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="e.g. Aniplex"
            className="split-input"
          />
          <button className="split-add-btn" onClick={handleAdd}>
            <Plus size={14} /> Add Producer
          </button>
        </div>
      </div>

      <div className="split-right">
        <div className="list-card">
          <div className="list-card-header">
            <h3 className="list-title">All Producers</h3>
            <span className="list-count">{producers.length} total</span>
          </div>
          <table className="list-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Anime</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {producers.map(p => (
                <tr key={p.id}>
                  <td className="name-cell">{p.name}</td>
                  <td className="slug-cell">{p.slug}</td>
                  <td><span className="count-chip">{p.anime}</span></td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(p.id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {producers.length === 0 && (
                <tr><td colSpan={4} className="empty-row">No producers yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
