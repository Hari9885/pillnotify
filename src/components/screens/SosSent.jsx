import Icon from '../Icon';
import TopBar from '../TopBar';
import { useApp } from '../../context/AppContext';

export default function SosSent() {
  const { nav } = useApp();
  const onBack = () => nav('safety');

  const steps = [
    { s: 'done', icon: 'Check', t: 'Location captured', d: 'GPS lock, accuracy 4m' },
    { s: 'done', icon: 'MessageCircle', t: 'WhatsApp alert sent', d: 'Rohan received the alert' },
    { s: 'active', icon: 'PhoneCall', t: 'Calling Rohan', d: 'Escalates to Dr. Mehta next' },
    { s: 'pending', icon: 'Siren', t: 'Escalate to emergency services', d: 'If no contact answers in 2 min' }
  ];

  const dotBg = { done: 'var(--ok)', active: 'var(--brand-2)', pending: 'var(--surface-2)' };
  const dotColor = { done: 'white', active: 'white', pending: 'var(--ink-faint)' };

  return (
    <div className="screen-anim">
      <TopBar title="" onBack={onBack} eyebrow="Emergency active" cls="danger" />
      <div className="hero" style={{ background: 'linear-gradient(145deg,var(--ok),oklch(52% 0.1 164))' }}>
        <span className="pill"><Icon name="ShieldCheck" size={14} /> alert sent</span>
        <h3>Help is on the way</h3>
        <p>Contacts have your location and are being called now.</p>
      </div>
      <div className="stack">
        {steps.map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', flexShrink: 0, background: dotBg[s.s] }}>
              <Icon name={s.icon} size={16} color={dotColor[s.s]} />
            </div>
            <div>
              <div style={{ fontWeight: 800 }}>{s.t}</div>
              <div style={{ fontSize: '.86rem', color: 'var(--ink-soft)', fontWeight: 600, marginTop: 2 }}>{s.d}</div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn secondary" style={{ marginTop: 16 }} onClick={onBack}>
        <Icon name="X" size={20} /> I'm safe, stand down
      </button>
    </div>
  );
}
