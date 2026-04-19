import { Bell, Send, Download, Receipt, Clock, ArrowUpRight, Eye, EyeOff, CreditCard, BarChart3, User2, Home } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useAppContext } from '../../lib/app-context';

interface WalletHomeProps {
  onFinancing: () => void;
}

const copy = {
  en: {
    hello: 'Hello,',
    availableBalance: 'Available Balance',
    cardNumber: 'Card Number',
    expire: 'Expire',
    actions: { send: 'Send', receive: 'Receive', pay: 'Pay', history: 'History' },
    financingAvailable: 'Financing available',
    lowRisk: 'Score: 78/100 - Low risk',
    apply: 'Apply',
    recentTransactions: 'Recent Transactions',
    viewInsights: 'View insights',
    tabs: { home: 'Home', cards: 'Cards', stats: 'Stats', profile: 'Profile' },
    primaryCard: 'Primary Card',
    virtualCard: 'Virtual Card',
    onlinePurchases: 'Online Purchases',
    spendingBreakdown: 'Spending Breakdown',
    profile: 'Profile',
    name: 'Name',
    phone: 'Phone',
    kyc: 'KYC',
    verified: 'Verified',
    sent: '120 DT sent',
    received: '250 DT received',
    paid: 'Bill paid successfully',
  },
  ar: {
    hello: 'مرحبا،',
    availableBalance: 'الرصيد المتاح',
    cardNumber: 'رقم البطاقة',
    expire: 'الانتهاء',
    actions: { send: 'إرسال', receive: 'استلام', pay: 'دفع', history: 'السجل' },
    financingAvailable: 'تمويل متاح',
    lowRisk: 'النتيجة: 78/100 - مخاطر منخفضة',
    apply: 'اطلب الآن',
    recentTransactions: 'آخر المعاملات',
    viewInsights: 'عرض التحليلات',
    tabs: { home: 'الرئيسية', cards: 'البطاقات', stats: 'الإحصاءات', profile: 'الملف' },
    primaryCard: 'البطاقة الأساسية',
    virtualCard: 'بطاقة افتراضية',
    onlinePurchases: 'المشتريات عبر الإنترنت',
    spendingBreakdown: 'توزيع المصروفات',
    profile: 'الملف الشخصي',
    name: 'الاسم',
    phone: 'الهاتف',
    kyc: 'الهوية',
    verified: 'موثق',
    sent: 'تم إرسال 120 د.ت',
    received: 'تم استلام 250 د.ت',
    paid: 'تم دفع الفاتورة بنجاح',
  },
} as const;

export default function WalletHome({ onFinancing }: WalletHomeProps) {
  const { transactions, addTransaction, showToast, language } = useAppContext();
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [balance, setBalance] = useState(1240.5);
  const [tab, setTab] = useState<'home' | 'cards' | 'stats' | 'profile'>('home');
  const recentTransactions = useMemo(() => transactions.slice(0, 5), [transactions]);
  const t = copy[language];

  const walletActions = [
    { key: 'send', icon: Send, label: t.actions.send },
    { key: 'receive', icon: Download, label: t.actions.receive },
    { key: 'pay', icon: Receipt, label: t.actions.pay },
    { key: 'history', icon: Clock, label: t.actions.history },
  ] as const;

  const handleAction = (action: (typeof walletActions)[number]['key']) => {
    const map = {
      send: { amount: 120, type: 'debit' as const, desc: 'Transfer - Ahmed Ben Ali', category: 'Transfer', toast: t.sent },
      receive: { amount: 250, type: 'credit' as const, desc: 'Incoming transfer - Savings top-up', category: 'Transfer', toast: t.received },
      pay: { amount: 29, type: 'debit' as const, desc: 'Orange Tunisie - Mobile bill', category: 'Telecom', toast: t.paid },
      history: null,
    };
    const selected = map[action];
    if (!selected) {
      setTab('stats');
      return;
    }
    addTransaction({
      type: selected.type,
      amount: selected.amount,
      desc: selected.desc,
      account: '**** 4821',
      date: 'Apr 18, 2026',
      time: '20:30',
      status: 'completed',
      category: selected.category,
    });
    setBalance((current) => current + (selected.type === 'credit' ? selected.amount : -selected.amount));
    showToast(selected.toast);
  };

  return (
    <div className="flex h-full min-h-[760px] flex-col bg-[#f4f4f2] text-[#151515]">
      <div className="bg-[#121212] px-5 pb-5 pt-5 text-white">
        <div className="mb-1 flex items-center justify-between">
          <div>
            <p className="text-[11px] text-white/50">{t.hello}</p>
            <p className="text-base font-bold">Yasmine</p>
          </div>
          <button className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
            <Bell size={15} className="text-white" />
            <span className="absolute right-0 top-0 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[color:var(--lime)] text-[8px] font-bold text-black">2</span>
          </button>
        </div>
      </div>

      <div className="-mt-3 mx-4 rounded-[28px] bg-[linear-gradient(135deg,#111_0%,#222_50%,#3a3a3a_100%)] px-5 py-4 text-white shadow-xl">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-[0.28em] text-white/50">{t.availableBalance}</p>
          <button onClick={() => setBalanceVisible((current) => !current)}>
            {balanceVisible ? <Eye size={13} className="text-white/40" /> : <EyeOff size={13} className="text-white/40" />}
          </button>
        </div>
        <p className="mb-3 text-3xl font-black">
          {balanceVisible ? `${balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT` : '**** **'}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <p className="mb-0.5 text-[9px] uppercase tracking-[0.2em] text-white/30">{t.cardNumber}</p>
            <p className="text-xs font-mono text-white/70">**** **** **** 4821</p>
          </div>
          <div className="text-right">
            <p className="mb-0.5 text-[9px] uppercase tracking-[0.2em] text-white/30">{t.expire}</p>
            <p className="text-xs font-mono text-white/70">08/27</p>
          </div>
        </div>
      </div>

      <div className="mx-4 mt-4 grid grid-cols-4 gap-2">
        {walletActions.map(({ key, icon: Icon, label }) => (
          <button key={key} onClick={() => handleAction(key)} className="flex flex-col items-center gap-1.5">
            <div className={`flex h-11 w-11 items-center justify-center rounded-2xl shadow-sm ${key === 'receive' ? 'bg-[color:var(--lime)] text-black' : 'bg-white text-[#121212]'}`}>
              <Icon size={17} />
            </div>
            <span className="text-[9px] font-semibold text-[#696969]">{label}</span>
          </button>
        ))}
      </div>

      <div className="mx-4 mt-5 flex items-center justify-between rounded-[22px] border border-[#dfe4d4] bg-[rgba(207,255,51,0.24)] p-3">
        <div>
          <p className="text-xs font-bold text-[#4c5f00]">{t.financingAvailable}</p>
          <p className="text-[10px] text-[#656565]">{t.lowRisk}</p>
        </div>
        <button onClick={onFinancing} className="inline-flex items-center gap-1 rounded-xl bg-[#121212] px-3 py-1.5 text-[10px] font-bold text-white">
          {t.apply}
          <ArrowUpRight size={11} />
        </button>
      </div>

      <div className="mx-4 mt-4 flex-1">
        {tab === 'home' && (
          <>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold text-[#151515]">{t.recentTransactions}</p>
              <button onClick={() => setTab('stats')} className="text-[10px] font-semibold text-[#4c5f00]">{t.viewInsights}</button>
            </div>
            <div className="space-y-2.5">
              {recentTransactions.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-[20px] bg-white px-3 py-2.5 shadow-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2f2f2] text-sm font-bold text-[#151515]">{item.desc.slice(0, 1)}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#151515]">{item.desc}</p>
                    <p className="truncate text-[9px] text-[#7a7a7a]">{item.category}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs font-bold ${item.type === 'credit' ? 'text-[#4c5f00]' : 'text-[#151515]'}`}>{item.type === 'credit' ? '+' : '-'}{item.amount} DT</p>
                    <p className="text-[9px] text-[#7a7a7a]">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'cards' && (
          <div className="space-y-3">
            <div className="rounded-[24px] bg-[#121212] p-4 text-white">
              <p className="text-xs uppercase tracking-[0.25em] text-white/40">{t.primaryCard}</p>
              <p className="mt-4 text-lg font-bold">NestPay Black</p>
              <p className="mt-2 font-mono text-sm text-white/70">4821 * 08/27</p>
            </div>
            <div className="rounded-[24px] bg-[#d9d9d9] p-4 text-[#151515]">
              <p className="text-xs uppercase tracking-[0.25em] text-[#656565]">{t.virtualCard}</p>
              <p className="mt-4 text-lg font-bold">{t.onlinePurchases}</p>
              <p className="mt-2 font-mono text-sm text-[#656565]">9143 * 02/28</p>
            </div>
          </div>
        )}

        {tab === 'stats' && (
          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            <p className="text-xs font-bold text-[#151515]">{t.spendingBreakdown}</p>
            <div className="mt-4 space-y-3">
              {[
                { label: 'Transfers', value: '38%', width: '38%' },
                { label: 'Utilities', value: '27%', width: '27%' },
                { label: 'Groceries', value: '21%', width: '21%' },
                { label: 'Telecom', value: '14%', width: '14%' },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-1 flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-[#151515]">{item.label}</span>
                    <span className="text-[#777]">{item.value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#efefef]">
                    <div className="h-full rounded-full bg-[color:var(--lime)]" style={{ width: item.width }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'profile' && (
          <div className="rounded-[24px] bg-white p-4 shadow-sm">
            <p className="text-sm font-bold text-[#151515]">{t.profile}</p>
            <div className="mt-4 space-y-3 text-sm text-[#555]">
              <div className="flex items-center justify-between"><span>{t.name}</span><span className="font-medium text-[#151515]">Yasmine Trabelsi</span></div>
              <div className="flex items-center justify-between"><span>{t.phone}</span><span className="font-medium text-[#151515]">+216 55 123 456</span></div>
              <div className="flex items-center justify-between"><span>{t.kyc}</span><span className="font-medium text-[#4c5f00]">{t.verified}</span></div>
            </div>
          </div>
        )}
      </div>

      <div className="mx-4 mb-3 mt-3 flex h-16 items-center justify-around rounded-[24px] border border-[#e5e5e5] bg-white px-2">
        {[
          { icon: Home, label: t.tabs.home, key: 'home' as const },
          { icon: CreditCard, label: t.tabs.cards, key: 'cards' as const },
          { icon: BarChart3, label: t.tabs.stats, key: 'stats' as const },
          { icon: User2, label: t.tabs.profile, key: 'profile' as const },
        ].map(({ icon: Icon, label, key }) => (
          <button key={label} onClick={() => setTab(key)} className="flex flex-col items-center gap-0.5">
            <Icon size={18} className={tab === key ? 'text-[#4c5f00]' : 'text-[#a0a0a0]'} />
            <span className={`text-[9px] font-semibold ${tab === key ? 'text-[#4c5f00]' : 'text-[#a0a0a0]'}`}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
