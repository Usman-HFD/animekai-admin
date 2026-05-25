import { useApp } from '../context/AppContext';
import './Activity.css';

const activityFeed = [
  { id: 1, type: 'anime_added',   text: 'Added anime Attack on Titan',                        time: 'May 25, 2026 · 2:10 PM', color: 'green' },
  { id: 2, type: 'episode_added', text: 'Added 25 episodes to Attack on Titan',                time: 'May 25, 2026 · 2:08 PM', color: 'blue' },
  { id: 3, type: 'import',        text: 'Import job #21 completed (Sub 1163 / Dub 1133)',      time: 'May 25, 2026 · 12:44 PM', color: 'green' },
  { id: 4, type: 'import',        text: 'Import job #16498 completed (Sub 25 / Dub 25)',       time: 'May 25, 2026 · 12:32 PM', color: 'green' },
  { id: 5, type: 'report',        text: 'Report marked as fixed: Audio Not Synced',            time: 'May 24, 2026 · 5:30 PM',  color: 'yellow' },
  { id: 6, type: 'comment',       text: 'New comment on Solo Leveling Season 2 · Ep 1',        time: 'May 24, 2026 · 4:15 PM',  color: 'blue' },
  { id: 7, type: 'request',       text: 'New anime request: TEst (ref: 12312)',                 time: 'May 25, 2026 · 9:00 AM',  color: 'orange' },
  { id: 8, type: 'contact',       text: 'New contact submission from saiflaghari04@gmail.com', time: 'May 25, 2026 · 8:45 AM',  color: 'orange' },
];

const dotColor = c => {
  if (c === 'green')  return 'var(--green-light)';
  if (c === 'blue')   return 'var(--blue-light)';
  if (c === 'yellow') return 'var(--yellow-light)';
  if (c === 'orange') return 'var(--orange-light)';
  if (c === 'red')    return 'var(--red-light)';
  return 'var(--text-muted)';
};

export default function Activity() {
  return (
    <div className="activity-page">
      <h2 className="page-title">Activity Log</h2>

      <div className="activity-feed">
        {activityFeed.map((item, idx) => (
          <div key={item.id} className="activity-item">
            <div className="activity-spine">
              <div className="activity-dot" style={{ background: dotColor(item.color), boxShadow: `0 0 6px ${dotColor(item.color)}` }} />
              {idx < activityFeed.length - 1 && <div className="activity-line" />}
            </div>
            <div className="activity-content">
              <div className="activity-text">{item.text}</div>
              <div className="activity-time">{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
