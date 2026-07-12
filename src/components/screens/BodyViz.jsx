import { useEffect, useRef } from 'react';
import Icon from '../Icon';
import TopBar from '../TopBar';
import { useApp } from '../../context/AppContext';
import { ORGANS } from '../../data';

export default function BodyViz() {
  const { reportAnalyzed, selectedOrgan, setSelectedOrgan, bodyView, setBodyView, bodyAngle, setBodyAngle, nav } = useApp();
  const dragRef = useRef(null);
  const drag = useRef({ on: false, x: 0, a: 0 });
  const highlighted = ['pancreas', 'kidneys'];
  const rot = bodyView === 'left' ? -26 : bodyView === 'right' ? 26 : bodyAngle;

  useEffect(() => {
    const fig = dragRef.current;
    if (!fig) return;
    const down = e => { drag.current = { on: true, x: e.clientX, a: bodyAngle }; fig.setPointerCapture(e.pointerId); };
    const move = e => { if (!drag.current.on || bodyView !== 'front') return; setBodyAngle(Math.max(-34, Math.min(34, drag.current.a + (e.clientX - drag.current.x) * 0.22))); };
    const up = () => { drag.current.on = false; };
    fig.addEventListener('pointerdown', down);
    fig.addEventListener('pointermove', move);
    fig.addEventListener('pointerup', up);
    return () => { fig.removeEventListener('pointerdown', down); fig.removeEventListener('pointermove', move); fig.removeEventListener('pointerup', up); };
  }, [bodyAngle, bodyView, setBodyAngle]);

  if (!reportAnalyzed) {
    return (
      <div className="screen-anim">
        <TopBar title="Clinical body map" onBack={() => nav('ai')} eyebrow="Body map" cls="viz" />
        <div className="hero viz" style={{ marginTop: 16 }}>
          <span className="pill"><Icon name="PersonStanding" size={14} /> waiting for report</span>
          <h3>No report analyzed</h3>
          <p>Analyze a report first, then the map ranks organ relevance.</p>
        </div>
        <button className="btn ai" onClick={() => nav('ai-report')}><Icon name="FileScan" size={20} /> Analyze a report</button>
      </div>
    );
  }

  const organ = ORGANS[selectedOrgan] || ORGANS.pancreas;
  const focus = selectedOrgan === 'pancreas'
    ? ['Highest signal', '2 markers point here']
    : selectedOrgan === 'kidneys'
      ? ['Secondary signal', '1 marker loosely relates']
      : ['Reference anatomy', 'No flagged marker'];

  const organCls = (name) =>
    "organ o-" + name +
    (highlighted.length && !highlighted.includes(name) ? " dim" : "") +
    (selectedOrgan === name ? " sel" : "");

  return (
    <div className="screen-anim">
      <TopBar title="Clinical body map" onBack={() => nav('ai')} eyebrow="Body map" cls="viz" />
      <div className="hero viz" style={{ marginTop: 14 }}>
        <span className="pill"><Icon name="Sparkles" size={14} /> report-driven</span>
        <h3>{organ.title}</h3>
        <p>{focus[0]} · {focus[1]}</p>
      </div>

      <div className="view-switch">
        {['front', 'left', 'right'].map(v => (
          <button key={v} className={bodyView === v ? 'sel' : ''} onClick={() => { setBodyView(v); if (v !== 'front') setBodyAngle(0); }}>
            {v[0].toUpperCase() + v.slice(1)}
          </button>
        ))}
      </div>

      <div className="body-stage">
        <div className="figure" ref={dragRef} style={{ transform: `rotateX(3deg) rotateY(${rot}deg)`, cursor: 'grab' }}>
          <div className="segment seg-head" />
          <div className="segment seg-torso" />
          <div className="segment seg-pelvis" />
          <div className="segment seg-arm-l" />
          <div className="segment seg-arm-r" />
          <div className="segment seg-leg-l" />
          <div className="segment seg-leg-r" />

          <div className={organCls('brain')} onClick={() => setSelectedOrgan('brain')}>
            <svg viewBox="0 0 42 32"><path d="M12 9c0-4 3-7 7-7 2 0 4 1 5 3 1-1 3-2 5-2 4 0 7 3 7 7 0 2-1 4-2 5 1 1 2 3 2 5 0 4-3 7-7 7-2 0-4-1-5-2-2 2-4 3-7 3-5 0-8-3-8-8 0-1 0-2 1-3-2-1-3-4-3-6 0-5 4-9 8-9 1 0 3 0 4 1" fill="currentColor" /></svg>
          </div>
          <div className={organCls('lungs')} onClick={() => setSelectedOrgan('lungs')}>
            <svg viewBox="0 0 66 58"><path d="M30 4v20c0 4-2 7-5 9-8 5-11 11-12 21-7-1-11-8-11-19 0-16 10-29 22-31 2 0 4 0 6 0Z" fill="currentColor" /><path d="M36 4v20c0 4 2 7 5 9 8 5 11 11 12 21 7-1 11-8 11-19 0-16-10-29-22-31-2 0-4 0-6 0Z" fill="currentColor" /></svg>
          </div>
          <div className={organCls('heart')} onClick={() => setSelectedOrgan('heart')}>
            <svg viewBox="0 0 26 30"><path d="M13 28C8 21 2 17 2 10a6 6 0 0 1 11-3 6 6 0 0 1 11 3c0 7-6 11-11 18Z" fill="currentColor" /></svg>
          </div>
          <div className={organCls('kidneys')} onClick={() => setSelectedOrgan('kidneys')}>
            <svg viewBox="0 0 64 34"><path d="M18 2c-8 0-13 7-13 15 0 9 6 15 13 15 5 0 9-4 9-10V10c0-5-4-8-9-8Z" fill="currentColor" /><path d="M46 2c8 0 13 7 13 15 0 9-6 15-13 15-5 0-9-4-9-10V10c0-5 4-8 9-8Z" fill="currentColor" /></svg>
          </div>
          <div className={organCls('pancreas')} onClick={() => setSelectedOrgan('pancreas')}>
            <svg viewBox="0 0 52 14"><path d="M2 8c4-5 9-7 18-7 8 0 15 2 20 4 6 2 10 3 12 7-4 2-7 2-12 2H14C6 14 2 13 2 8Z" fill="currentColor" /></svg>
          </div>
        </div>
      </div>

      <div className="info-card">
        <div className="h"><Icon name="Info" size={20} color="var(--viz)" /> {organ.title}</div>
        <p>{organ.summary}</p>
        <div className="banner viz" style={{ margin: '12px 0 0' }}>
          <Icon name="Link" size={20} color="var(--viz)" />
          <p>{organ.link}</p>
        </div>
        <div className="chip-row">
          {['pancreas', 'kidneys', 'heart', 'brain'].map(o => (
            <button key={o} onClick={() => setSelectedOrgan(o)}>{ORGANS[o].title}</button>
          ))}
        </div>
      </div>

      <div className="banner warn">
        <Icon name="ShieldAlert" size={20} color="var(--warn)" />
        <p>Educational simplified mapping, not a diagnosis.</p>
      </div>
    </div>
  );
}
