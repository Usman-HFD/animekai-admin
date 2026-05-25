export default function Placeholder({ name }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '60vh', flexDirection: 'column', gap: 12,
    }}>
      <div style={{ fontSize: 32, color: 'var(--text-muted)' }}>🚧</div>
      <div style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)' }}>{name}</div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Coming in next step</div>
    </div>
  );
}
