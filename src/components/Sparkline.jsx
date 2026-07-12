export default function Sparkline({ pts, color }) {
  const w = 120, h = 34, p = 3;
  const min = Math.min(...pts), max = Math.max(...pts), range = (max - min) || 1;
  const step = (w - p * 2) / (pts.length - 1);
  const coords = pts.map((v, i) => [p + i * step, h - p - ((v - min) / range) * (h - p * 2)]);
  const line = coords.map((c, i) => (i ? 'L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1)).join(' ');
  const area = line + ` L${coords.at(-1)[0].toFixed(1)} ${h} L${coords[0][0].toFixed(1)} ${h} Z`;
  return (
    <svg className="spark" viewBox={`0 0 ${w} ${h}`}>
      <path d={area} fill={color} opacity="0.1" />
      <path d={line} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={coords.at(-1)[0].toFixed(1)} cy={coords.at(-1)[1].toFixed(1)} r="3" fill={color} />
    </svg>
  );
}
