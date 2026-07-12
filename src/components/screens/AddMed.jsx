import { useState } from 'react';
import Icon from '../Icon';
import TopBar from '../TopBar';

export default function AddMed({ editing, onSave, onBack }) {
  const [name, setName] = useState(editing?.name || '');
  const [dose, setDose] = useState(editing?.dose || '');
  const [stock, setStock] = useState(editing?.stock ?? '');
  const [chip, setChip] = useState(editing ? { time: editing.time, clock: editing.rawClock } : null);

  const times = [
    { t: 'Morning', c: '8:00', l: '8:00 AM' },
    { t: 'Afternoon', c: '13:30', l: '1:30 PM' },
    { t: 'Evening', c: '21:00', l: '9:00 PM' },
    { t: 'Bedtime', c: '22:30', l: '10:30 PM' }
  ];

  return (
    <div className="screen-anim">
      <TopBar title={editing ? `Edit ${editing.name}` : 'Add a medicine'} onBack={onBack} eyebrow="Medicine" />
      <p className="lead" style={{ margin: '6px 0 24px' }}>This powers reminders, refills, interaction checks, and caregiver alerts.</p>

      <div className="field">
        <label>Medicine name</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Metformin" />
      </div>

      <div className="field">
        <label>Dosage</label>
        <input value={dose} onChange={e => setDose(e.target.value)} placeholder="e.g. 500 mg · 1 tablet" />
      </div>

      <div className="field">
        <label>When do you take it?</label>
        <div className="chips">
          {times.map(t => (
            <button key={t.t} className={"chip" + (chip?.time === t.t ? " sel" : "")} onClick={() => setChip({ time: t.t, clock: t.c })}>
              <span>{t.t}</span>
              <span className="s">{t.l}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="field">
        <label>How many do you have?</label>
        <input type="number" value={stock} onChange={e => setStock(e.target.value)} placeholder="e.g. 30" />
      </div>

      <button className="btn" onClick={() => onSave({ name, dose, stock, chip })}>
        <Icon name="Check" size={20} /> Save medicine
      </button>
    </div>
  );
}
