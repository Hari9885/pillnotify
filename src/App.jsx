import { useApp } from './context/AppContext';
import { useMeds } from './hooks/useMeds';
import Icon from './components/Icon';
import Toast from './components/Toast';
import BottomNav from './components/BottomNav';
import RolePick from './components/screens/RolePick';
import Home from './components/screens/Home';
import AddMed from './components/screens/AddMed';
import AiHub from './components/screens/AiHub';
import AiReport from './components/screens/AiReport';
import AiInteractions from './components/screens/AiInteractions';
import AiAssistant from './components/screens/AiAssistant';
import BodyViz from './components/screens/BodyViz';
import Safety from './components/screens/Safety';
import FallAlert from './components/screens/FallAlert';
import SosSent from './components/screens/SosSent';
import HealthTrack from './components/screens/HealthTrack';
import Accessibility from './components/screens/Accessibility';
import Profile from './components/screens/Profile';
import CaregiverDash from './components/screens/CaregiverDash';

export default function App() {
  const { screen, dark, nav, say, toast, signOut } = useApp();
  const { meds, editing, setEditingId, addMed, updateMed, takeMed, resetMeds } = useMeds();

  // ---- Navigation helpers ----
  const handleAdd = () => { setEditingId(null); nav('add-med'); };
  const handleEdit = (id) => { setEditingId(id); nav('add-med'); };

  const handleSave = ({ name, dose, stock, chip }) => {
    if (!name.trim()) return say('Enter a medicine name');
    if (!chip) return say('Pick when you take it');
    if (editing) {
      updateMed({ name, dose, stock, chip });
      say('Medicine updated');
    } else {
      const added = addMed({ name, dose, stock, chip });
      say(`${added} added`);
    }
    nav('home');
  };

  const handleTake = (id) => {
    takeMed(id);
    say('Marked as taken');
  };

  const handleSignOut = () => {
    resetMeds();
    signOut();
  };

  // ---- Screen router ----
  let body;
  switch (screen) {
    case 'role':           body = <RolePick />; break;
    case 'home':           body = <Home meds={meds} onAdd={handleAdd} onTake={handleTake} onEdit={handleEdit} />; break;
    case 'add-med':        body = <AddMed editing={editing} onSave={handleSave} onBack={() => nav('home')} />; break;
    case 'ai':             body = <AiHub medCount={meds.length} />; break;
    case 'ai-report':      body = <AiReport />; break;
    case 'ai-interactions': body = <AiInteractions meds={meds} />; break;
    case 'ai-assistant':   body = <AiAssistant />; break;
    case 'body-viz':       body = <BodyViz />; break;
    case 'safety':         body = <Safety />; break;
    case 'fall-alert':     body = <FallAlert />; break;
    case 'sos-sent':       body = <SosSent />; break;
    case 'health-track':   body = <HealthTrack />; break;
    case 'accessibility':  body = <Accessibility />; break;
    case 'profile':        body = <Profile meds={meds} />; break;
    case 'caregiver-dash': body = <CaregiverDash />; break;
    default:               body = <RolePick />;
  }

  return (
    <div className={"phone" + (dark ? " dark" : "")}>
      <div className="notch" />
      <div className="statusbar">
        <span>{new Date().getHours()}:{String(new Date().getMinutes()).padStart(2, '0')}</span>
        <span className="dots">
          <Icon name="Signal" size={15} />
          <Icon name="Wifi" size={15} />
          <Icon name="BatteryFull" size={18} />
        </span>
      </div>
      <div className="scroll">{body}</div>
      <Toast msg={toast} />
      <BottomNav />
    </div>
  );
}
