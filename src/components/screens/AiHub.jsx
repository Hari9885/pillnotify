import Icon from '../Icon';
import { useApp } from '../../context/AppContext';

export default function AiHub({ medCount }) {
  const { nav } = useApp();

  const items = [
    { s: 'ai-report', icon: 'FileScan', t: 'Analyze a report', d: 'Upload a PDF or image, get a plain-language summary' },
    { s: 'ai-interactions', icon: 'GitCompare', t: 'Check drug interactions', d: medCount ? `Across your ${medCount} tracked medicines` : 'Add medicines to run a check' },
    { s: 'ai-assistant', icon: 'MessageCircleQuestion', t: 'Medicine assistant', d: 'What it does, when to take it, common effects' },
    { s: 'body-viz', icon: 'PersonStanding', t: 'Clinical body map', d: 'See which organ ties strongest to the report' }
  ];

  return (
    <div className="screen-anim">
      <div style={{ margin: '12px 0 12px' }}>
        <span className="eyebrow ai">Health AI</span>
        <h2 className="title">Understand your health</h2>
      </div>
      <div className="hero ai">
        <span className="pill"><Icon name="Sparkles" size={14} /> educational only</span>
        <h3>Health AI</h3>
        <p>Reports, interaction checks, medicine explainers, and a report-ranked body map.</p>
      </div>
      <div className="stack">
        {items.map(it => (
          <button key={it.s} className="card tap" onClick={() => nav(it.s)}>
            <div className="icon ai"><Icon name={it.icon} size={24} /></div>
            <div className="meta">
              <div className="t">{it.t}</div>
              <div className="s">{it.d}</div>
            </div>
            <Icon name="ChevronRight" size={18} color="var(--ink-faint)" />
          </button>
        ))}
      </div>
      <div className="banner warn">
        <Icon name="ShieldAlert" size={20} color="var(--warn)" />
        <p>PillNotify AI is educational only. It does not diagnose or replace your doctor.</p>
      </div>
    </div>
  );
}
