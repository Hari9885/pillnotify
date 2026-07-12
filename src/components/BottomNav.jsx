import Icon from './Icon';
import { useApp } from '../context/AppContext';

const PATIENT_NAV = [
  { s: 'home', icon: 'House', l: 'Today' },
  { s: 'ai', icon: 'Brain', l: 'AI' },
  { s: 'safety', icon: 'Shield', l: 'Safety' },
  { s: 'health-track', icon: 'HeartPulse', l: 'Health' },
  { s: 'profile', icon: 'User', l: 'Profile' }
];

// Maps any screen to its parent tab
const TAB_MAP = {
  home: 'home', 'add-med': 'home',
  ai: 'ai', 'ai-report': 'ai', 'ai-interactions': 'ai', 'ai-assistant': 'ai', 'body-viz': 'ai',
  'health-track': 'profile', accessibility: 'profile',
  safety: 'profile', 'fall-alert': 'profile', 'sos-sent': 'profile',
  profile: 'profile'
};

export default function BottomNav() {
  const { role, screen, nav, signOut } = useApp();

  if (role === 'caregiver') {
    return (
      <nav className="nav" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <button className="on">
          <Icon name="LayoutDashboard" size={22} color="var(--brand)" />Patients
        </button>
        <button onClick={signOut}>
          <Icon name="LogOut" size={22} />Sign out
        </button>
      </nav>
    );
  }

  if (role === 'patient' && screen !== 'fall-alert') {
    const active = TAB_MAP[screen];
    return (
      <nav className="nav">
        {PATIENT_NAV.map(n => (
          <button key={n.s} className={active === n.s ? 'on' : ''} onClick={() => nav(n.s)}>
            <Icon name={n.icon} size={22} color={active === n.s ? 'var(--brand)' : 'var(--ink-faint)'} />
            {n.l}
          </button>
        ))}
      </nav>
    );
  }

  return null;
}
