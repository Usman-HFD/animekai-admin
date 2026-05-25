import { Tv, Film, Users, Eye, TrendingUp, Star, Flag, UserPlus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatCard from '../components/ui/StatCard';
import LineChart from '../components/charts/LineChart';
import Badge from '../components/ui/Badge';
import './Dashboard.css';

export default function Dashboard() {
  const {
    anime, episodes, users,
    viewsChartData, topAnime, recentReports, reports,
  } = useApp();

  const openReports = reports.filter(r => r.status === 'Open').length;
  const releasing = anime.filter(a => a.status === 'Releasing').length;

  const statusColor = (s) => {
    if (s === 'open') return 'red';
    if (s === 'fixed') return 'green';
    return 'gray';
  };

  const animeStatusBadge = (s) => {
    if (s === 'completed') return { text: 'completed', color: 'gray' };
    if (s === 'not_yet_aired') return { text: 'not yet aired', color: 'orange' };
    return { text: s, color: 'gray' };
  };

  return (
    <div className="dashboard">
      {/* Stat Cards */}
      <div className="stats-row">
        <StatCard
          icon={<Tv size={22} />}
          label="Total Anime"
          value={anime.length}
          subtitle={`${releasing} releasing`}
          iconColor="var(--orange-light)"
        />
        <StatCard
          icon={<Film size={22} />}
          label="Episodes"
          value={`${(episodes.length / 1000).toFixed(1)}K`}
          subtitle="across all series"
          iconColor="#818cf8"
        />
        <StatCard
          icon={<Users size={22} />}
          label="Users"
          value={users.length}
          subtitle="+0 today"
          iconColor="#34d399"
        />
        <StatCard
          icon={<Eye size={22} />}
          label="Total Views"
          value={0}
          subtitle="all time"
          iconColor="#facc15"
        />
      </div>

      {/* Middle row */}
      <div className="dashboard-mid">
        {/* Chart */}
        <div className="card chart-card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Views Overview</h3>
              <p className="card-subtitle">Daily views and active users over the last 30 days</p>
            </div>
          </div>
          <LineChart data={viewsChartData} />
        </div>

        {/* Quick Stats */}
        <div className="card quick-stats-card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Quick Stats</h3>
              <p className="card-subtitle">Platform at a glance</p>
            </div>
          </div>
          <div className="quick-stats-list">
            <div className="qs-item">
              <div className="qs-left">
                <div className="qs-icon" style={{ color: 'var(--green-light)', background: 'var(--green-dim)' }}>
                  <TrendingUp size={15} />
                </div>
                <div>
                  <div className="qs-label">Releasing</div>
                  <div className="qs-sublabel">Currently airing</div>
                </div>
              </div>
              <span className="qs-value">{releasing}</span>
            </div>

            <div className="qs-item">
              <div className="qs-left">
                <div className="qs-icon" style={{ color: 'var(--yellow-light)', background: 'var(--yellow-dim)' }}>
                  <Star size={15} />
                </div>
                <div>
                  <div className="qs-label">Avg Score</div>
                  <div className="qs-sublabel">Community rating</div>
                </div>
              </div>
              <span className="qs-value">0</span>
            </div>

            <div className="qs-item">
              <div className="qs-left">
                <div className="qs-icon" style={{ color: 'var(--red-light)', background: 'var(--red-dim)' }}>
                  <Flag size={15} />
                </div>
                <div>
                  <div className="qs-label">Open Reports</div>
                  <div className="qs-sublabel">Need attention</div>
                </div>
              </div>
              <span className="qs-value" style={{ color: openReports > 0 ? 'var(--red-light)' : undefined }}>
                {openReports}
              </span>
            </div>

            <div className="qs-item">
              <div className="qs-left">
                <div className="qs-icon" style={{ color: '#818cf8', background: 'rgba(129,140,248,0.12)' }}>
                  <UserPlus size={15} />
                </div>
                <div>
                  <div className="qs-label">New Today</div>
                  <div className="qs-sublabel">Registrations</div>
                </div>
              </div>
              <span className="qs-value">0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="dashboard-bottom">
        {/* Top Anime */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Top Anime by Views</h3>
              <p className="card-subtitle">Most watched this month</p>
            </div>
          </div>
          <div className="top-anime-list">
            {topAnime.map((item) => {
              const badge = animeStatusBadge(item.status);
              return (
                <div key={item.rank} className="top-anime-item">
                  <span className="rank-num">{item.rank}</span>
                  <div className="anime-thumb-placeholder" />
                  <div className="anime-info">
                    <div className="anime-title-sm">{item.title}</div>
                    <div className="anime-meta-row">
                      <Badge text={badge.text} color={badge.color} />
                      <span className="type-label">{item.type}</span>
                    </div>
                  </div>
                  <div className="views-count">
                    <span>{item.views}</span>
                    <span className="views-label">views</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Recent Reports</h3>
              <p className="card-subtitle">Latest issue reports from users</p>
            </div>
          </div>
          <div className="recent-reports-list">
            {recentReports.map((r) => (
              <div key={r.id} className="report-item">
                <div className="report-info">
                  <div className="report-anime">{r.anime}</div>
                  <div className="report-meta">{r.issue} · {r.count} report</div>
                </div>
                <Badge text={r.status} color={statusColor(r.status)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
