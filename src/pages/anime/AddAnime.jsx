import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Search, Upload, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import SelectDropdown from '../../components/ui/SelectDropdown';
import Toggle from '../../components/ui/Toggle';
import './AddAnime.css';

const typeOpts    = [{ value: 'TV', label: 'TV' }, { value: 'Movie', label: 'Movie' }, { value: 'OVA', label: 'OVA' }, { value: 'ONA', label: 'ONA' }, { value: 'Special', label: 'Special' }];
const statusOpts  = [{ value: 'Not Yet Aired', label: 'Not Yet Aired' }, { value: 'Releasing', label: 'Releasing' }, { value: 'Completed', label: 'Completed' }, { value: 'Hiatus', label: 'Hiatus' }];
const seasonOpts  = [{ value: 'unknown', label: 'unknown' }, { value: 'Spring', label: 'Spring' }, { value: 'Summer', label: 'Summer' }, { value: 'Fall', label: 'Fall' }, { value: 'Winter', label: 'Winter' }];
const countryOpts = [{ value: 'Japan', label: 'Japan' }, { value: 'China', label: 'China' }, { value: 'Korea', label: 'Korea' }];
const ratingOpts  = [{ value: '', label: '— None —' }, { value: 'G', label: 'G' }, { value: 'PG', label: 'PG' }, { value: 'PG-13', label: 'PG-13' }, { value: 'R', label: 'R' }, { value: 'R+', label: 'R+' }, { value: 'Rx', label: 'Rx' }];
const relationOpts = [{ value: 'Sequel', label: 'Sequel' }, { value: 'Prequel', label: 'Prequel' }, { value: 'Side Story', label: 'Side Story' }, { value: 'Spin-off', label: 'Spin-off' }, { value: 'Other', label: 'Other' }];

const emptyForm = {
  englishTitle: '', japaneseTitle: '', romajiTitle: '', slug: '',
  description: '',
  posterUrl: '', bannerUrl: '', trailerUrl: '',
  malId: '', anilistId: '',
  type: 'TV', status: 'Not Yet Aired', season: 'unknown', country: 'Japan',
  year: new Date().getFullYear().toString(), episodes: '0', duration: '24',
  airedFrom: '', airedTo: '', broadcast: '', rating: '',
  hasSubtitles: false, hasDub: false, isDonghua: false, isPublic: true,
  usePosterAsFeature: true,
  genres: [], producers: [], studios: [],
  seasons: [], relatedSeries: [],
};

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function AddAnime() {
  const { anime, setAnime, genres, producers, studios, nextId } = useApp();
  const navigate = useNavigate();
  const { id } = useParams();

  const existing = id ? anime.find(a => a.id === Number(id)) : null;

  const [form, setForm] = useState(() => {
    if (existing) return {
      ...emptyForm,
      englishTitle: existing.title,
      type: existing.type,
      status: existing.status,
      year: existing.added?.split(' ')[2] || emptyForm.year,
      episodes: existing.episodes?.toString() || '0',
      score: existing.score?.toString() || '',
    };
    return emptyForm;
  });

  const [malSearch, setMalSearch] = useState('');
  const [genreInput, setGenreInput] = useState('');
  const [producerInput, setProducerInput] = useState('');
  const [studioInput, setStudioInput] = useState('');
  const [seasonSearch, setSeasonSearch] = useState('');
  const [seasonLabel, setSeasonLabel] = useState('');
  const [relatedSearch, setRelatedSearch] = useState('');
  const [relatedRelation, setRelatedRelation] = useState('Sequel');

  const set = (key, val) => {
    setForm(prev => {
      const next = { ...prev, [key]: val };
      if (key === 'romajiTitle') next.slug = slugify(val);
      return next;
    });
  };

  const addToList = (key, item) => {
    if (!item || form[key].includes(item)) return;
    setForm(prev => ({ ...prev, [key]: [...prev[key], item] }));
  };
  const removeFromList = (key, item) => {
    setForm(prev => ({ ...prev, [key]: prev[key].filter(x => x !== item) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.englishTitle.trim()) { alert('English title is required'); return; }

    const entry = {
      id: existing ? existing.id : nextId(anime),
      slug: form.slug || slugify(form.englishTitle),
      title: form.englishTitle,
      type: form.type,
      status: form.status,
      episodes: form.episodes ? Number(form.episodes) : null,
      score: null,
      added: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      poster: form.posterUrl || null,
    };

    if (existing) {
      setAnime(prev => prev.map(a => a.id === entry.id ? entry : a));
    } else {
      setAnime(prev => [...prev, entry]);
    }
    navigate('/anime');
  };

  const SectionCard = ({ title, children }) => (
    <div className="form-section">
      <h3 className="section-title">{title}</h3>
      {children}
    </div>
  );

  const Field = ({ label, children }) => (
    <div className="field-group">
      <label className="field-label">{label}</label>
      {children}
    </div>
  );

  const TextInput = ({ value, onChange, placeholder, readOnly }) => (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      readOnly={readOnly}
      className={`form-input${readOnly ? ' readonly' : ''}`}
    />
  );

  return (
    <div className="add-anime-page">
      {/* Page header */}
      <div className="add-header">
        <button className="back-btn" onClick={() => navigate('/anime')}>
          <ArrowLeft size={16} />
        </button>
        <h2 className="page-title">
          {existing ? `Edit: ${existing.title}` : 'Add Anime'}
        </h2>
      </div>

      <form className="add-anime-layout" onSubmit={handleSubmit}>
        {/* Left column */}
        <div className="form-left">
          {/* MAL Import */}
          <SectionCard title="">
            <div className="mal-import-header">
              <Search size={14} />
              <span>Import from MyAnimeList</span>
            </div>
            <div className="mal-search-row">
              <input
                value={malSearch}
                onChange={e => setMalSearch(e.target.value)}
                placeholder="Search anime title on MAL..."
                className="form-input"
              />
              <button type="button" className="icon-search-btn">
                <Search size={14} />
              </button>
            </div>
          </SectionCard>

          {/* Titles */}
          <SectionCard title="Titles">
            <Field label="English Title">
              <TextInput value={form.englishTitle} onChange={v => set('englishTitle', v)} placeholder="e.g. Attack on Titan" />
            </Field>
            <Field label="Japanese Title">
              <TextInput value={form.japaneseTitle} onChange={v => set('japaneseTitle', v)} placeholder="e.g. 進撃の巨人" />
            </Field>
            <Field label="Romaji Title">
              <TextInput value={form.romajiTitle} onChange={v => set('romajiTitle', v)} placeholder="e.g. Shingeki no Kyojin" />
            </Field>
            <Field label="Slug">
              <TextInput value={form.slug} onChange={v => set('slug', v)} placeholder="auto-generated from romaji title" />
            </Field>
          </SectionCard>

          {/* Description */}
          <SectionCard title="Description">
            <textarea
              value={form.description}
              onChange={e => set('description', e.target.value)}
              placeholder="Synopsis..."
              className="form-textarea"
              rows={5}
            />
          </SectionCard>

          {/* Media URLs */}
          <SectionCard title="Media URLs">
            <Field label="Poster URL">
              <TextInput value={form.posterUrl} onChange={v => set('posterUrl', v)} placeholder="https://..." />
            </Field>
            <Field label="Banner URL">
              <TextInput value={form.bannerUrl} onChange={v => set('bannerUrl', v)} placeholder="https://..." />
            </Field>
            <Field label="Trailer URL">
              <TextInput value={form.trailerUrl} onChange={v => set('trailerUrl', v)} placeholder="https://youtube.com/watch?v=..." />
            </Field>
          </SectionCard>

          {/* External IDs */}
          <SectionCard title="External IDs">
            <div className="two-col">
              <Field label="MyAnimeList ID">
                <TextInput value={form.malId} onChange={v => set('malId', v)} placeholder="e.g. 16498" />
              </Field>
              <Field label="AniList ID">
                <TextInput value={form.anilistId} onChange={v => set('anilistId', v)} placeholder="e.g. 20958" />
              </Field>
            </div>
          </SectionCard>

          {/* Genres / Producers / Studios */}
          <SectionCard title="Genres, Producers & Studios">
            <Field label="Genres">
              <div className="tag-input-row">
                <input
                  value={genreInput}
                  onChange={e => setGenreInput(e.target.value)}
                  placeholder="Select or type a genre..."
                  className="form-input"
                  list="genre-list"
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addToList('genres', genreInput); setGenreInput(''); } }}
                />
                <datalist id="genre-list">
                  {genres.map(g => <option key={g.id} value={g.name} />)}
                </datalist>
              </div>
              <div className="tag-chips">
                {form.genres.map(g => (
                  <span key={g} className="tag-chip">
                    {g}
                    <button type="button" onClick={() => removeFromList('genres', g)}>×</button>
                  </span>
                ))}
              </div>
            </Field>

            <Field label="Producers">
              <div className="tag-input-row">
                <input
                  value={producerInput}
                  onChange={e => setProducerInput(e.target.value)}
                  placeholder="Select or type a producer..."
                  className="form-input"
                  list="producer-list"
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addToList('producers', producerInput); setProducerInput(''); } }}
                />
                <datalist id="producer-list">
                  {producers.map(p => <option key={p.id} value={p.name} />)}
                </datalist>
              </div>
              <div className="tag-chips">
                {form.producers.map(p => (
                  <span key={p} className="tag-chip">
                    {p}
                    <button type="button" onClick={() => removeFromList('producers', p)}>×</button>
                  </span>
                ))}
              </div>
            </Field>

            <Field label="Studios">
              <div className="tag-input-row">
                <input
                  value={studioInput}
                  onChange={e => setStudioInput(e.target.value)}
                  placeholder="Select or type a studio..."
                  className="form-input"
                  list="studio-list"
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addToList('studios', studioInput); setStudioInput(''); } }}
                />
                <datalist id="studio-list">
                  {studios.map(s => <option key={s.id} value={s.name} />)}
                </datalist>
              </div>
              <div className="tag-chips">
                {form.studios.map(s => (
                  <span key={s} className="tag-chip">
                    {s}
                    <button type="button" onClick={() => removeFromList('studios', s)}>×</button>
                  </span>
                ))}
              </div>
            </Field>
          </SectionCard>

          {/* Seasons */}
          <SectionCard title="Seasons">
            <div className="season-row">
              <input
                value={seasonSearch}
                onChange={e => setSeasonSearch(e.target.value)}
                placeholder="Search anime..."
                className="form-input"
              />
              <input
                value={seasonLabel}
                onChange={e => setSeasonLabel(e.target.value)}
                placeholder="e.g. Season 1"
                className="form-input season-label"
              />
              <button
                type="button"
                className="icon-add-btn"
                onClick={() => {
                  if (seasonSearch && seasonLabel) {
                    addToList('seasons', `${seasonSearch} — ${seasonLabel}`);
                    setSeasonSearch(''); setSeasonLabel('');
                  }
                }}
              >
                <Plus size={14} />
              </button>
            </div>
            <p className="field-hint">Search an anime, enter a season label (e.g. "Season 2"), then click +</p>
            {form.seasons.map(s => (
              <div key={s} className="season-chip">
                {s}
                <button type="button" onClick={() => removeFromList('seasons', s)}><Trash2 size={12} /></button>
              </div>
            ))}
          </SectionCard>

          {/* Related Series */}
          <SectionCard title="Related Series">
            <div className="season-row">
              <input
                value={relatedSearch}
                onChange={e => setRelatedSearch(e.target.value)}
                placeholder="Search anime to add..."
                className="form-input"
              />
              <SelectDropdown
                value={relatedRelation}
                onChange={setRelatedRelation}
                options={relationOpts}
              />
              <button
                type="button"
                className="icon-add-btn"
                onClick={() => {
                  if (relatedSearch) {
                    addToList('relatedSeries', `${relatedSearch} (${relatedRelation})`);
                    setRelatedSearch('');
                  }
                }}
              >
                <Plus size={14} />
              </button>
            </div>
            {form.relatedSeries.map(r => (
              <div key={r} className="season-chip">
                {r}
                <button type="button" onClick={() => removeFromList('relatedSeries', r)}><Trash2 size={12} /></button>
              </div>
            ))}
          </SectionCard>
        </div>

        {/* Right sidebar */}
        <div className="form-right">
          <div className="sidebar-card">
            <h3 className="sidebar-section-title">Details</h3>

            <Field label="Type">
              <SelectDropdown value={form.type} onChange={v => set('type', v)} options={typeOpts} />
            </Field>
            <Field label="Status">
              <SelectDropdown value={form.status} onChange={v => set('status', v)} options={statusOpts} />
            </Field>
            <Field label="Season">
              <SelectDropdown value={form.season} onChange={v => set('season', v)} options={seasonOpts} />
            </Field>
            <Field label="Country">
              <SelectDropdown value={form.country} onChange={v => set('country', v)} options={countryOpts} />
            </Field>

            <div className="two-col-sm">
              <Field label="Year">
                <input value={form.year} onChange={e => set('year', e.target.value)} className="form-input" type="number" />
              </Field>
              <Field label="Episodes">
                <input value={form.episodes} onChange={e => set('episodes', e.target.value)} className="form-input" type="number" />
              </Field>
            </div>

            <Field label="Duration (min)">
              <input value={form.duration} onChange={e => set('duration', e.target.value)} className="form-input" type="number" />
            </Field>

            <div className="two-col-sm">
              <Field label="Aired From">
                <input value={form.airedFrom} onChange={e => set('airedFrom', e.target.value)} className="form-input" type="date" />
              </Field>
              <Field label="Aired To">
                <input value={form.airedTo} onChange={e => set('airedTo', e.target.value)} className="form-input" type="date" />
              </Field>
            </div>

            <Field label="Broadcast">
              <input value={form.broadcast} onChange={e => set('broadcast', e.target.value)} className="form-input" placeholder="e.g. Sundays at 00:00 JST" />
            </Field>
            <Field label="Rating">
              <SelectDropdown value={form.rating} onChange={v => set('rating', v)} options={ratingOpts} />
            </Field>
          </div>

          {/* Options */}
          <div className="sidebar-card">
            <h3 className="sidebar-section-title">Options</h3>
            <div className="options-list">
              <Toggle checked={form.hasSubtitles} onChange={v => set('hasSubtitles', v)} label="Has Subtitles" />
              <Toggle checked={form.hasDub} onChange={v => set('hasDub', v)} label="Has Dub" />
              <Toggle checked={form.isDonghua} onChange={v => set('isDonghua', v)} label="Chinese Anime (Donghua)" />
              <Toggle checked={form.isPublic} onChange={v => set('isPublic', v)} label="Visible to Public" />
            </div>
          </div>

          {/* Feature Image */}
          <div className="sidebar-card">
            <div className="feature-image-header">
              <h3 className="sidebar-section-title">Feature Image</h3>
            </div>
            <Toggle
              checked={form.usePosterAsFeature}
              onChange={v => set('usePosterAsFeature', v)}
              label="Use poster URL as feature image"
            />
            {!form.usePosterAsFeature && (
              <div className="upload-area">
                <Upload size={20} style={{ color: 'var(--text-muted)' }} />
                <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>Click to upload</span>
              </div>
            )}
          </div>

          {/* Save */}
          <button type="submit" className="save-btn">
            <Save size={15} />
            {existing ? 'Update Anime' : 'Save Anime'}
          </button>
        </div>
      </form>
    </div>
  );
}
