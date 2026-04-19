import { ArrowUpRight, Zap } from 'lucide-react';
import { useAppContext } from '../../lib/app-context';

export default function BillingCard() {
  const { plan, setActivePage, showToast, language } = useAppContext();
  const t = language === 'ar'
    ? { title: 'الاشتراك والفوترة', active: 'نشط', current: 'الخطة الحالية', month: '/ شهر', next: 'الفاتورة القادمة', used: 'الاستخدام', manage: 'إدارة الخطة' }
    : { title: 'Subscription & Billing', active: 'Active', current: 'Current Plan', month: '/ month', next: 'Next billing', used: 'API Calls Used', manage: 'Manage Plan' };
  const used = 14382;
  const limit = plan === 'Starter' ? 10000 : plan === 'Pro' ? 50000 : 120000;
  const pct = Math.min((used / limit) * 100, 100);

  return (
    <div className="app-card rounded-[28px] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.title}</h3>
        <span className="rounded-full bg-[color:var(--lime-soft)] px-2 py-0.5 text-xs font-semibold text-[color:var(--lime)]">{t.active}</span>
      </div>

      <div className="mb-4 rounded-[24px] border border-[color:var(--line)] bg-black/30 p-4">
        <div className="mb-1 flex items-start justify-between">
          <p className="text-xs text-[color:var(--muted)]">{t.current}</p>
          <Zap size={14} className="text-[color:var(--lime)]" />
        </div>
        <p className="text-lg font-bold text-[color:var(--text)]">{plan}</p>
        <p className="text-sm font-semibold text-[color:var(--lime)]">{plan === 'Starter' ? '500 DT' : plan === 'Pro' ? '2,000 DT' : 'Custom'} {t.month}</p>
        <div className="mt-3 flex items-center justify-between border-t border-[color:var(--line)] pt-3">
          <p className="text-xs text-[color:var(--muted)]">{t.next}</p>
          <p className="text-xs font-medium text-[color:var(--text)]">May 1, 2025</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="mb-1.5 flex items-center justify-between">
          <p className="text-xs text-[color:var(--muted)]">{t.used}</p>
          <p className="text-xs font-semibold text-[color:var(--text)]">
            {used.toLocaleString()} <span className="font-normal text-[color:var(--muted)]">/ {limit.toLocaleString()}</span>
          </p>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/5">
          <div className="h-full rounded-full bg-[color:var(--lime)] transition-all" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-1 text-[10px] text-[color:var(--muted)]">{pct.toFixed(1)}% of monthly limit used</p>
      </div>

      <button
        onClick={() => {
          setActivePage('billing');
          showToast(language === 'ar' ? 'تم فتح الفوترة' : 'Billing details opened');
        }}
        className="w-full rounded-2xl bg-[color:var(--lime)] py-2.5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5"
      >
        <span className="inline-flex items-center gap-2">
          <ArrowUpRight size={15} />
          {t.manage}
        </span>
      </button>
    </div>
  );
}
