import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Pencil, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Badge from '../components/ui/Badge';
import './Schedule.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}
function pad(n) { return String(n).padStart(2, '0'); }
function toKey(year, month, day) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

const emptyForm = { anime: '', episode: '', time: '12:00', lang: 'SUB', status: 'SCHEDULED' };

export default function Schedule() {
  const { scheduleEntries, setScheduleEntries, anime } = useApp();

  const today = new Date();
  const [year, setYear]   = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(toKey(today.getFullYear(), today.getMonth(), today.getDate()));
  const [showForm, setShowForm] = useState(false);
  const [editEntry, setEditEntry] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const daysInMonth  = getDaysInMonth(year, month);
  const firstDay     = getFirstDayOfMonth(year, month);
  const totalCells   = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(y => y - 1); } else setMonth(m => m - 1); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(y => y + 1); } else setMonth(m => m + 1); };
  const goToday   = () => { setYear(today.getFullYear()); setMonth(today.getMonth()); setSelectedDate(toKey(today.getFullYear(), today.getMonth(), today.getDate())); };

  const entriesForDate = d => scheduleEntries.filter(e => e.date === d);
  const selectedEntries = entriesForDate(selectedDate);

  const selectedLabel = (() => {
    const [y, m, d] = selectedDate.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  })();

  const nextId = () => scheduleEntries.length ? Math.max(...scheduleEntries.map(e => e.id)) + 1 : 1;

  const handleSave = () => {
    if (!form.anime || !form.episode || !form.time) return;
    if (editEntry) {
      setScheduleEntries(prev => prev.map(e => e.id === editEntry.id ? { ...e, ...form, date: selectedDate, episode: Number(form.episode) } : e));
      setEditEntry(null);
    } else {
      setScheduleEntries(prev => [...prev, { id: nextId(), ...form, date: selectedDate, episode: Number(form.episode) }]);
    }
    setForm(emptyForm);
    setShowForm(false);
  };

  const handleEdit = entry => {
    setEditEntry(entry);
    setForm({ anime: entry.anime, episode: String(entry.episode), time: entry.time, lang: entry.lang, status: entry.status });
    setShowForm(true);
  };

  const handleDelete = id => {
    if (window.confirm('Delete this schedule entry?'))
      setScheduleEntries(prev => prev.filter(e => e.id !== id));
  };

  return (
    <div className="schedule-page">
      {/* Header */}
      <div className="schedule-header">
        <div>
          <h2 className="page-title">Schedule</h2>
          <p className="page-subtitle">Manage anime airing schedule</p>
        </div>
        <button className="btn-primary" onClick={() => { setShowForm(true); setEditEntry(null); setForm(emptyForm); }}>
          <Plus size={14} /> Add Entry
        </button>
      </div>

      <div className="schedule-layout">
        {/* Calendar */}
        <div className="calendar-card">
          {/* Calendar nav */}
          <div className="cal-nav">
            <button className="cal-nav-btn" onClick={prevMonth}><ChevronLeft size={16} /></button>
            <h3 className="cal-month">{MONTHS[month]} {year}</h3>
            <button className="cal-nav-btn" onClick={nextMonth}><ChevronRight size={16} /></button>
            <button className="today-btn" onClick={goToday}>Today</button>
          </div>

          {/* Day headers */}
          <div className="cal-grid cal-days-header">
            {DAYS.map(d => <div key={d} className="cal-day-name">{d}</div>)}
          </div>

          {/* Cells */}
          <div className="cal-grid cal-cells">
            {Array.from({ length: totalCells }, (_, i) => {
              const dayNum = i - firstDay + 1;
              const isValid = dayNum >= 1 && dayNum <= daysInMonth;
              const dateKey = isValid ? toKey(year, month, dayNum) : null;
              const isToday = dateKey === toKey(today.getFullYear(), today.getMonth(), today.getDate());
              const isSelected = dateKey === selectedDate;
              const dayEntries = dateKey ? entriesForDate(dateKey) : [];

              return (
                <div
                  key={i}
                  className={`cal-cell${!isValid ? ' empty' : ''}${isSelected ? ' selected' : ''}${isToday ? ' today' : ''}`}
                  onClick={() => isValid && setSelectedDate(dateKey)}
                >
                  {isValid && (
                    <>
                      <span className={`cal-date-num${isToday ? ' today-num' : ''}`}>{dayNum}</span>
                      {dayEntries.slice(0, 2).map(e => (
                        <div key={e.id} className="cal-entry-chip" title={e.anime}>
                          {e.anime.length > 20 ? e.anime.slice(0, 20) + '...' : e.anime}
                        </div>
                      ))}
                      {dayEntries.length > 2 && (
                        <div className="cal-more">+{dayEntries.length - 2} more</div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right panel */}
        <div className="schedule-sidebar">
          {/* Day detail */}
          <div className="day-detail-card">
            <div className="day-detail-header">
              <div>
                <div className="day-detail-date">{selectedLabel}</div>
                <div className="day-detail-count">{selectedEntries.length} {selectedEntries.length === 1 ? 'entry' : 'entries'}</div>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="cal-icon-btn" onClick={() => { setShowForm(true); setEditEntry(null); setForm(emptyForm); }}><Plus size={14} /></button>
                <button className="cal-icon-btn" onClick={() => setSelectedDate(null)}><X size={14} /></button>
              </div>
            </div>

            {selectedEntries.length === 0 ? (
              <div className="no-entries">No entries for this day.</div>
            ) : (
              selectedEntries.map(e => (
                <div key={e.id} className="entry-item">
                  <div className="entry-dot" />
                  <div className="entry-info">
                    <div className="entry-anime">{e.anime}</div>
                    <div className="entry-meta">
                      🕐 {e.time} · Ep {e.episode} · {e.lang}
                    </div>
                    <Badge text={e.status} color="gray" />
                  </div>
                  <div className="entry-actions">
                    <button className="action-btn" onClick={() => handleEdit(e)}><Pencil size={12} /></button>
                    <button className="action-btn danger" onClick={() => handleDelete(e.id)}><Trash2 size={12} /></button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Upcoming releases */}
          <div className="upcoming-card">
            <h4 className="upcoming-title">Upcoming Releases</h4>
            {scheduleEntries.filter(e => e.date >= toKey(today.getFullYear(), today.getMonth(), today.getDate())).length === 0 ? (
              <div className="no-entries">No upcoming releases.</div>
            ) : (
              scheduleEntries
                .filter(e => e.date >= toKey(today.getFullYear(), today.getMonth(), today.getDate()))
                .sort((a, b) => a.date.localeCompare(b.date))
                .slice(0, 5)
                .map(e => (
                  <div key={e.id} className="upcoming-item">
                    <div className="upcoming-dot" />
                    <div>
                      <div className="upcoming-anime">{e.anime}</div>
                      <div className="upcoming-meta">{e.date} · Ep {e.episode}</div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>

      {/* Add/Edit form modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editEntry ? 'Edit Entry' : 'Add Schedule Entry'}</h3>
              <button className="cal-icon-btn" onClick={() => setShowForm(false)}><X size={14} /></button>
            </div>
            <div className="modal-body">
              <div className="field-group">
                <label className="field-label">Anime</label>
                <select value={form.anime} onChange={e => setForm(f => ({ ...f, anime: e.target.value }))} className="modal-input">
                  <option value="">Select anime...</option>
                  {anime.map(a => <option key={a.id} value={a.title}>{a.title}</option>)}
                </select>
              </div>
              <div className="modal-row">
                <div className="field-group">
                  <label className="field-label">Episode</label>
                  <input type="number" value={form.episode} onChange={e => setForm(f => ({ ...f, episode: e.target.value }))} className="modal-input" placeholder="Ep #" />
                </div>
                <div className="field-group">
                  <label className="field-label">Time</label>
                  <input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} className="modal-input" />
                </div>
              </div>
              <div className="modal-row">
                <div className="field-group">
                  <label className="field-label">Language</label>
                  <select value={form.lang} onChange={e => setForm(f => ({ ...f, lang: e.target.value }))} className="modal-input">
                    <option value="SUB">SUB</option>
                    <option value="DUB">DUB</option>
                  </select>
                </div>
                <div className="field-group">
                  <label className="field-label">Date</label>
                  <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="modal-input" />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-ghost-sm" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn-primary-sm" onClick={handleSave}>{editEntry ? 'Update' : 'Add Entry'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
