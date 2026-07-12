import { useState } from 'react';
import Icon from '../Icon';
import { useApp } from '../../context/AppContext';

export default function Accessibility() {
  const { dark, setDark, large, setLarge } = useApp();
  const [lang, setLang] = useState('Tamil');

  const langs = [
    { n: 'அ', e: 'Tamil', s: 'தமிழ்' },
    { n: 'अ', e: 'Hindi', s: 'हिन्दी' },
    { n: 'অ', e: 'Bengali', s: 'বাংলা' },
    { n: 'అ', e: 'Telugu', s: 'తెలుగు' },
    { n: 'A', e: 'English', s: 'English' }
  ];

  return (
    <div className="screen-anim">
      <div style={{ marginTop: 12 }} className="eyebrow">Accessibility</div>
      <h2 className="title">Make it yours</h2>
      <p className="lead">Built for older eyes, many languages, and spoken reminders.</p>

      <div className="banner">
        <Icon name="Mic" size={20} color="var(--brand)" />
        <p><b>Voice reminders on.</b> "Anita, time for your 2pm blood pressure tablet."</p>
      </div>

      <div className="section-title"><h3>Display</h3><div className="line" /></div>

      <div className="card">
        <div className="icon"><Icon name="Type" size={22} /></div>
        <div className="meta">
          <div className="t">Large text</div>
          <div className="s">Bigger type across the app</div>
        </div>
        <div className={"toggle" + (large ? " on" : "")} onClick={() => setLarge(l => !l)} />
      </div>

      <div className="card">
        <div className="icon"><Icon name="Moon" size={22} /></div>
        <div className="meta">
          <div className="t">Dark mode</div>
          <div className="s">Softer at night</div>
        </div>
        <div className={"toggle" + (dark ? " on" : "")} onClick={() => setDark(d => !d)} />
      </div>

      <div className="section-title"><h3>Language</h3><div className="line" /></div>

      <div className="stack">
        {langs.map(l => (
          <div
            key={l.e}
            className="card tap"
            onClick={() => setLang(l.e)}
            style={lang === l.e ? { borderColor: 'var(--brand)', background: 'var(--brand-tint)' } : {}}
          >
            <div style={{ width: 44, fontFamily: 'Fraunces', fontSize: '1.3rem', fontWeight: 700, textAlign: 'center' }}>{l.n}</div>
            <div className="meta">
              <div className="t">{l.e}</div>
              <div className="s">{l.s}</div>
            </div>
            {lang === l.e && <Icon name="CheckCircle2" size={22} color="var(--brand)" />}
          </div>
        ))}
      </div>
    </div>
  );
}
