import Icon from '../Icon';
import { useApp } from '../../context/AppContext';

export default function Home({ meds, onAdd, onTake, onEdit }) {
  const { user, nav, reportAnalyzed } = useApp();
  const done = meds.filter(m => m.taken).length;
  const total = meds.length;
  const pct = total ? Math.round(done / total * 100) : 0;
  const circ = 238.7;
  const offset = circ * (1 - (total ? done / total : 0));

  if (!total) {
    return (
      <div className="screen-anim">
        <div style={{ margin: '12px 0 16px' }}>
          <div className="eyebrow">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
          <h2 className="title">Welcome, {user.split(' ')[0]}</h2>
        </div>
        <div className="hero today">
          <span className="pill"><Icon name="Pill" size={14} /> first step</span>
          <h3>No medicines yet</h3>
          <p>Add your first medicine, then reminders, alerts, safety and AI all have real data to work from.</p>
        </div>
        <button className="btn" onClick={onAdd}><Icon name="Plus" size={20} /> Add your first medicine</button>
      </div>
    );
  }

  const groups = {};
  meds.forEach(m => (groups[m.time] ||= []).push(m));
  const order = { Morning: 0, Afternoon: 1, Evening: 2, Bedtime: 3 };

  return (
    <div className="screen-anim">
      <div style={{ margin: '12px 0 16px' }}>
        <div className="eyebrow">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
        <h2 className="title">Good day, {user.split(' ')[0]}</h2>
      </div>
      <div className="hero today">
        <span className="pill"><Icon name="CalendarCheck" size={14} /> adherence today</span>
        <h3>{done} of {total} doses done</h3>
        <p>{pct}% complete. This list powers caregivers, refills, AI, and safety.</p>
        <div style={{ position: 'absolute', right: 18, bottom: 18, width: 82, height: 82 }}>
          <svg width="82" height="82">
            <circle cx="41" cy="41" r="37" fill="none" stroke="oklch(98% 0.008 60 / .24)" strokeWidth="8" />
            <circle cx="41" cy="41" r="37" fill="none" stroke="oklch(98% 0.008 150)" strokeWidth="8" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} transform="rotate(-90 41 41)" />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontWeight: 800 }}>{pct}%</div>
        </div>
      </div>

      {reportAnalyzed && (
        <div className="banner viz">
          <Icon name="PersonStanding" size={20} color="var(--viz)" />
          <p>Your report's strongest match is <b>pancreas</b>. The body map makes that obvious.</p>
        </div>
      )}

      <div className="banner ok">
        <Icon name="ShieldCheck" size={20} color="var(--ok)" />
        <p>Safety monitoring is active. A fall can auto-contact caregivers with GPS.</p>
      </div>

      {Object.keys(groups).sort((a, b) => order[a] - order[b]).map(time => (
        <div key={time}>
          <div className="section-title"><h3>{time}</h3><div className="line" /></div>
          <div className="stack">
            {groups[time].map(m => (
              <div key={m.id} className={"card tap" + (m.taken ? " done" : "")} onClick={() => onEdit(m.id)}>
                <div className="icon"><Icon name="Pill" size={24} /></div>
                <div className="meta">
                  <div className="t">{m.name}</div>
                  <div className="s">{m.dose} · {m.clock}{m.stock != null ? ` · ${m.stock} left` : ''}</div>
                </div>
                <button className={"take-btn" + (m.taken ? " checked" : "")} disabled={m.taken} onClick={(e) => { e.stopPropagation(); onTake(m.id); }}>
                  <Icon name="Check" size={22} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
