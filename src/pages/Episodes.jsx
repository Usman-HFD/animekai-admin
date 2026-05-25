import { useState } from 'react';
import { Search, Plus, Eye, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import Pagination from '../components/ui/Pagination';
import SelectDropdown from '../components/ui/SelectDropdown';
import './Episodes.css';

const PAGE_SIZE = 30;

export default function Episodes() {
  const { episodes, setEpisodes, anime } = useApp();

  const [search, setSearch]         = useState('');
  const [animeFilter, setAnimeFilter] = useState('');
  const [selected, setSelected]     = useState([]);
  const [page, setPage]             = useState(1);
  const [showAdd, setShowAdd]       = useState(false);
  const [editRow, setEditRow]       = useState(null);

  const [form, setForm] = useState({ anime: '', ep: '', title: '', sub: true, dub: false });

  const animeOptions = [
    { value: '', label: 'All Anime' },
    ...anime.map(a => ({ value: a.title, label: a.title })),
  ];

  const filtered = episodes.filter(ep => {
    const matchSearch = ep.title.toLowerCase().includes(search.toLowerCase())
      || ep.anime.toLowerCase().includes(search.toLowerCase());
    const matchAnime = !animeFilter || ep.anime === animeFilter;
    return matchSearch && matchAnime;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = id =>
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const toggleAll = () =>
    selected.length === paginated.length
      ? setSelected([])
      : setSelected(paginated.map(e => e.id));

  const nextId = () =>
    episodes.length ? Math.max(...episodes.map(e => e.id)) + 1 : 1;

  const handleSave = () => {
    if (!form.anime || !form.ep || !form.title) return;
    if (editRow) {
      setEpisodes(prev => prev.map(e => e.id === editRow.id ? { ...e, ...form, ep: Number(form.ep) } : e));
      setEditRow(null);
    } else {
      setEpisodes(prev => [...prev, { id: nextId(), ...form, ep: Number(form.ep) }]);
    }
    setForm({ anime: '', ep: '', title: '', sub: true, dub: false });
    setShowAdd(false);
  };

  const handleEdit = (ep) => {
    setEditRow(ep);
    setForm({ anime: ep.anime, ep: ep.ep.toString(), title: ep.title, sub: ep.sub, dub: ep.dub });
    setShowAdd(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this episode?')) {
      setEpisodes(prev => prev.filter(e => e.id !== id));
      setSelected(prev => prev.filter(x => x !== id));
    }
  };

  return (
    <div className="episodes-page">
      {/* Filters row */}
      <div className="ep-toolbar">
        <div className="search-box">
          <Search size={14} className="search-ico" />
          <input
            type="text"
            placeholder="Search by title or anime..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="filter-search"
          />
        </div>
        <SelectDropdown
          value={animeFilter}
          onChange={v => { setAnimeFilter(v); setPage(1); }}
          options={animeOptions}
        />
        <button className="btn-primary-sm" onClick={() => { setShowAdd(true); setEditRow(null); setForm({ anime: '', ep: '', title: '', sub: true, dub: false }); }}>
          <Plus size={13} /> Add Episode
        </button>
      </div>

      {/* Add / Edit row */}
      {showAdd && (
        <div className="ep-add-bar">
          <select value={form.anime} onChange={e => setForm(f => ({ ...f, anime: e.target.value }))} className="ep-input">
            <option value="">Select anime...</option>
            {anime.map(a => <option key={a.id} value={a.title}>{a.title}</option>)}
          </select>
          <input type="number" placeholder="Ep #" value={form.ep} onChange={e => setForm(f => ({ ...f, ep: e.target.value }))} className="ep-input ep-num" />
          <input type="text" placeholder="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="ep-input ep-title" />
          <label className="ep-check"><input type="checkbox" checked={form.sub} onChange={e => setForm(f => ({ ...f, sub: e.target.checked }))} /> SUB</label>
          <label className="ep-check"><input type="checkbox" checked={form.dub} onChange={e => setForm(f => ({ ...f, dub: e.target.checked }))} /> DUB</label>
          <button className="btn-primary-sm" onClick={handleSave}>{editRow ? 'Update' : 'Add'}</button>
          <button className="btn-ghost-sm" onClick={() => { setShowAdd(false); setEditRow(null); }}>Cancel</button>
        </div>
      )}

      {/* Table */}
      <div className="table-card">
        <div className="table-head-row">
          <h3 className="table-heading">All Episodes</h3>
          <span className="total-badge">{filtered.length} total</span>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th className="col-check">
                <input type="checkbox"
                  checked={selected.length === paginated.length && paginated.length > 0}
                  onChange={toggleAll} className="row-checkbox" />
              </th>
              <th className="col-num">#</th>
              <th>Anime</th>
              <th className="col-ep">Ep</th>
              <th>Title</th>
              <th>Available</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((ep, idx) => (
              <tr key={ep.id} className={selected.includes(ep.id) ? 'row-selected' : ''}>
                <td className="col-check">
                  <input type="checkbox" checked={selected.includes(ep.id)}
                    onChange={() => toggleSelect(ep.id)} className="row-checkbox" />
                </td>
                <td className="col-num text-muted">{(page - 1) * PAGE_SIZE + idx + 1}</td>
                <td className="anime-cell-ep">{ep.anime}</td>
                <td className="col-ep text-muted">{ep.ep}</td>
                <td>{ep.title}</td>
                <td>
                  <div className="avail-badges">
                    {ep.sub && <Badge text="SUB" color="green" />}
                    {ep.dub && <Badge text="DUB" color="blue" />}
                  </div>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="action-btn" title="Preview"><Eye size={13} /></button>
                    <button className="action-btn" title="Edit" onClick={() => handleEdit(ep)}><Pencil size={13} /></button>
                    <button className="action-btn danger" title="Delete" onClick={() => handleDelete(ep.id)}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr><td colSpan={7} className="empty-row">No episodes found.</td></tr>
            )}
          </tbody>
        </table>

        <div className="table-footer">
          <span className="text-muted text-sm">
            Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
      </div>
    </div>
  );
}
