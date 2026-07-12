import Icon from '../Icon';
import { useApp } from '../../context/AppContext';

export default function Profile({ meds }) {
  const { user, dark, setDark, large, setLarge, nav, signOut } = useApp();

  const items = [
    { s: 'health-track', icon: 'HeartPulse', cls: '', t: 'Health tracking', d: 'Vitals, trends, charts' },
    { s: 'accessibility', icon: 'Languages', cls: '', t: 'Accessibility', d: 'Language, voice, large text' },
    { s: 'safety', icon: 'ShieldAlert', cls: 'danger', t: 'Safety center', d: 'Fall detection, SOS, contacts' },
    { s: 'ai', icon: 'Brain', cls: 'ai', t: 'Health AI', d: 'Reports, interactions, body map' }
  ];

  return (
    <div className="screen-anim">
      <div style={{ marginTop: 12 }} className="eyebrow">Profile</div>

      <div className="profile-head">
        <div className="avatar">{user[0].toUpperCase()}</div>
        <div>
          <h2 className="name">{user}</h2>
          <div className="meta">Patient · {meds.length} medicines</div>
        </div>
      </div>

      <div className="stack" style={{ marginTop: 14 }}>
        {items.map(it => (
          <button key={it.s} className="card tap" onClick={() => nav(it.s)}>
            <div className={"icon " + it.cls}><Icon name={it.icon} size={24} /></div>
            <div className="meta">
              <div className="t">{it.t}</div>
              <div className="s">{it.d}</div>
            </div>
            <Icon name="ChevronRight" size={18} color="var(--ink-faint)" />
          </button>
        ))}

        <div className="card tap" onClick={() => setDark(d => !d)}>
          <div className="icon"><Icon name="Moon" size={22} /></div>
          <div className="meta">
            <div className="t">Dark mode</div>
            <div className="s">Toggle theme</div>
          </div>
          <div className={"toggle" + (dark ? " on" : "")} />
        </div>

        <div className="card tap" onClick={() => setLarge(l => !l)}>
          <div className="icon"><Icon name="Type" size={22} /></div>
          <div className="meta">
            <div className="t">Large text</div>
            <div className="s">Bigger everywhere</div>
          </div>
          <div className={"toggle" + (large ? " on" : "")} />
        </div>
      </div>

      <button className="btn secondary" style={{ marginTop: 16 }} onClick={signOut}>
        <Icon name="LogOut" size={20} /> Sign out
      </button>
    </div>
  );
}
