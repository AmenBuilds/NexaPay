import { BookOpen, Key, Headphones as HeadphonesIcon } from 'lucide-react';
import { useAppContext } from '../../lib/app-context';
import { PageId } from '../../lib/types';

const links: { icon: typeof BookOpen; label: string; sub: string; page: PageId }[] = [
  { icon: BookOpen, label: 'View Docs', sub: 'API reference', page: 'documentation' },
  { icon: Key, label: 'Generate Key', sub: 'New API key', page: 'api-keys' },
  { icon: HeadphonesIcon, label: 'Support', sub: 'Account settings', page: 'settings' },
];

export default function QuickLinks() {
  const { setActivePage, showToast, language } = useAppContext();
  const t = language === 'ar'
    ? { title: 'روابط سريعة', jump: 'انتقال' }
    : { title: 'Quick Links', jump: 'Jump' };

  return (
    <div className="app-card rounded-[28px] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.title}</h3>
        <span className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted)]">{t.jump}</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {links.map(({ icon: Icon, label, sub, page }) => (
          <button
            key={label}
            onClick={() => {
              setActivePage(page);
              showToast(language === 'ar' ? `تم فتح ${label}` : `${label} opened`);
            }}
            className="group rounded-[22px] border border-[color:var(--line)] bg-black/20 p-3 text-left transition-all hover:border-[rgba(207,255,51,0.2)] hover:bg-[color:var(--lime-soft)]"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-[color:var(--lime)]">
              <Icon size={16} />
            </div>
            <p className="text-xs font-semibold text-[color:var(--text)] transition-colors group-hover:text-[color:var(--lime)]">{label}</p>
            <p className="mt-0.5 text-[10px] text-[color:var(--muted)]">{sub}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
