import { useState, useEffect } from 'react';
import Icon from '../Icon';
import { useApp } from '../../context/AppContext';

export default function FallAlert() {
  const { nav } = useApp();
  const [sec, setSec] = useState(30);

  const onCancel = () => nav('safety');
  const onSos = () => nav('sos-sent');

  useEffect(() => {
    const t = setInterval(() => {
      setSec(s => {
        if (s <= 1) { clearInterval(t); onSos(); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const circ = 515.2;
  const offset = circ * ((30 - sec) / 30);

  return (
    <div className="fall-stage">
      <div className="alert">
        <Icon name="PersonStanding" size={44} color="oklch(98% 0.01 26)" />
      </div>
      <h2>Fall detected</h2>
      <p>We think you may have fallen. Tap "I'm OK" to cancel.</p>

      <div className="countdown">
        <svg width="168" height="168" viewBox="0 0 168 168">
          <circle cx="84" cy="84" r="74" fill="none" stroke="oklch(100% 0 0 / .16)" strokeWidth="10" />
          <circle cx="84" cy="84" r="74" fill="none" stroke="oklch(98% 0.01 26)" strokeWidth="10" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} style={{ transition: 'stroke-dashoffset 1s linear' }} />
        </svg>
        <div className="num">{sec}</div>
      </div>

      <div className="stack" style={{ width: '100%' }}>
        <button className="btn" style={{ background: 'oklch(98% 0.01 26)', color: 'var(--danger)' }} onClick={onCancel}>
          <Icon name="Check" size={20} /> I'm OK, cancel
        </button>
        <button className="btn" style={{ background: 'oklch(100% 0 0 / .16)', color: 'oklch(98% 0.01 26)', boxShadow: 'inset 0 0 0 2px oklch(100% 0 0 / .2)' }} onClick={onSos}>
          <Icon name="PhoneCall" size={20} /> Call for help now
        </button>
      </div>
    </div>
  );
}
