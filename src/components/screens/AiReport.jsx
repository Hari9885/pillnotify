import { useState } from 'react';
import Icon from '../Icon';
import TopBar from '../TopBar';
import { useApp } from '../../context/AppContext';

export default function AiReport() {
  const { reportAnalyzed, setReportAnalyzed, setSelectedOrgan, nav } = useApp();
  const [thinking, setThinking] = useState(false);

  const start = () => {
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      setReportAnalyzed(true);
      setSelectedOrgan('pancreas');
    }, 1100);
  };

  const onReset = () => setReportAnalyzed(false);
  const onBack = () => nav('ai');

  return (
    <div className="screen-anim">
      <TopBar title={reportAnalyzed ? 'Report summary' : 'Upload a report'} onBack={onBack} eyebrow="Report analysis" cls="ai" />
      {!reportAnalyzed ? (
        <div style={{ marginTop: 16 }}>
          <p className="lead" style={{ marginBottom: 18 }}>We read the values and explain them simply. This is not a diagnosis.</p>
          <div
            className="card tap"
            onClick={start}
            style={{ borderStyle: 'dashed', borderColor: 'var(--ai)', background: 'var(--ai-tint)', justifyContent: 'center', flexDirection: 'column', padding: 28, textAlign: 'center' }}
          >
            <Icon name={thinking ? 'Loader' : 'FileUp'} size={40} color="var(--ai)" />
            <div className="t" style={{ marginTop: 10 }}>{thinking ? 'Reading your report…' : 'Tap to upload a lab report'}</div>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 16 }}>
          <div className="banner ai">
            <Icon name="Sparkles" size={20} color="var(--ai)" />
            <p><b>Summary:</b> blood sugar markers elevated, vitamin D low, cholesterol and hemoglobin in range.</p>
          </div>
          <div className="card">
            <div className="icon ai"><Icon name="FlaskConical" size={24} /></div>
            <div className="meta">
              <div className="t">Extracted values</div>
              <div className="s">Fasting Glucose 138 · HbA1c 7.2% · LDL 96 · Vitamin D 18</div>
            </div>
          </div>
          <div className="banner viz" style={{ marginTop: 12 }}>
            <Icon name="PersonStanding" size={20} color="var(--viz)" />
            <p>Strongest organ tie is <b>pancreas</b>, with kidneys secondary.</p>
          </div>
          <button className="btn ai" style={{ marginTop: 12 }} onClick={() => nav('body-viz')}>
            <Icon name="PersonStanding" size={20} /> Open body map
          </button>
          <button className="btn secondary" style={{ marginTop: 12 }} onClick={onReset}>
            <Icon name="RotateCcw" size={20} /> Analyze another
          </button>
        </div>
      )}
    </div>
  );
}
