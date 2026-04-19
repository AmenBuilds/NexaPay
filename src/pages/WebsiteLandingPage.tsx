import { ArrowRight, Building2, ShieldCheck, Brain, Wallet, CheckCircle2, ChevronRight } from 'lucide-react';
import { useAppContext } from '../lib/app-context';

const copy = {
  en: {
    infra: 'Finance Infrastructure',
    walletApp: 'Wallet Web App',
    businessConsole: 'Business Console',
    audience: 'For banks, fintechs, and lenders',
    heroTitle: "Your bank already has the products. NestPay gives them a digital life overnight.",
    heroBody: "Right now your bank has accounts, cards, and financing options. But to offer them digitally, with a modern experience, you normally need years of technology work. With NestPay, you connect once and launch the experience fast while we handle the plumbing invisibly in the background.",
    explore: 'Explore Business Platform',
    openWallet: 'Open Wallet Experience',
    metrics: [
      ['Overnight', 'to launch a digital layer'],
      ['Seconds', 'for AI financing decisions'],
      ['Phone-first', 'contracts and wallet journeys'],
    ],
    capabilitiesTitle: 'What businesses can offer without building it all themselves',
    capabilities: [
      { icon: Building2, title: 'Instant digital accounts', desc: 'Open accounts without branch visits, paper forms, or slow back-office handoffs.' },
      { icon: Wallet, title: 'A customer wallet on the phone', desc: 'Give customers a modern wallet interface they can browse and use from any device.' },
      { icon: Brain, title: 'AI-powered financing decisions', desc: 'Move from weeks of manual review to near-instant financing eligibility decisions.' },
      { icon: ShieldCheck, title: 'Digital contracts on mobile', desc: 'Generate and sign financing contracts directly on the phone without printing.' },
    ],
    cards: [
      {
        title: 'Business dashboard',
        copy: 'Operations, billing, scoring, API keys, and transaction oversight for institutions and internal teams.',
      },
      {
        title: 'Consumer wallet web app',
        copy: 'A responsive user-facing wallet experience for transfers, bill pay, financing, and account visibility.',
      },
      {
        title: 'Digital e-contracts',
        copy: 'Generate downloadable financing agreements directly from the scoring and financing flow.',
      },
    ],
    serviceLabel: 'Service overview',
    serviceTitle: 'What a curious bank should understand first',
    serviceList: [
      'Instant digital account opening with no branch visit',
      'A wallet customers use directly on their phone',
      'AI-powered financing decisions in seconds',
      'Digital contracts signed on the phone',
      'NestPay runs the technology plumbing in the background',
    ],
    nextLabel: 'Suggested next steps',
    nextSteps: [
      'See the platform in business mode',
      'Try the customer wallet web app',
      'Inspect scoring and e-contract flow',
    ],
    trust: 'Your bank focuses on financial products, relationships, and trust. NestPay handles the invisible technology layer.',
    exploreLabel: 'Explore',
  },
  ar: {
    infra: 'بنية مالية رقمية',
    walletApp: 'محفظة الويب',
    businessConsole: 'لوحة الأعمال',
    audience: 'للبنوك وشركات التقنية المالية وجهات التمويل',
    heroTitle: 'البنك عنده المنتجات بالفعل. NestPay يعطيها حياة رقمية بسرعة.',
    heroBody: 'البنك اليوم عنده حسابات وبطاقات وخيارات تمويل. لكن تقديمها رقميا بتجربة حديثة يحتاج عادة سنوات من البناء التقني. مع NestPay كل ما عليكم هو الربط معنا، ومن ثم نُطلق التجربة بسرعة بينما نهتم نحن بكل البنية التقنية في الخلفية.',
    explore: 'استكشف منصة الأعمال',
    openWallet: 'افتح تجربة المحفظة',
    metrics: [
      ['خلال ليلة', 'لإطلاق طبقة رقمية جديدة'],
      ['ثوانٍ', 'لاتخاذ قرار التمويل بالذكاء الاصطناعي'],
      ['من الهاتف', 'للعقود والمحفظة الرقمية'],
    ],
    capabilitiesTitle: 'ما الذي يمكن للبنك تقديمه دون بناء كل شيء من الصفر',
    capabilities: [
      { icon: Building2, title: 'فتح حسابات رقمية فوري', desc: 'فتح الحساب من دون زيارة الفرع أو أوراق أو تأخير تشغيلي.' },
      { icon: Wallet, title: 'محفظة يستخدمها العميل على الهاتف', desc: 'واجهة حديثة يستطيع العميل استخدامها من أي جهاز بشكل مباشر.' },
      { icon: Brain, title: 'قرارات تمويل بالذكاء الاصطناعي', desc: 'الانتقال من أسابيع من المراجعة اليدوية إلى قرار سريع جدا.' },
      { icon: ShieldCheck, title: 'عقود رقمية على الهاتف', desc: 'إنشاء وتوقيع عقود التمويل على الهاتف دون طباعة أو زيارة الفرع.' },
    ],
    cards: [
      {
        title: 'لوحة أعمال',
        copy: 'إدارة العمليات والفوترة والتقييم ومفاتيح الواجهة البرمجية ومتابعة المعاملات.',
      },
      {
        title: 'محفظة ويب للمستخدم',
        copy: 'تجربة مستخدم متجاوبة للتحويلات والدفع والتمويل والاطلاع على الحساب.',
      },
      {
        title: 'عقود رقمية',
        copy: 'إنشاء عقد تمويل قابل للتنزيل مباشرة من مسار التقييم والتمويل.',
      },
    ],
    serviceLabel: 'نظرة على الخدمة',
    serviceTitle: 'ما الذي يجب أن يفهمه البنك المهتم أولا',
    serviceList: [
      'فتح حساب رقمي فوري دون زيارة الفرع',
      'محفظة يستخدمها العميل مباشرة على الهاتف',
      'قرارات تمويل بالذكاء الاصطناعي خلال ثوان',
      'عقود رقمية تُوقّع على الهاتف',
      'NestPay يدير البنية التقنية في الخلفية',
    ],
    nextLabel: 'الخطوات التالية',
    nextSteps: [
      'شاهد المنصة في وضع الأعمال',
      'جرّب محفظة العميل على الويب',
      'استكشف مسار التقييم والعقد الرقمي',
    ],
    trust: 'البنك يركز على المنتجات المالية والعلاقة مع العميل والثقة. NestPay يتولى الطبقة التقنية غير المرئية.',
    exploreLabel: 'استكشف',
  },
} as const;

export default function WebsiteLandingPage() {
  const { setAppView, setActivePage, language, setLanguage } = useAppContext();
  const t = copy[language];
  const isArabic = language === 'ar';

  return (
    <div dir={isArabic ? 'rtl' : 'ltr'} className="min-h-screen bg-transparent text-[color:var(--text)]">
      <header className="sticky top-0 z-20 border-b border-[color:var(--line)] bg-[rgba(17,17,17,0.92)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[color:var(--lime)] text-lg font-black text-black">N</div>
            <div>
              <p className="text-lg font-bold">NestPay</p>
              <p className="text-[10px] uppercase tracking-[0.3em] text-[color:var(--muted)]">{t.infra}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl border border-[color:var(--line)] p-1">
              <button onClick={() => setLanguage('en')} className={`rounded-xl px-3 py-1.5 text-sm font-semibold ${language === 'en' ? 'bg-[color:var(--lime)] text-black' : 'text-white/70'}`}>EN</button>
              <button onClick={() => setLanguage('ar')} className={`rounded-xl px-3 py-1.5 text-sm font-semibold ${language === 'ar' ? 'bg-[color:var(--lime)] text-black' : 'text-white/70'}`}>AR</button>
            </div>
            <button onClick={() => setAppView('wallet')} className="rounded-2xl border border-[color:var(--line)] px-4 py-2 text-sm font-medium text-white/80">{t.walletApp}</button>
            <button onClick={() => { setAppView('business'); setActivePage('dashboard'); }} className="rounded-2xl bg-[color:var(--lime)] px-4 py-2 text-sm font-semibold text-black">{t.businessConsole}</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <section className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="rounded-full bg-[color:var(--lime-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--lime)]">{t.audience}</span>
            <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">{t.heroTitle}</h1>
            <p className="mt-5 max-w-2xl text-lg text-[color:var(--muted)]">{t.heroBody}</p>
            <p className="mt-5 max-w-2xl text-base text-white/80">{t.trust}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => { setAppView('business'); setActivePage('dashboard'); }} className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--lime)] px-5 py-3 font-semibold text-black">
                {t.explore}
                <ArrowRight size={16} />
              </button>
              <button onClick={() => setAppView('wallet')} className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] px-5 py-3 font-semibold text-white">
                {t.openWallet}
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
              {t.metrics.map(([value, label]) => (
                <div key={label} className="rounded-[24px] border border-[color:var(--line)] bg-black/20 p-4">
                  <p className="text-2xl font-bold text-[color:var(--lime)]">{value}</p>
                  <p className="mt-1 text-xs text-[color:var(--muted)]">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card rounded-[36px] p-6">
            <div className="rounded-[28px] bg-black/30 p-5">
              <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted)]">{t.exploreLabel}</p>
              <p className="mt-3 text-2xl font-bold">{t.capabilitiesTitle}</p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {t.capabilities.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-[28px] border border-[color:var(--line)] bg-[color:var(--panel)] p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--lime-soft)] text-[color:var(--lime)]">
                    <Icon size={18} />
                  </div>
                  <p className="mt-4 text-lg font-semibold">{title}</p>
                  <p className="mt-2 text-sm text-[color:var(--muted)]">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-3">
          {t.cards.map((item, index) => (
            <button
              key={item.title}
              onClick={() => {
                if (index === 0) {
                  setAppView('business');
                  setActivePage('dashboard');
                } else if (index === 1) {
                  setAppView('wallet');
                } else {
                  setAppView('business');
                  setActivePage('scoring-engine');
                }
              }}
              className="app-card rounded-[30px] p-6 text-left transition-all hover:-translate-y-1"
            >
              <p className="text-xl font-bold">{item.title}</p>
              <p className="mt-3 text-sm text-[color:var(--muted)]">{item.copy}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--lime)]">
                {t.exploreLabel}
                <ArrowRight size={15} />
              </span>
            </button>
          ))}
        </section>

        <section className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[color:var(--lime)]">{t.serviceLabel}</p>
            <h2 className="mt-3 text-3xl font-bold">{t.serviceTitle}</h2>
            <div className="mt-6 space-y-4">
              {t.serviceList.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[color:var(--lime)]" />
                  <span className="text-base text-white/85">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="app-card rounded-[32px] p-6">
            <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted)]">{t.nextLabel}</p>
            <div className="mt-5 space-y-4">
              {t.nextSteps.map((label, index) => (
                <button
                  key={label}
                  onClick={() => {
                    if (index === 0) {
                      setAppView('business');
                      setActivePage('dashboard');
                    } else if (index === 1) {
                      setAppView('wallet');
                    } else {
                      setAppView('business');
                      setActivePage('scoring-engine');
                    }
                  }}
                  className="flex w-full items-center justify-between rounded-[24px] border border-[color:var(--line)] bg-black/20 px-4 py-4 text-left"
                >
                  <span className="font-medium">{label}</span>
                  <ChevronRight size={16} className="text-[color:var(--lime)]" />
                </button>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
