import { ReactNode } from 'react';
import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  badge?: string;
  badgeType?: 'green' | 'blue';
  visual?: ReactNode;
}

const Sparkline = () => {
  const points = [8, 14, 11, 18, 13, 20, 16, 24, 19, 28];
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min;
  const width = 80;
  const height = 28;
  const coords = points.map((p, i) => {
    const x = (i / (points.length - 1)) * width;
    const y = height - ((p - min) / range) * height;
    return `${x},${y}`;
  });
  const polyline = coords.join(' ');
  const areaPoints = `0,${height} ${polyline} ${width},${height}`;
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none">
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfff33" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#cfff33" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPoints} fill="url(#sg)" />
      <polyline points={polyline} stroke="#cfff33" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const ScoreGauge = ({ score }: { score: number }) => {
  const radius = 22;
  const circumference = Math.PI * radius;
  const progress = (score / 100) * circumference;
  return (
    <svg width="56" height="32" viewBox="0 0 56 32">
      <path d={`M 4 28 A ${radius} ${radius} 0 0 1 52 28`} fill="none" stroke="#313131" strokeWidth="5" strokeLinecap="round" />
      <path d={`M 4 28 A ${radius} ${radius} 0 0 1 52 28`} fill="none" stroke="#cfff33" strokeWidth="5" strokeLinecap="round" strokeDasharray={`${progress} ${circumference}`} />
      <text x="28" y="26" textAnchor="middle" fontSize="9" fontWeight="700" fill="#f5f5f5" fontFamily="Urbanist">
        {score}
      </text>
    </svg>
  );
};

export default function StatCard({ title, value, subtitle, badge, badgeType = 'green', visual }: StatCardProps) {
  return (
    <div className="app-card rounded-[28px] p-5 transition-all hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{title}</p>
          <p className="text-2xl font-bold leading-tight text-[color:var(--text)]">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-[color:var(--muted)]">{subtitle}</p>}
          {badge && (
            <div className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
              badgeType === 'green' ? 'bg-[color:var(--lime-soft)] text-[color:var(--lime)]' : 'bg-violet-500/10 text-violet-300'
            }`}>
              <TrendingUp size={10} />
              {badge}
            </div>
          )}
        </div>
        <div className="ml-3 flex-shrink-0">{visual}</div>
      </div>
    </div>
  );
}

export { Sparkline, ScoreGauge };
