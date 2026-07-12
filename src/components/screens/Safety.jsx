import { useState } from 'react';
import Icon from '../Icon';
import { useApp } from '../../context/AppContext';

export default function Safety() {
  const { nav } = useApp();
  const [toggles, setToggles] = useState({ fall: true, sos: true, gps: true });

  const rows = [
    { k: 'fall', icon: 'PersonStanding', t: 'Fall detection', d: 'Accelerometer + gyroscope monitoring' },
    { k: 'sos', icon: 'Siren', t: 'Auto SOS', d: 'Alert contacts if no response in 30 seconds' },
    { k: 'gps', icon: 'MapPin', t: 'Share live location', d: 'GPS sent with every emergency alert' }
  ];

  const contacts = [
    { n: 'Rohan (Son)', b: 'WhatsApp + SMS', c: 'var(--care)' },
    { n: 'Dr. Mehta', b: 'WhatsApp', c: 'var(--brand)' }
  ];

  return (
    <div className="screen-anim">
      <div style={{ marginTop: 12 }} className="eyebrow care">Safety</div>
      <h2 className="title">Safety Center</h2>

      <div className="hero safety" style={{ marginTop: 8 }}>
        <span className="pill"><Icon name="ShieldCheck" size={14} /> protection active</span>
        <h3>You're covered</h3>
        <p>Fall detection runs quietly with automatic caregiver escalation.</p>
      </div>

      {rows.map(r => (
        <div key={r.k} className="card">
          <div className="icon care"><Icon name={r.icon} size={24} /></div>
          <div className="meta">
            <div className="t">{r.t}</div>
            <div className="s">{r.d}</div>
          </div>
          <div className={"toggle" + (toggles[r.k] ? " on" : "")} onClick={() => setToggles(t => ({ ...t, [r.k]: !t[r.k] }))} />
        </div>
      ))}

      <div className="section-title"><h3>Emergency contacts</h3><div className="line" /></div>

      {contacts.map((c, i) => (
        <div key={i} className="card">
          <div className="icon" style={{ background: c.c, color: 'white', borderRadius: '50%' }}>{c.n[0]}</div>
          <div className="meta">
            <div className="t">{c.n}</div>
            <div className="s">{c.b}</div>
          </div>
          <button className="take-btn" style={{ boxShadow: 'none', background: 'var(--ok-tint)' }}>
            <Icon name="Phone" size={20} color="var(--ok)" />
          </button>
        </div>
      ))}

      <button className="btn danger" style={{ marginTop: 8 }} onClick={() => nav('fall-alert')}>
        <Icon name="AlertTriangle" size={20} /> Simulate a fall
      </button>
    </div>
  );
}
