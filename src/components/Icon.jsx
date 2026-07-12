import * as icons from 'lucide-react';

// Usage: <Icon name="Pill" size={24} color="var(--brand)" />
// lucide-react uses PascalCase names (Pill, HeartPulse, ShieldCheck)
export default function Icon({ name, size = 22, color, ...rest }) {
  const Cmp = icons[name] || icons.Circle;
  return <Cmp size={size} color={color} {...rest} />;
}
