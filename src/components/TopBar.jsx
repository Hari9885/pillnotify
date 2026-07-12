import Icon from './Icon';

export default function TopBar({ title, onBack, eyebrow, cls }) {
  return (
    <div>
      <div className="topbar">
        <button className="back-btn" onClick={onBack}>
          <Icon name="ArrowLeft" size={20} />
        </button>
        <span className={"eyebrow " + (cls || '')}>{eyebrow}</span>
      </div>
      <h2 className="title">{title}</h2>
    </div>
  );
}
