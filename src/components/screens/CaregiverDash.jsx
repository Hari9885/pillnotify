import Icon from '../Icon';

export default function CaregiverDash() {
  const meds = [
    { n: 'Metformin 500mg', d: '8:00 AM', st: 'ok' },
    { n: 'Amlodipine 5mg', d: '8:00 AM', st: 'ok' },
    { n: 'Atorvastatin 10mg', d: '9:00 PM', st: 'miss' }
  ];

  return (
    <div className="screen-anim">
      <div style={{ margin: '12px 0 14px' }}>
        <span className="eyebrow care">Caregiver</span>
        <h2 className="title">Your patient</h2>
      </div>

      <div className="hero safety">
        <span className="pill"><Icon name="HeartHandshake" size={14} /> caregiver view</span>
        <h3>Ravi Mehra today</h3>
        <p>2 of 3 doses confirmed. WhatsApp alerts fire after 30 min.</p>
      </div>

      <div className="banner warn">
        <Icon name="AlertTriangle" size={20} color="var(--warn)" />
        <p><b>Atorvastatin was missed.</b> You were alerted on WhatsApp.</p>
      </div>

      <div className="stack">
        {meds.map((m, i) => (
          <div key={i} className="card">
            <div className="icon care"><Icon name="Pill" size={24} /></div>
            <div className="meta">
              <div className="t">{m.n}</div>
              <div className="s">{m.d}</div>
            </div>
            <span className={"pill-tag " + (m.st === 'ok' ? 'ok' : 'warn')}>
              {m.st === 'ok' ? 'taken' : 'missed'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
