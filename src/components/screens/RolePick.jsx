import Icon from '../Icon';
import { useApp } from '../../context/AppContext';

export default function RolePick() {
  const { setRole, nav } = useApp();

  const onPick = (r) => {
    setRole(r);
    nav(r === 'patient' ? 'home' : 'caregiver-dash');
  };

  return (
    <div className="screen-anim" style={{ paddingTop: 34 }}>
      <div className="hero today">
        <span className="pill"><Icon name="Sparkles" size={14} /> smart medication companion</span>
        <h3>PillNotify</h3>
        <p>Adherence, caregivers, health AI, safety escalation, and a body map, in one app.</p>
      </div>
      <div className="stack">
        <button className="card tap" onClick={() => onPick('patient')}>
          <div className="icon"><Icon name="User" size={24} /></div>
          <div className="meta">
            <div className="t">I take medicines</div>
            <div className="s">Reminders, safety, AI, tracking, profile</div>
          </div>
          <Icon name="ChevronRight" size={18} color="var(--ink-faint)" />
        </button>
        <button className="card tap" onClick={() => onPick('caregiver')}>
          <div className="icon care"><Icon name="HeartHandshake" size={24} /></div>
          <div className="meta">
            <div className="t">I care for someone</div>
            <div className="s">Monitor a loved one, missed-dose alerts</div>
          </div>
          <Icon name="ChevronRight" size={18} color="var(--ink-faint)" />
        </button>
      </div>
    </div>
  );
}
