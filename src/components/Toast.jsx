import Icon from './Icon';

export default function Toast({ msg }) {
  return (
    <div className={"toast" + (msg ? " show" : "")}>
      <Icon name="CheckCircle2" size={18} color="var(--ok)" />
      <span>{msg}</span>
    </div>
  );
}
