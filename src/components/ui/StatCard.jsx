import './StatCard.css';

export default function StatCard({ icon, label, value, subtitle, iconColor }) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ color: iconColor || 'var(--green-light)' }}>
        {icon}
      </div>
      <div className="stat-body">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        <div className="stat-subtitle">{subtitle}</div>
      </div>
    </div>
  );
}
