import { useState } from 'react';
import { Trash2, Plus, Users2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './SplitPanel.css';

function slugify(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function Studios() {
  const { studios, setStudios, nextId } = useApp();
  const [name, setName] = useState('');

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (studios.find(s => s.name.toLowerCase() === trimmed.toLowerCase())) {
      alert('Studio already exists');
      return;
    }
    setStudios(prev => [
      ...prev,
      { id: nextId(prev), name: trimmed, slug: slugify(trimmed), anime: 0 },
    ]);
    setName('');
  };

  const handleDelete = id => {
    if (window.confirm('Delete this studio?'))
      setStudios(prev => prev.filter(s => s.id !== id));
  };

  return (
    <div className="split-page">
      <div className="split-left">
        <div className="split-card">
          <div className="split-card-title">
            <Users2 size={15} style={{ color: 'var(--green-light)' }} />
            Add Studio
          </div>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="e.g. MAPPA"
            className="split-input"
          />
          <button className="split-add-btn" onClick={handleAdd}>
            <Plus size={14} /> Add Studio
          </button>
        </div>
      </div>

      <div className="split-right">
        <div className="list-card">
          <div className="list-card-header">
            <h3 className="list-title">All Studios</h3>
            <span className="list-count">{studios.length} total</span>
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
              {studios.map(s => (
                <tr key={s.id}>
                  <td className="name-cell">{s.name}</td>
                  <td className="slug-cell">{s.slug}</td>
                  <td><span className="count-chip">{s.anime}</span></td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(s.id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {studios.length === 0 && (
                <tr><td colSpan={4} className="empty-row">No studios yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
