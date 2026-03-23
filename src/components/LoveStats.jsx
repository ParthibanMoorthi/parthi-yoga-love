const START_DATE = new Date('2019-03-01');

function getStats() {
  const now  = new Date();
  const diff = now - START_DATE;
  const days = Math.floor(diff / 864e5);
  return [
    { num: '6',                       label: 'Years Together',     icon: '💖' },
    { num: days.toLocaleString(),      label: 'Days of Love',       icon: '🌸' },
    { num: Math.floor(days / 30.44),  label: 'Months Together',    icon: '✨' },
    { num: '∞',                        label: 'Reasons I Love You', icon: '💌' },
  ];
}

export default function LoveStats() {
  const stats = getStats();

  return (
    <div
      style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(2,1fr)',
        gap:                 16,
        marginTop:           32,
      }}
      className="sm-grid-4"
    >
      {stats.map((s, i) => (
        <div
          key={i}
          className="stat-card"
          style={{ animationDelay: i * 100 + 'ms' }}
        >
          <span style={{ fontSize: 30 }}>{s.icon}</span>
          <span
            className="font-display"
            style={{ fontSize: 'clamp(22px,4vw,38px)', color: 'var(--accent)', fontWeight: 700 }}
          >
            {s.num}
          </span>
          <span
            className="font-body"
            style={{ fontSize: 9, letterSpacing: 2, color: 'var(--text3)', textTransform: 'uppercase', textAlign: 'center' }}
          >
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}
