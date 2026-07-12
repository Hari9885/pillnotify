import Icon from '../Icon';
import TopBar from '../TopBar';
import { useApp } from '../../context/AppContext';
import { INTERACTIONS } from '../../data';

export default function AiInteractions({ meds }) {
  const { nav } = useApp();
  const onBack = () => nav('ai');

  const found = [];
  for (let i = 0; i < meds.length; i++) {
    for (let j = i + 1; j < meds.length; j++) {
      const n1 = meds[i].name.toLowerCase();
      const n2 = meds[j].name.toLowerCase();
      INTERACTIONS.forEach(r => {
        if ((n1.includes(r.a) || n2.includes(r.a)) && (n1.includes(r.b) || n2.includes(r.b))) {
          found.push({ pair: `${meds[i].name} + ${meds[j].name}`, note: r.note });
        }
      });
    }
  }

  return (
    <div className="screen-anim">
      <TopBar title="Drug interactions" onBack={onBack} eyebrow="Interaction checker" cls="ai" />
      {meds.length < 1 ? (
        <div className="banner ai" style={{ marginTop: 16 }}>
          <Icon name="GitCompare" size={20} color="var(--ai)" />
          <p>Add medicines in Today, then come back to check them.</p>
        </div>
      ) : (
        <div style={{ marginTop: 16 }}>
          <p className="lead" style={{ marginBottom: 14 }}>Checking your {meds.length} tracked medicines against a reference.</p>
          <div className="stack">
            {meds.map(m => (
              <div key={m.id} className="card">
                <div className="icon ai"><Icon name="Pill" size={24} /></div>
                <div className="meta">
                  <div className="t">{m.name}</div>
                  <div className="s">{m.dose}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="section-title"><h3>Results</h3><div className="line" /></div>
          {found.length ? (
            found.map((f, i) => (
              <div key={i} className="banner warn">
                <Icon name="AlertTriangle" size={20} color="var(--warn)" />
                <p><b>{f.pair}</b>: {f.note}</p>
              </div>
            ))
          ) : (
            <div className="banner ok">
              <Icon name="CheckCircle2" size={20} color="var(--ok)" />
              <p>No known interactions flagged. Not a guarantee, just a good sign.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
