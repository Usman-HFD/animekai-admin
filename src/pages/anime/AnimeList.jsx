import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, Plus, ExternalLink, Clock, Pencil, Trash2, Eye
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Badge from '../../components/ui/Badge';
import SelectDropdown from '../../components/ui/SelectDropdown';
import Pagination from '../../components/ui/Pagination';
import './AnimeList.css';

const PAGE_SIZE = 30;

const typeOptions = [
  { value: '', label: 'All Types' },
  { value: 'TV', label: 'TV' },
  { value: 'Movie', label: 'Movie' },
  { value: 'OVA', label: 'OVA' },
  { value: 'ONA', label: 'ONA' },
  { value: 'Special', label: 'Special' },
];

const statusOptions = [
  { value: '', label: 'All Status' },
  { value: 'Completed', label: 'Completed' },
  { value: 'Releasing', label: 'Releasing' },
  { value: 'Not Yet Aired', label: 'Not Yet Aired' },
  { value: 'Hiatus', label: 'Hiatus' },
];

export default function AnimeList() {
  const { anime, setAnime } = useApp();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);

  const filtered = anime.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase());
    const matchType = !typeFilter || a.type === typeFilter;
    const matchStatus = !statusFilter || a.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selected.length === paginated.length) setSelected([]);
    else setSelected(paginated.map(a => a.id));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this anime?')) {
      setAnime(prev => prev.filter(a => a.id !== id));
      setSelected(prev => prev.filter(x => x !== id));
    }
  };

  const scoreColor = (score) => {
    if (!score) return 'var(--text-muted)';
    if (score >= 7) return 'var(--green-light)';
    if (score >= 5) return 'var(--yellow-light)';
    return 'var(--red-light)';
  };

  return (
    <div className="anime-list-page">
      <div className="page-header">
        <h2 className="page-title">All Anime</h2>
        <button className="btn-primary" onClick={() => navigate('/anime/add')}>
          <Plus size={14} /> Add Anime
        </button>
      </div>

      {/* Filters */}
      <div className="filters-row">
        <div className="search-box">
          <Search size={14} className="search-ico" />
          <input
            type="text"
            placeholder="Search anime..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="filter-search"
          />
        </div>
        <SelectDropdown
          value={typeFilter}
          onChange={v => { setTypeFilter(v); setPage(1); }}
          options={typeOptions}
        />
        <SelectDropdown
          value={statusFilter}
          onChange={v => { setStatusFilter(v); setPage(1); }}
          options={statusOptions}
        />
      </div>

      {/* Table */}
      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th className="col-check">
                <input
                  type="checkbox"
                  checked={selected.length === paginated.length && paginated.length > 0}
                  onChange={toggleAll}
                  className="row-checkbox"
                />
              </th>
              <th className="col-num">#</th>
              <th>Anime</th>
              <th>Type</th>
              <th>Status</th>
              <th>Episodes</th>
              <th>Score</th>
              <th>Added</th>
              <th className="col-actions">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map((a, idx) => (
              <tr key={a.id} className={selected.includes(a.id) ? 'row-selected' : ''}>
                <td className="col-check">
                  <input
                    type="checkbox"
                    checked={selected.includes(a.id)}
                    onChange={() => toggleSelect(a.id)}
                    className="row-checkbox"
                  />
                </td>
                <td className="col-num text-muted">{(page - 1) * PAGE_SIZE + idx + 1}</td>
                <td>
                  <div className="anime-cell">
                    <div className="anime-thumb">
                      {a.poster
                        ? <img src={a.poster} alt={a.title} onError={e => e.target.style.display = 'none'} />
                        : null}
                    </div>
                    <div>
                      <div className="anime-name">{a.title}</div>
                      <div className="anime-slug">{a.slug}</div>
                    </div>
                  </div>
                </td>
                <td className="text-muted">{a.type}</td>
                <td><Badge text={a.status} /></td>
                <td className="text-center">{a.episodes ?? '—'}</td>
                <td>
                  {a.score
                    ? <span style={{ color: scoreColor(a.score), fontWeight: 600 }}>{a.score.toFixed(2)}</span>
                    : <span className="text-muted">—</span>
                  }
                </td>
                <td className="text-muted text-sm">{a.added}</td>
                <td>
                  <div className="action-btns">
                    <button className="action-btn" title="View" onClick={() => navigate(`/anime/${a.id}`)}>
                      <ExternalLink size={14} />
                    </button>
                    <button className="action-btn" title="Add Episode" onClick={() => navigate('/episodes')}>
                      <Plus size={14} />
                    </button>
                    <button className="action-btn" title="Schedule">
                      <Clock size={14} />
                    </button>
                    <button className="action-btn" title="Edit" onClick={() => navigate(`/anime/edit/${a.id}`)}>
                      <Pencil size={14} />
                    </button>
                    <button className="action-btn danger" title="Delete" onClick={() => handleDelete(a.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr>
                <td colSpan={9} className="empty-row">No anime found.</td>
              </tr>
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
