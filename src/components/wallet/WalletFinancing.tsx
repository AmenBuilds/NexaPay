import { useState } from 'react';
import { ArrowLeft, CheckCircle2, FileText, ChevronRight, Info } from 'lucide-react';
import { useAppContext } from '../../lib/app-context';
import { generateEContract } from '../../lib/econtract';

interface WalletFinancingProps {
  onBack: () => void;
}

const copy = {
  en: {
    title: 'Financing Request',
    subtitle: 'Interactive loan preview',
    score: 'Your AI Score: 78/100 - Low Risk',
    eligible: 'Eligible for financing up to 10,000 DT',
    amount: 'Requested amount',
    duration: 'Repayment duration',
    summary: 'Financing summary',
    financedAmount: 'Financed amount',
    annualRate: 'Annual rate',
    term: 'Duration',
    fee: 'Processing fee',
    monthly: 'Estimated monthly payment',
    totalRepayment: 'Total repayment',
    including: 'including',
    interest: 'in interest',
    contractReady: 'Contract prepared',
    contractReadyBody: 'Your financing request is ready for final validation.',
    generate: 'Generate Contract',
    footer: 'Subject to final validation by NestPay',
    generatedToast: 'E-contract downloaded',
    months: 'months',
  },
  ar: {
    title: 'طلب تمويل',
    subtitle: 'معاينة تفاعلية للتمويل',
    score: 'نتيجة الذكاء الاصطناعي: 78/100 - مخاطر منخفضة',
    eligible: 'مؤهل لتمويل يصل إلى 10,000 د.ت',
    amount: 'المبلغ المطلوب',
    duration: 'مدة السداد',
    summary: 'ملخص التمويل',
    financedAmount: 'قيمة التمويل',
    annualRate: 'النسبة السنوية',
    term: 'المدة',
    fee: 'رسوم الملف',
    monthly: 'القسط الشهري المتوقع',
    totalRepayment: 'إجمالي السداد',
    including: 'منها',
    interest: 'فوائد',
    contractReady: 'تم تجهيز العقد',
    contractReadyBody: 'طلب التمويل أصبح جاهزا للمراجعة النهائية.',
    generate: 'إنشاء العقد',
    footer: 'خاضع للمصادقة النهائية من NestPay',
    generatedToast: 'تم تنزيل العقد الرقمي',
    months: 'شهر',
  },
} as const;

export default function WalletFinancing({ onBack }: WalletFinancingProps) {
  const { showToast, language } = useAppContext();
  const [amount, setAmount] = useState(3500);
  const [duration, setDuration] = useState(12);
  const [submitted, setSubmitted] = useState(false);
  const rate = 0.075;
  const monthly = (amount * (rate / 12)) / (1 - Math.pow(1 + rate / 12, -duration));
  const t = copy[language];

  return (
    <div className="flex h-full min-h-[760px] flex-col bg-[#f4f4f2]">
      <div className="border-b border-[#ececec] bg-white px-5 pb-4 pt-5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f1f1f1]">
            <ArrowLeft size={15} className="text-[#666]" />
          </button>
          <div>
            <p className="text-sm font-bold text-[#151515]">{t.title}</p>
            <p className="text-[10px] text-[#8b8b8b]">{t.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        <div className="rounded-[24px] border border-[#dfe4d4] bg-[rgba(207,255,51,0.24)] p-4">
          <div className="mb-1 flex items-center gap-2">
            <CheckCircle2 size={15} className="text-[#4c5f00]" />
            <p className="text-xs font-bold text-[#4c5f00]">{t.score}</p>
          </div>
          <p className="pl-5 text-[10px] text-[#5f5f5f]">{t.eligible}</p>
        </div>

        <div className="rounded-[24px] bg-white p-4 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-bold text-[#151515]">{t.amount}</p>
            <span className="text-lg font-black text-[#4c5f00]">{amount.toLocaleString()} DT</span>
          </div>
          <input
            type="range"
            min="500"
            max="10000"
            step="100"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full"
            style={{ background: `linear-gradient(to right, #cfff33 ${(amount / 10000) * 100}%, #e5e7eb ${(amount / 10000) * 100}%)` }}
          />
          <div className="mt-1.5 flex justify-between">
            <span className="text-[10px] text-[#8b8b8b]">500 DT</span>
            <span className="text-[10px] text-[#8b8b8b]">10,000 DT</span>
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-4 shadow-sm">
          <p className="mb-3 text-xs font-bold text-[#151515]">{t.duration}</p>
          <div className="grid grid-cols-3 gap-2">
            {[6, 12, 24].map((item) => (
              <button key={item} onClick={() => setDuration(item)} className={`rounded-xl py-2.5 text-xs font-bold ${duration === item ? 'bg-[#121212] text-white' : 'bg-[#f4f4f2] text-[#666]'}`}>
                {item} {t.months}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-1.5">
            <Info size={12} className="text-[#8b8b8b]" />
            <p className="text-xs font-bold text-[#151515]">{t.summary}</p>
          </div>
          <div className="space-y-2">
            {[
              { label: t.financedAmount, value: `${amount.toLocaleString()} DT` },
              { label: t.annualRate, value: '7.5%' },
              { label: t.term, value: `${duration} ${t.months}` },
              { label: t.fee, value: '50 DT' },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between">
                <p className="text-[10px] text-[#8b8b8b]">{label}</p>
                <p className="text-xs font-semibold text-[#444]">{value}</p>
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-[#f0f0f0] pt-2">
              <p className="text-xs font-bold text-[#151515]">{t.monthly}</p>
              <p className="text-base font-black text-[#4c5f00]">{monthly.toFixed(0)} DT<span className="text-xs font-normal text-[#8b8b8b]">/month</span></p>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] bg-[#121212] p-4 text-white">
          <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/40">{t.totalRepayment}</p>
          <p className="text-xl font-black">{(monthly * duration).toFixed(0)} DT</p>
          <p className="text-[10px] text-white/40">{t.including} {(monthly * duration - amount).toFixed(0)} DT {t.interest}</p>
        </div>

        {submitted && (
          <div className="rounded-[24px] border border-[#dfe4d4] bg-[rgba(207,255,51,0.18)] p-4">
            <p className="text-sm font-bold text-[#4c5f00]">{t.contractReady}</p>
            <p className="mt-1 text-xs text-[#5f5f5f]">{t.contractReadyBody}</p>
          </div>
        )}
      </div>

      <div className="border-t border-[#ececec] bg-white px-4 pb-5 pt-3">
        <button
          onClick={() => {
            const contractId = generateEContract({
              customerName: 'Yasmine Trabelsi',
              amount,
              duration,
              monthlyPayment: monthly,
              annualRate: 7.5,
              product: 'Personal Financing',
            });
            setSubmitted(true);
            showToast(`${t.generatedToast} (${contractId})`);
          }}
          className="w-full rounded-xl bg-[color:var(--lime)] py-3.5 text-sm font-bold text-black shadow-lg"
        >
          <span className="inline-flex items-center gap-2">
            <FileText size={15} />
            {t.generate}
            <ChevronRight size={15} />
          </span>
        </button>
        <p className="mt-2 text-center text-[9px] text-[#8b8b8b]">{t.footer}</p>
      </div>
    </div>
  );
}
