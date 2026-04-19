import { useMemo, useState } from 'react';
import { BookOpen, Code2, Zap, Shield, ExternalLink, Terminal, Copy } from 'lucide-react';
import { useAppContext } from '../lib/app-context';

const endpoints = [
  { method: 'POST', path: '/account/create', desc: 'Create a new virtual account', tag: 'Accounts' },
  { method: 'GET', path: '/account/{id}/balance', desc: 'Retrieve account balance', tag: 'Accounts' },
  { method: 'POST', path: '/wallet/transfer', desc: 'Initiate a wallet-to-wallet transfer', tag: 'Payments' },
  { method: 'POST', path: '/payment/initiate', desc: 'Create a new payment request', tag: 'Payments' },
  { method: 'POST', path: '/score', desc: 'Generate AI credit score from transactions', tag: 'Scoring' },
  { method: 'GET', path: '/score/{id}', desc: 'Retrieve a previously generated score', tag: 'Scoring' },
  { method: 'POST', path: '/contract/generate', desc: 'Generate a signed e-contract PDF', tag: 'Contracts' },
  { method: 'GET', path: '/transactions/list', desc: 'List transactions with filters', tag: 'Transactions' },
];

const methodColors: Record<string, string> = {
  POST: 'bg-[color:var(--lime-soft)] text-[color:var(--lime)]',
  GET: 'bg-white/10 text-white',
};

export default function DocumentationPage() {
  const { showToast, setActivePage, setAppView, language } = useAppContext();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = endpoints[selectedIndex];
  const t = language === 'ar'
    ? { title: 'التوثيق', subtitle: 'تصفح النقاط وطلبات المثال والانتقال إلى المحفظة يعمل معا.', full: 'المرجع الكامل', refresh: 'تم تحديث لوحة المرجع', quick: 'بداية سريعة', api: 'مرجع الواجهة', security: 'الأمان', guides: 'الأدلة', wallet: 'استعراض محفظة العميل', endpoints: 'النقاط البرمجية', base: 'رابط الأساس', selected: 'النقطة المحددة', copied: 'تم نسخ الطلب', copy: 'نسخ الطلب', sdks: 'الحزم المتاحة' }
    : { title: 'Documentation', subtitle: 'Endpoint browsing, sample requests, and wallet jump-offs now work together.', full: 'Full Reference', refresh: 'Local reference panel refreshed', quick: 'Quick Start', api: 'API Reference', security: 'Security', guides: 'Guides', wallet: 'Walk through the customer wallet', endpoints: 'API Endpoints', base: 'Base URL', selected: 'Selected endpoint', copied: 'Request copied', copy: 'Copy request', sdks: 'SDKs Available' };
  const requestSnippet = useMemo(() => `curl -X ${selected.method} \\
  https://api.nexapay.tn/v1${selected.path.replace('{id}', 'acc_4821')} \\
  -H "Authorization: Bearer nst_live_sk_..." \\
  -H "Content-Type: application/json"`, [selected]);

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[color:var(--text)]">{t.title}</h1>
          <p className="mt-1 text-sm text-[color:var(--muted)]">{t.subtitle}</p>
        </div>
        <button onClick={() => showToast(t.refresh)} className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2 text-sm text-white">
          <ExternalLink size={14} />
          {t.full}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: Zap, title: t.quick, desc: '5-minute integration guide', onClick: () => setSelectedIndex(0) },
          { icon: Code2, title: t.api, desc: 'Complete endpoint docs', onClick: () => setSelectedIndex(4) },
          { icon: Shield, title: t.security, desc: 'Auth & best practices', onClick: () => setActivePage('api-keys') },
          { icon: BookOpen, title: t.guides, desc: t.wallet, onClick: () => setAppView('wallet') },
        ].map(({ icon: Icon, title, desc, onClick }) => (
          <button key={title} onClick={onClick} className="app-card rounded-[24px] p-4 text-left transition-all hover:-translate-y-0.5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-[color:var(--lime-soft)] text-[color:var(--lime)]">
              <Icon size={17} />
            </div>
            <p className="text-sm font-semibold text-[color:var(--text)]">{title}</p>
            <p className="mt-0.5 text-xs text-[color:var(--muted)]">{desc}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-3 app-card overflow-hidden rounded-[28px]">
          <div className="border-b border-[color:var(--line)] px-5 py-4">
            <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.endpoints}</h3>
            <p className="mt-0.5 text-xs text-[color:var(--muted)]">{t.base}: <code className="text-[color:var(--lime)]">https://api.nexapay.tn/v1</code></p>
          </div>
          <div className="divide-y divide-[color:var(--line)]">
            {endpoints.map((e, i) => (
              <button key={e.path} onClick={() => setSelectedIndex(i)} className={`flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors ${selectedIndex === i ? 'bg-[color:var(--lime-soft)]' : 'hover:bg-white/[0.02]'}`}>
                <span className={`w-12 flex-shrink-0 rounded-full px-1.5 py-0.5 text-center text-[10px] font-bold ${methodColors[e.method]}`}>{e.method}</span>
                <code className="flex-1 text-xs text-[color:var(--text)]">{e.path}</code>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white">{e.tag}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-2 space-y-4">
          <div className="app-card rounded-[28px] overflow-hidden">
            <div className="flex items-center gap-2 border-b border-[color:var(--line)] px-4 py-3">
              <Terminal size={13} className="text-[color:var(--lime)]" />
              <span className="text-xs text-[color:var(--muted)]">{t.selected}</span>
            </div>
            <div className="px-4 py-4">
              <p className="text-sm font-semibold text-[color:var(--text)]">{selected.path}</p>
              <p className="mt-1 text-xs text-[color:var(--muted)]">{selected.desc}</p>
              <pre className="mt-4 overflow-x-auto rounded-[20px] border border-[color:var(--line)] bg-black/20 px-4 py-3 text-xs text-white/80">{requestSnippet}</pre>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(requestSnippet).catch(() => undefined);
                  showToast(t.copied);
                }}
                className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-[color:var(--lime)] px-3 py-2 text-xs font-semibold text-black"
              >
                <Copy size={12} />
                {t.copy}
              </button>
            </div>
          </div>

          <div className="app-card rounded-[28px] p-4">
            <p className="text-xs font-semibold text-[color:var(--text)]">{t.sdks}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['JavaScript', 'Python', 'PHP', 'Java', 'Go'].map((lang) => (
                <span key={lang} className="rounded-full border border-[color:var(--line)] bg-black/20 px-2.5 py-1 text-xs text-white/80">{lang}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
