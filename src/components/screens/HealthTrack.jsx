import Icon from '../Icon';
import Sparkline from '../Sparkline';
import { VITALS } from '../../data';

export default function HealthTrack() {
  return (
    <div className="screen-anim">
      <div style={{ marginTop: 12 }} className="eyebrow">Health tracking</div>
      <h2 className="title">Vitals</h2>
      <p className="lead">Daily, weekly, and monthly trends across six metrics.</p>

      <div className="stat-grid">
        {VITALS.map(v => (
          <div key={v.k} className="stat">
            <div className="top">
              <div className="ic" style={{ background: `color-mix(in oklch, ${v.color} 14%, var(--surface-2))` }}>
                <Icon name={v.icon} size={20} color={v.color} />
              </div>
              <span className={"trend " + v.trend}>{v.trendTxt}</span>
            </div>
            <div className="val">{v.val}<small>{v.unit}</small></div>
            <div className="lbl">{v.lbl}</div>
            <Sparkline pts={v.spark} color={v.color} />
          </div>
        ))}
      </div>

      <div className="banner warn">
        <Icon name="Info" size={20} color="var(--warn)" />
        <p>Tracking only, not diagnosis. Share trends with your doctor.</p>
      </div>
      <button className="btn"><Icon name="Plus" size={20} /> Log a reading</button>
    </div>
  );
}
