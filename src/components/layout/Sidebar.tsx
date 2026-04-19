import {
  LayoutDashboard,
  Key,
  BookOpen,
  ArrowLeftRight,
  Brain,
  CreditCard,
  Settings,
  Circle,
  LucideIcon,
  ArrowLeft,
} from 'lucide-react';
import { PageId } from '../../lib/types';
import { useAppContext } from '../../lib/app-context';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const navItems: { id: PageId; label: { en: string; ar: string }; icon: LucideIcon }[] = [
  { id: 'dashboard', label: { en: 'Dashboard', ar: 'لوحة التحكم' }, icon: LayoutDashboard },
  { id: 'api-keys', label: { en: 'API Keys', ar: 'مفاتيح الواجهة' }, icon: Key },
  { id: 'documentation', label: { en: 'Documentation', ar: 'التوثيق' }, icon: BookOpen },
  { id: 'transactions', label: { en: 'Transactions', ar: 'المعاملات' }, icon: ArrowLeftRight },
  { id: 'scoring-engine', label: { en: 'Scoring Engine', ar: 'محرك التقييم' }, icon: Brain },
  { id: 'billing', label: { en: 'Billing', ar: 'الفوترة' }, icon: CreditCard },
  { id: 'settings', label: { en: 'Settings', ar: 'الإعدادات' }, icon: Settings },
];

const copy = {
  en: {
    infra: 'Infrastructure',
    menu: 'Main Menu',
    back: 'Back To Website',
    plan: 'Pro Plan',
  },
  ar: {
    infra: 'البنية الرقمية',
    menu: 'القائمة الرئيسية',
    back: 'العودة إلى الموقع',
    plan: 'الخطة الاحترافية',
  },
};

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  const { setAppView, language } = useAppContext();
  const t = copy[language];

  return (
    <aside className="fixed left-0 top-0 z-30 flex h-full w-64 select-none flex-col border-r border-[color:var(--line)] bg-[rgba(10,10,10,0.96)] backdrop-blur-xl">
      <div className="border-b border-[color:var(--line)] px-6 pb-5 pt-7">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center gap-3 group"
        >
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-[color:var(--lime)]">
            <span className="text-lg font-black leading-none text-black">N</span>
          </div>
          <div>
            <span className="text-lg font-bold leading-tight tracking-tight text-[color:var(--text)]">NexaPay</span>
            <p className="text-[10px] font-medium uppercase leading-tight tracking-[0.35em] text-[color:var(--muted)]">{t.infra}</p>
          </div>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-5">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.35em] text-[color:var(--muted)]">{t.menu}</p>
        <ul className="space-y-0.5">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = activePage === id;
            return (
              <li key={id}>
                <button
                  onClick={() => onNavigate(id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'border border-[rgba(207,255,51,0.2)] bg-[color:var(--lime-soft)] text-[color:var(--lime)]'
                      : 'text-white/60 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={16} className="flex-shrink-0" />
                  {label[language]}
                  {isActive && (
                    <div className="ml-auto h-1.5 w-1.5 rounded-full bg-[color:var(--lime)]" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-[color:var(--line)] px-4 pb-5 pt-4">
        <button
          onClick={() => setAppView('website')}
          className="mb-3 flex w-full items-center justify-center gap-2 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2 text-xs font-semibold text-white/80 transition-colors hover:text-white"
        >
          <ArrowLeft size={14} />
          {t.back}
        </button>
        <div className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-3">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[color:var(--lime)]">
            <span className="text-xs font-black text-black">EB</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-xs font-semibold text-[color:var(--text)]">EasyBank</p>
            <p className="truncate text-[10px] text-[color:var(--muted)]">{t.plan}</p>
          </div>
          <div className="flex items-center gap-1">
            <Circle size={7} className="fill-[color:var(--lime)] text-[color:var(--lime)]" />
          </div>
        </div>
      </div>
    </aside>
  );
}
