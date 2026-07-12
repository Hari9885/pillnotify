import { useState } from 'react';
import Icon from '../Icon';
import TopBar from '../TopBar';
import { useApp } from '../../context/AppContext';
import { DRUG_INFO } from '../../data';

export default function AiAssistant() {
  const { nav } = useApp();
  const [thread, setThread] = useState([]);

  const ask = (k) => {
    const info = DRUG_INFO[k];
    const name = k[0].toUpperCase() + k.slice(1);
    setThread(t => [...t, { name, info }]);
  };

  return (
    <div className="screen-anim">
      <TopBar title="Ask about a medicine" onBack={() => nav('ai')} eyebrow="Medicine assistant" cls="ai" />
      <p className="lead" style={{ margin: '6px 0 14px' }}>Tap a medicine to learn what it does, when to take it, and common effects.</p>
      <div className="chips" style={{ marginBottom: 14 }}>
        {Object.keys(DRUG_INFO).map(k => (
          <button key={k} className="chip" onClick={() => ask(k)}>
            {k[0].toUpperCase() + k.slice(1)}
          </button>
        ))}
      </div>
      {thread.map((m, i) => (
        <div key={i} className="banner ai">
          <Icon name="MessageCircleQuestion" size={20} color="var(--ai)" />
          <p>
            <b>{m.name}</b>: {m.info.uses}<br /><br />
            <b>When:</b> {m.info.timing}<br />
            <b>Common:</b> {m.info.common}
          </p>
        </div>
      ))}
      <div className="banner warn">
        <Icon name="ShieldAlert" size={20} color="var(--warn)" />
        <p>General drug information only, not personal medical advice.</p>
      </div>
    </div>
  );
}
