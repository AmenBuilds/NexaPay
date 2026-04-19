import { Bell, Search, CheckCircle2, ChevronDown } from 'lucide-react';
import { PageId } from '../../lib/types';
import { useAppContext } from '../../lib/app-context';

const pageTitles = {
  en: {
    dashboard: 'Dashboard',
    'api-keys': 'API Keys',
    documentation: 'Documentation',
    transactions: 'Transactions',
    'scoring-engine': 'Scoring Engine',
    billing: 'Billing',
    settings: 'Settings',
  },
  ar: {
    dashboard: 'لوحة التحكم',
    'api-keys': 'مفاتيح الواجهة',
    documentation: 'التوثيق',
    transactions: 'المعاملات',
    'scoring-engine': 'محرك التقييم',
    billing: 'الفوترة',
    settings: 'الإعدادات',
  },
} satisfies Record<'en' | 'ar', Record<PageId, string>>;

const copy = {
  en: {
    search: 'Search endpoints, transactions...',
    brand: 'NestPay',
    status: 'API Status: All Systems Operational',
    notifications: 'Notifications',
    markAllRead: 'Mark all read',
  },
  ar: {
    search: 'ابحث في الواجهات والمعاملات...',
    brand: 'NestPay',
    status: 'حالة الواجهة: جميع الأنظمة تعمل',
    notifications: 'الإشعارات',
    markAllRead: 'تحديد الكل كمقروء',
  },
};

interface NavbarProps {
  activePage: PageId;
}

export default function Navbar({ activePage }: NavbarProps) {
  const { searchQuery, setSearchQuery, notifications, unreadCount, markAllNotificationsRead, language } = useAppContext();
  const t = copy[language];

  return (
    <header className="fixed top-0 left-64 right-0 h-16 border-b border-[color:var(--line)] bg-[rgba(17,17,17,0.92)] backdrop-blur-xl flex items-center px-8 z-20">
      <div className="flex-1 flex items-center gap-4">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted)]" />
          <input
            type="text"
            placeholder={t.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-72 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] pl-8 pr-4 py-2 text-sm text-[color:var(--text)] placeholder:text-[color:var(--muted)] focus:outline-none focus:border-[color:var(--lime)] transition-all"
          />
        </div>

        <nav className="text-sm text-[color:var(--muted)] flex items-center gap-1.5">
          <span>{t.brand}</span>
          <ChevronDown size={12} className="text-[color:var(--line-strong)]" />
          <span className="font-medium text-[color:var(--text)]">{pageTitles[language][activePage]}</span>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5 rounded-full border border-[rgba(207,255,51,0.2)] bg-[color:var(--lime-soft)] px-3 py-1.5">
          <CheckCircle2 size={12} className="text-[color:var(--lime)]" />
          <span className="text-xs font-semibold text-[color:var(--lime)] whitespace-nowrap">{t.status}</span>
        </div>

        <details className="relative">
          <summary className="relative list-none cursor-pointer rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-2 transition-colors hover:border-[color:var(--line-strong)]">
            <Bell size={18} className="text-[color:var(--text)]" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[color:var(--lime)] px-1 text-[9px] font-bold text-black">
                {unreadCount}
              </span>
            )}
          </summary>
          <div className="absolute right-0 mt-3 w-80 rounded-3xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 shadow-2xl shadow-black/30">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-[color:var(--text)]">{t.notifications}</p>
              <button onClick={markAllNotificationsRead} className="text-xs font-semibold text-[color:var(--lime)]">
                {t.markAllRead}
              </button>
            </div>
            <div className="space-y-2">
              {notifications.map((item) => (
                <div key={item.id} className={`rounded-2xl border px-3 py-2 ${item.read ? 'border-[color:var(--line)] bg-black/10' : 'border-[rgba(207,255,51,0.18)] bg-[color:var(--lime-soft)]'}`}>
                  <p className="text-sm font-semibold text-[color:var(--text)]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[color:var(--muted)]">{item.detail}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[color:var(--muted)]">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
        </details>

        <div className="flex items-center gap-2 border-l border-[color:var(--line)] pl-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--lime)]">
            <span className="text-[10px] font-black text-black">EB</span>
          </div>
          <span className="text-sm font-medium text-[color:var(--text)]">EasyBank</span>
        </div>
      </div>
    </header>
  );
}
