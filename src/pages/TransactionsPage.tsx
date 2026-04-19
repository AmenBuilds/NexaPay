import { useMemo, useState } from 'react';
import { Search, Filter, Download, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useAppContext } from '../lib/app-context';

const categoryColors: Record<string, string> = {
  Salary: 'bg-[color:var(--lime-soft)] text-[color:var(--lime)]',
  Grocery: 'bg-orange-400/10 text-orange-200',
  Transfer: 'bg-blue-400/10 text-blue-200',
  Telecom: 'bg-violet-400/10 text-violet-200',
  Utility: 'bg-amber-400/10 text-amber-200',
  Refund: 'bg-cyan-400/10 text-cyan-200',
};

export default function TransactionsPage() {
  const { transactions, showToast, language } = useAppContext();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | 'completed' | 'pending'>('all');
  const t = language === 'ar'
    ? { title: 'المعاملات', subtitle: 'كل النشاط القادم من لوحة الأعمال ومحفظة العميل يظهر هنا.', filter: 'تصفية', export: 'تصدير CSV', totalDebits: 'إجمالي السحب', totalCredits: 'إجمالي الإيداع', net: 'الصافي', current: 'في النتائج الحالية', history: 'سجل المعاملات', search: 'ابحث في المعاملات...', all: 'كل الحالات', completed: 'مكتملة', pending: 'معلقة', showing: 'عدد النتائج', csv: 'تم تنزيل ملف CSV' }
    : { title: 'Transactions', subtitle: 'Live activity across the business console and the customer wallet now rolls up here.', filter: 'Filter', export: 'Export CSV', totalDebits: 'Total Debits', totalCredits: 'Total Credits', net: 'Net Flow', current: 'Current result set', history: 'Transaction History', search: 'Search transactions...', all: 'All statuses', completed: 'Completed', pending: 'Pending', showing: 'Showing', csv: 'CSV export downloaded' };

  const filtered = useMemo(() => transactions.filter((t) => {
    const matchesQuery = [t.id, t.desc, t.category].some((value) => value.toLowerCase().includes(query.toLowerCase()));
    const matchesStatus = status === 'all' || t.status === status;
    return matchesQuery && matchesStatus;
  }), [transactions, query, status]);

  const totals = useMemo(() => filtered.reduce((acc, item) => {
    if (item.type === 'credit') acc.credits += item.amount;
    if (item.type === 'debit') acc.debits += item.amount;
    return acc;
  }, { credits: 0, debits: 0 }), [filtered]);

  const exportCsv = () => {
    const rows = [
      ['id', 'description', 'category', 'date', 'time', 'status', 'amount'],
      ...filtered.map((t) => [t.id, t.desc, t.category, t.date, t.time, t.status, `${t.type === 'credit' ? '+' : '-'}${t.amount}`]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nexapay-transactions.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast(t.csv);
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[color:var(--text)]">{t.title}</h1>
          <p className="mt-1 text-sm text-[color:var(--muted)]">{t.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2 text-sm text-white">
            <Filter size={14} />
            {t.filter}
          </button>
          <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--lime)] px-3 py-2 text-sm font-medium text-black">
            <Download size={14} />
            {t.export}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: t.totalDebits, value: `${totals.debits.toLocaleString()} DT`, sub: t.current, color: 'text-red-300' },
          { label: t.totalCredits, value: `${totals.credits.toLocaleString()} DT`, sub: t.current, color: 'text-[color:var(--lime)]' },
          { label: t.net, value: `${(totals.credits - totals.debits).toLocaleString()} DT`, sub: t.current, color: 'text-blue-200' },
        ].map(({ label, value, sub, color }) => (
          <div key={label} className="app-card rounded-[24px] px-5 py-4">
            <p className="text-xs text-[color:var(--muted)]">{label}</p>
            <p className={`mt-1 text-xl font-bold ${color}`}>{value}</p>
            <p className="text-[10px] text-[color:var(--muted)]">{sub}</p>
          </div>
        ))}
      </div>

      <div className="app-card overflow-hidden rounded-[28px]">
        <div className="flex items-center justify-between border-b border-[color:var(--line)] px-5 py-4">
          <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.history}</h3>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search}
                className="w-56 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] py-2 pl-8 pr-3 text-xs text-white focus:outline-none"
              />
            </div>
            <select value={status} onChange={(e) => setStatus(e.target.value as 'all' | 'completed' | 'pending')} className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2 text-xs text-white focus:outline-none">
              <option value="all">{t.all}</option>
              <option value="completed">{t.completed}</option>
              <option value="pending">{t.pending}</option>
            </select>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="bg-white/[0.02]">
              {['Transaction ID', 'Description', 'Account', 'Date', 'Amount', 'Category', 'Status'].map((h) => (
                <th key={h} className="px-4 py-3 text-left text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--line)]">
            {filtered.map((t) => (
              <tr key={t.id} className="transition-colors hover:bg-white/[0.02]">
                <td className="px-4 py-3.5"><code className="text-xs text-white/70">{t.id}</code></td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className={`flex h-7 w-7 items-center justify-center rounded-full ${t.type === 'credit' ? 'bg-[color:var(--lime-soft)]' : 'bg-red-500/10'}`}>
                      {t.type === 'credit' ? <ArrowDownLeft size={13} className="text-[color:var(--lime)]" /> : <ArrowUpRight size={13} className="text-red-300" />}
                    </div>
                    <span className="text-sm font-medium text-[color:var(--text)]">{t.desc}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5"><span className="text-xs font-mono text-[color:var(--muted)]">{t.account}</span></td>
                <td className="px-4 py-3.5">
                  <p className="text-xs text-white/80">{t.date}</p>
                  <p className="text-[10px] text-[color:var(--muted)]">{t.time}</p>
                </td>
                <td className="px-4 py-3.5">
                  <span className={`text-sm font-bold ${t.type === 'credit' ? 'text-[color:var(--lime)]' : 'text-red-300'}`}>
                    {t.type === 'credit' ? '+' : '-'}{t.amount.toLocaleString()} DT
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${categoryColors[t.category] || 'bg-white/10 text-white'}`}>{t.category}</span>
                </td>
                <td className="px-4 py-3.5">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${t.status === 'completed' ? 'bg-[color:var(--lime-soft)] text-[color:var(--lime)]' : 'bg-amber-300/10 text-amber-200'}`}>{t.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex items-center justify-between border-t border-[color:var(--line)] px-5 py-3">
          <p className="text-xs text-[color:var(--muted)]">{t.showing}: {filtered.length}</p>
          <div className="flex items-center gap-1">
            {[1, 2, 3].map((p) => (
              <button key={p} className={`h-7 w-7 rounded-md text-xs ${p === 1 ? 'bg-[color:var(--lime)] font-semibold text-black' : 'text-white/70 hover:bg-white/5'}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
