import { useState } from 'react';
import { Users, DollarSign, Activity } from 'lucide-react';
import StatCard, { Sparkline, ScoreGauge } from '../components/dashboard/StatCard';
import ApiActivityTable from '../components/dashboard/ApiActivityTable';
import BillingCard from '../components/dashboard/BillingCard';
import QuickLinks from '../components/dashboard/QuickLinks';
import { useAppContext } from '../lib/app-context';

const copy = {
  en: {
    title: 'Control your money, cleanly.',
    subtitle: 'A cleaner command center inspired by the charcoal, lime, and crisp monochrome direction you shared.',
    ranges: ['Last 24 hours', 'Last 7 days', 'Last 30 days'],
    apiCalls: 'API Calls Today',
    tracking: 'Tracking window',
    activeAccounts: 'Active Accounts',
    monthGrowth: '+12% this month',
    revenue: 'Revenue Processed',
    thisMonth: 'this month',
    avgScore: 'Avg Score Generated',
    assessments: 'across 1,204 assessments',
    volume: 'API Volume - Last 7 Days',
    callsPerDay: 'Calls per day',
    uptime: 'Uptime',
    latency: 'Avg Latency',
    errorRate: 'Error Rate',
    last30: 'Last 30 days',
    p95: 'P95 response time',
    last24: 'Last 24 hours',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  ar: {
    title: 'تحكم في أموالك بوضوح.',
    subtitle: 'لوحة تشغيل أنظف تجمع الأداء والتشغيل والمنتجات الرقمية في مكان واحد.',
    ranges: ['آخر 24 ساعة', 'آخر 7 أيام', 'آخر 30 يوما'],
    apiCalls: 'استدعاءات الواجهة اليوم',
    tracking: 'فترة التتبع',
    activeAccounts: 'الحسابات النشطة',
    monthGrowth: '+12% هذا الشهر',
    revenue: 'القيمة المعالجة',
    thisMonth: 'هذا الشهر',
    avgScore: 'متوسط التقييم',
    assessments: 'عبر 1,204 تقييمات',
    volume: 'حجم الواجهة - آخر 7 أيام',
    callsPerDay: 'الطلبات يوميا',
    uptime: 'الجاهزية',
    latency: 'متوسط التأخير',
    errorRate: 'معدل الأخطاء',
    last30: 'آخر 30 يوما',
    p95: 'زمن الاستجابة P95',
    last24: 'آخر 24 ساعة',
    days: ['الإث', 'الثل', 'الأر', 'الخم', 'الجم', 'السب', 'الأحد'],
  },
};

export default function DashboardPage() {
  const { language } = useAppContext();
  const t = copy[language];
  const [range, setRange] = useState(t.ranges[0]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[color:var(--text)]">{t.title}</h1>
          <p className="mt-1 text-sm text-[color:var(--muted)]">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2 text-xs text-[color:var(--text)] focus:outline-none"
          >
            {t.ranges.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard title={t.apiCalls} value="14,382" subtitle={`${t.tracking}: ${range}`} visual={<Sparkline />} />
        <StatCard title={t.activeAccounts} value="3,241" badge={t.monthGrowth} visual={<Users size={28} className="text-white/20" />} />
        <StatCard title={t.revenue} value="847,500 DT" subtitle={t.thisMonth} visual={<DollarSign size={28} className="text-white/20" />} />
        <StatCard title={t.avgScore} value="73/100" subtitle={t.assessments} visual={<ScoreGauge score={73} />} />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div className="col-span-2 space-y-4">
          <ApiActivityTable />

          <div className="app-card rounded-[28px] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.volume}</h3>
              <span className="text-xs text-[color:var(--muted)]">{t.callsPerDay}</span>
            </div>
            <div className="flex h-24 items-end gap-2">
              {[8200, 11400, 9800, 13600, 12100, 15800, 14382].map((v, i) => {
                const max = 16000;
                const h = Math.round((v / max) * 96);
                const isToday = i === 6;
                return (
                  <div key={v} className="flex flex-1 flex-col items-center gap-1">
                    <div className={`w-full rounded-t-2xl ${isToday ? 'bg-[color:var(--lime)]' : 'bg-white/10'}`} style={{ height: `${h}px` }} />
                    <span className="text-[9px] text-[color:var(--muted)]">{t.days[i]}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <BillingCard />
          <QuickLinks />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: t.uptime, value: '99.98%', sub: t.last30, color: 'text-[color:var(--lime)]' },
          { label: t.latency, value: '187ms', sub: t.p95, color: 'text-violet-300' },
          { label: t.errorRate, value: '0.02%', sub: t.last24, color: 'text-amber-300' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="app-card flex items-center gap-4 rounded-[24px] p-4">
            <Activity size={20} className="flex-shrink-0 text-white/20" />
            <div>
              <p className="text-xs text-[color:var(--muted)]">{label}</p>
              <p className={`text-lg font-bold ${color}`}>{value}</p>
              <p className="text-[10px] text-[color:var(--muted)]">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
