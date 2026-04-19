import { useState } from 'react';
import { ArrowLeft, Globe2, ShieldCheck, Sparkles } from 'lucide-react';
import { useAppContext } from '../lib/app-context';
import WalletHome from '../components/wallet/WalletHome';
import WalletFinancing from '../components/wallet/WalletFinancing';

const copy = {
  en: {
    back: 'Back to Website',
    title: 'NestPay Wallet',
    subtitle: 'A responsive web app for normal users to browse, pay, transfer, and request financing.',
    wallet: 'Wallet',
    financing: 'Financing',
    cards: [
      ['Responsive user app', 'This surface now behaves like a customer product instead of a business-side demo.'],
      ['Arabic and English', 'Users can switch language directly from the top bar.'],
      ['Digital financing flow', 'The financing journey now includes a real downloadable e-contract step.'],
    ],
  },
  ar: {
    back: 'العودة إلى الموقع',
    title: 'محفظة NestPay',
    subtitle: 'تجربة ويب متجاوبة للمستخدم العادي لتصفح الحساب والدفع والتحويل وطلب التمويل.',
    wallet: 'المحفظة',
    financing: 'التمويل',
    cards: [
      ['تجربة مستخدم متجاوبة', 'هذه الواجهة أصبحت منتجا للمستخدم النهائي وليست عرضا داخل لوحة الأعمال.'],
      ['العربية والإنجليزية', 'يمكن للمستخدم تبديل اللغة مباشرة من الشريط العلوي.'],
      ['تمويل وعقد رقمي', 'مسار التمويل يتضمن الآن خطوة فعلية لتنزيل العقد الرقمي.'],
    ],
  },
} as const;

export default function WalletWebAppPage() {
  const { setAppView, language, setLanguage } = useAppContext();
  const [screen, setScreen] = useState<'home' | 'financing'>('home');
  const t = copy[language];
  const isArabic = language === 'ar';

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(207,255,51,0.10),transparent_20%),linear-gradient(180deg,#101010_0%,#181818_100%)] px-4 py-4 text-[color:var(--text)] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 rounded-[28px] border border-[color:var(--line)] bg-[rgba(17,17,17,0.92)] px-5 py-4 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button onClick={() => setAppView('website')} className="mb-3 inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] px-3 py-2 text-sm text-white/80">
              <ArrowLeft size={14} />
              {t.back}
            </button>
            <h1 className="text-3xl font-bold">{t.title}</h1>
            <p className="mt-1 max-w-2xl text-sm text-[color:var(--muted)]">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-[color:var(--line)] p-1">
              <button onClick={() => setLanguage('en')} className={`rounded-xl px-3 py-1.5 text-sm font-semibold ${language === 'en' ? 'bg-[color:var(--lime)] text-black' : 'text-white/70'}`}>EN</button>
              <button onClick={() => setLanguage('ar')} className={`rounded-xl px-3 py-1.5 text-sm font-semibold ${language === 'ar' ? 'bg-[color:var(--lime)] text-black' : 'text-white/70'}`}>AR</button>
            </div>
            <button onClick={() => setScreen('home')} className={`rounded-2xl px-4 py-2 text-sm font-semibold ${screen === 'home' ? 'bg-[color:var(--lime)] text-black' : 'border border-[color:var(--line)] text-white/80'}`}>{t.wallet}</button>
            <button onClick={() => setScreen('financing')} className={`rounded-2xl px-4 py-2 text-sm font-semibold ${screen === 'financing' ? 'bg-[color:var(--lime)] text-black' : 'border border-[color:var(--line)] text-white/80'}`}>{t.financing}</button>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
          <div className="overflow-hidden rounded-[34px] border border-white/10 bg-white shadow-2xl shadow-black/30">
            {screen === 'home' ? <WalletHome onFinancing={() => setScreen('financing')} /> : <WalletFinancing onBack={() => setScreen('home')} />}
          </div>

          <div className="space-y-4">
            {[
              { icon: Globe2, title: t.cards[0][0], body: t.cards[0][1] },
              { icon: ShieldCheck, title: t.cards[1][0], body: t.cards[1][1] },
              { icon: Sparkles, title: t.cards[2][0], body: t.cards[2][1] },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="app-card rounded-[24px] p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[color:var(--lime-soft)] text-[color:var(--lime)]">
                  <Icon size={18} />
                </div>
                <p className="mt-4 text-lg font-semibold">{title}</p>
                <p className="mt-2 text-sm text-[color:var(--muted)]">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
