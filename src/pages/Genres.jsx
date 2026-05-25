import { useState } from 'react';
import { Trash2, Plus, Tag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import './SplitPanel.css';

function slugify(str) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function Genres() {
  const { genres, setGenres, nextId } = useApp();
  const [name, setName] = useState('');

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    if (genres.find(g => g.name.toLowerCase() === trimmed.toLowerCase())) {
      alert('Genre already exists');
      return;
    }
    setGenres(prev => [
      ...prev,
      { id: nextId(prev), name: trimmed, slug: slugify(trimmed), anime: 0 },
    ]);
    setName('');
  };

  const handleDelete = id => {
    if (window.confirm('Delete this genre?'))
      setGenres(prev => prev.filter(g => g.id !== id));
  };

  return (
    <div className="split-page">
      {/* Left: add form */}
      <div className="split-left">
        <div className="split-card">
          <div className="split-card-title">
            <Tag size={15} style={{ color: 'var(--green-light)' }} />
            Add Genre
          </div>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            placeholder="e.g. Action"
            className="split-input"
          />
          <button className="split-add-btn" onClick={handleAdd}>
            <Plus size={14} /> Add Genre
          </button>
        </div>
      </div>

      {/* Right: list */}
      <div className="split-right">
        <div className="list-card">
          <div className="list-card-header">
            <h3 className="list-title">All Genres</h3>
            <span className="list-count">{genres.length} total</span>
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
              {genres.map(g => (
                <tr key={g.id}>
                  <td className="name-cell">{g.name}</td>
                  <td className="slug-cell">{g.slug}</td>
                  <td>
                    <span className="count-chip">{g.anime}</span>
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => handleDelete(g.id)}>
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
              {genres.length === 0 && (
                <tr><td colSpan={4} className="empty-row">No genres yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
