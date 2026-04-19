import { CreditCard, Download, CheckCircle2, Zap, Star, Building2 } from 'lucide-react';
import { useAppContext } from '../lib/app-context';

const invoices = [
  { id: 'INV-2025-04', date: 'Apr 1, 2025', amount: 2000, status: 'paid', period: 'April 2025' },
  { id: 'INV-2025-03', date: 'Mar 1, 2025', amount: 2000, status: 'paid', period: 'March 2025' },
  { id: 'INV-2025-02', date: 'Feb 1, 2025', amount: 2000, status: 'paid', period: 'February 2025' },
  { id: 'INV-2025-01', date: 'Jan 1, 2025', amount: 1200, status: 'paid', period: 'January 2025' },
];

export default function BillingPage() {
  const { plan, setPlan, showToast, language } = useAppContext();
  const t = language === 'ar'
    ? { title: 'الفوترة', subtitle: 'إدارة الخطط وطريقة الدفع والفواتير بشكل تفاعلي.', currentPlan: 'الخطة الحالية', activePlan: 'الخطة النشطة', switchPlan: 'تغيير الخطة', contact: 'تواصل مع المبيعات', paymentMethod: 'طريقة الدفع', update: 'تحديث', nextCharge: 'الخصم القادم', usage: 'الاستخدام هذا الشهر', invoiceHistory: 'سجل الفواتير', paid: 'مدفوعة', pdf: 'PDF' }
    : { title: 'Billing', subtitle: 'Plan upgrades, payment details, and invoice downloads are now interactive.', currentPlan: 'Current Plan', activePlan: 'Active Plan', switchPlan: 'Switch Plan', contact: 'Contact Sales', paymentMethod: 'Payment Method', update: 'Update', nextCharge: 'Next charge', usage: 'Usage This Month', invoiceHistory: 'Invoice History', paid: 'Paid', pdf: 'PDF' };

  const plans = [
    { name: 'Starter', price: '500 DT', calls: '10,000', icon: Zap, features: ['10,000 API calls/mo', 'Basic scoring engine', 'Email support', '2 team members'] },
    { name: 'Pro', price: '2,000 DT', calls: '50,000', icon: Star, features: ['50,000 API calls/mo', 'Advanced AI scoring', 'Priority support', '10 team members', 'E-contract generation', 'IP whitelisting'] },
    { name: 'Enterprise', price: 'Custom', calls: 'Unlimited', icon: Building2, features: ['Unlimited API calls', 'Custom model training', 'Dedicated account manager', 'SLA guarantee', 'On-premise option', 'Custom integrations'] },
  ] as const;

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[color:var(--text)]">{t.title}</h1>
        <p className="mt-1 text-sm text-[color:var(--muted)]">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {plans.map((item) => {
          const Icon = item.icon;
          const current = plan === item.name;
          return (
            <div key={item.name} className={`app-card relative rounded-[28px] p-5 ${current ? 'lime-glow' : ''}`}>
              {current && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-[color:var(--lime)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-black">{t.currentPlan}</span>
                </div>
              )}
              <div className="mb-4 flex items-center gap-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-2xl ${current ? 'bg-[color:var(--lime-soft)] text-[color:var(--lime)]' : 'bg-white/10 text-white/70'}`}>
                  <Icon size={17} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[color:var(--text)]">{item.name}</p>
                  <p className="text-xs text-[color:var(--muted)]">{item.calls} calls/mo</p>
                </div>
              </div>
              <p className="mb-4 text-2xl font-bold text-[color:var(--text)]">
                {item.price}
                {item.price !== 'Custom' && <span className="text-xs font-normal text-[color:var(--muted)]"> /month</span>}
              </p>
              <ul className="mb-5 space-y-2">
                {item.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-white/80">
                    <CheckCircle2 size={12} className="flex-shrink-0 text-[color:var(--lime)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => {
                  if (!current) {
                    setPlan(item.name);
                    showToast(language === 'ar' ? `تم اختيار خطة ${item.name}` : `${item.name} plan selected`);
                  }
                }}
                className={`w-full rounded-2xl py-2.5 text-sm font-semibold ${current ? 'bg-white/10 text-white/50' : 'bg-[color:var(--lime)] text-black'}`}
              >
                {current ? t.activePlan : item.price === 'Custom' ? t.contact : t.switchPlan}
              </button>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="app-card rounded-[28px] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.paymentMethod}</h3>
            <button onClick={() => showToast(language === 'ar' ? 'تعديل وسيلة الدفع لاحقا' : 'Payment method editor coming next')} className="text-xs font-semibold text-[color:var(--lime)]">{t.update}</button>
          </div>
          <div className="flex items-center gap-4 rounded-[22px] border border-[color:var(--line)] bg-black/20 p-4">
            <div className="flex h-8 w-12 items-center justify-center rounded-md bg-white text-black">
              <CreditCard size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[color:var(--text)]">Visa ending in 4821</p>
              <p className="text-xs text-[color:var(--muted)]">Expires 08/2027</p>
            </div>
            <div className="ml-auto">
              <span className="rounded-full bg-[color:var(--lime-soft)] px-2 py-0.5 text-xs font-semibold text-[color:var(--lime)]">Default</span>
            </div>
          </div>
          <p className="mt-3 text-xs text-[color:var(--muted)]">{t.nextCharge}: <span className="font-medium text-[color:var(--text)]">2,000 DT on May 1, 2025</span></p>
        </div>

        <div className="app-card rounded-[28px] p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.usage}</h3>
            <span className="text-xs text-[color:var(--muted)]">April 2025</span>
          </div>
          <div className="space-y-3">
            {[
              { label: 'API Calls', used: 14382, limit: plan === 'Starter' ? 10000 : plan === 'Pro' ? 50000 : 120000 },
              { label: 'Scoring Requests', used: 1204, limit: 5000 },
              { label: 'Accounts Created', used: 387, limit: 1000 },
            ].map(({ label, used, limit }) => {
              const pct = Math.min((used / limit) * 100, 100);
              return (
                <div key={label}>
                  <div className="mb-1 flex items-center justify-between">
                    <p className="text-xs text-white/80">{label}</p>
                    <p className="text-xs text-[color:var(--muted)]">{used.toLocaleString()} / {limit.toLocaleString()}</p>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                    <div className="h-full rounded-full bg-[color:var(--lime)]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="app-card overflow-hidden rounded-[28px]">
        <div className="border-b border-[color:var(--line)] px-5 py-4">
          <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.invoiceHistory}</h3>
        </div>
        <table className="w-full">
          <thead>
            <tr className="bg-white/[0.02]">
              {['Invoice', 'Period', 'Date', 'Amount', 'Status', ''].map((h) => (
                <th key={h} className="px-5 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--line)]">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-white/[0.02]">
                <td className="px-5 py-3.5"><code className="text-xs text-white/70">{inv.id}</code></td>
                <td className="px-5 py-3.5"><span className="text-sm text-[color:var(--text)]">{inv.period}</span></td>
                <td className="px-5 py-3.5"><span className="text-xs text-[color:var(--muted)]">{inv.date}</span></td>
                <td className="px-5 py-3.5"><span className="text-sm font-semibold text-[color:var(--text)]">{inv.amount.toLocaleString()} DT</span></td>
                <td className="px-5 py-3.5"><span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[color:var(--lime)]"><CheckCircle2 size={11} /> {t.paid}</span></td>
                <td className="px-5 py-3.5">
                  <button onClick={() => showToast(language === 'ar' ? `تم تنزيل ${inv.id}` : `${inv.id} downloaded`)} className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-[color:var(--lime)]">
                    <Download size={12} />
                    {t.pdf}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
