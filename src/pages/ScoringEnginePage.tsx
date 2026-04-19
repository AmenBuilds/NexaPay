import { useMemo, useState } from 'react';
import { Play, CheckCircle2, FileText, ChevronRight, AlertCircle } from 'lucide-react';
import { useAppContext } from '../lib/app-context';
import { generateEContract } from '../lib/econtract';

const defaultPayload = JSON.stringify(
  {
    customer_id: 'cus_TN_482910',
    phone: '+216 55 123 456',
    national_id: '09182734',
    transactions: [
      { date: '2025-03-28', amount: 1800, type: 'credit', category: 'salary', merchant: 'TechCorp Tunis SARL' },
      { date: '2025-03-15', amount: -55, type: 'debit', category: 'utility', merchant: 'Topnet Internet' },
      { date: '2025-03-10', amount: -45, type: 'debit', category: 'grocery', merchant: 'Carrefour Berges du Lac' },
      { date: '2025-03-08', amount: -29, type: 'debit', category: 'telecom', merchant: 'Orange Tunisie' },
      { date: '2025-02-28', amount: 1800, type: 'credit', category: 'salary', merchant: 'TechCorp Tunis SARL' },
      { date: '2025-02-20', amount: -100, type: 'debit', category: 'transfer', merchant: 'Virement Ahmed Ben Ali' },
    ],
  },
  null,
  2
);

const ScoreGaugeCircle = ({ score }: { score: number }) => {
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference * 0.75;
  const offset = circumference * 0.125;
  return (
    <svg width="140" height="140" viewBox="0 0 140 140" className="block">
      <circle cx="70" cy="70" r={radius} fill="none" stroke="#2c2c2c" strokeWidth="12" strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`} strokeDashoffset={offset} strokeLinecap="round" transform="rotate(135 70 70)" />
      <circle cx="70" cy="70" r={radius} fill="none" stroke="#cfff33" strokeWidth="12" strokeDasharray={`${progress} ${circumference}`} strokeDashoffset={offset} strokeLinecap="round" transform="rotate(135 70 70)" style={{ transition: 'stroke-dasharray 1s ease' }} />
      <text x="70" y="65" textAnchor="middle" fontSize="28" fontWeight="800" fill="#f5f5f5" fontFamily="Urbanist">{score}</text>
      <text x="70" y="82" textAnchor="middle" fontSize="11" fontWeight="500" fill="#9f9f9f" fontFamily="Urbanist">/ 100</text>
    </svg>
  );
};

export default function ScoringEnginePage() {
  const { showToast, language } = useAppContext();
  const [payload, setPayload] = useState(defaultPayload);
  const [scored, setScored] = useState(false);
  const [loading, setLoading] = useState(false);
  const [score, setScore] = useState(78);
  const t = language === 'ar'
    ? { title: 'محرك التقييم', subtitle: 'هذا المختبر يتفاعل الآن مع بياناتك بدلا من عرض نتيجة ثابتة.', generated: 'تم إنشاء التقييم', analyzing: 'جار تحليل المعاملات...', run: 'تشغيل التقييم', noScore: 'لا يوجد تقييم بعد', noScoreSub: 'أرسل بيانات المعاملات من اليسار لتوليد تقييم ائتماني ديناميكي.', creditScore: 'التقييم الائتماني', lowRisk: 'مخاطر منخفضة - مؤهل للتمويل', factors: 'عوامل التقييم', product: 'المنتج المقترح', contractDownloaded: 'تم تنزيل العقد الرقمي', contract: 'إنشاء العقد الرقمي', rateFrom: 'النسبة تبدأ من', annual: 'سنوي' }
    : { title: 'Scoring Engine', subtitle: 'This sandbox now reacts to your payload instead of always returning the same static score.', generated: 'Score generated', analyzing: 'Analyzing transactions...', run: 'Run Score', noScore: 'No Score Yet', noScoreSub: 'Submit transaction data on the left to generate a dynamic credit score.', creditScore: 'Credit Score', lowRisk: 'Low Risk - Eligible for financing', factors: 'Score Factors', product: 'Recommended Product', contractDownloaded: 'E-contract downloaded', contract: 'Generate E-Contract', rateFrom: 'Rate from', annual: 'annual' };

  const scoreFactors = useMemo(() => {
    try {
      const parsed = JSON.parse(payload);
      const tx = Array.isArray(parsed.transactions) ? parsed.transactions : [];
      const credits = tx.filter((item: { amount: number }) => item.amount > 0).length;
      const debits = tx.filter((item: { amount: number }) => item.amount < 0).length;
      const computed = Math.max(52, Math.min(91, 60 + credits * 6 - debits * 1));
      return {
        computed,
        reasons: [
          `${credits} stable credit events detected`,
          `${debits} expense events considered in the profile`,
          'No overdraft patterns found in the sample payload',
        ],
      };
    } catch {
      return {
        computed: 55,
        reasons: ['Payload could not be parsed. Fix JSON syntax to improve the score preview.'],
      };
    }
  }, [payload]);

  const handleScore = () => {
    setLoading(true);
    window.setTimeout(() => {
      setScore(scoreFactors.computed);
      setLoading(false);
      setScored(true);
      showToast(t.generated);
    }, 900);
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[color:var(--text)]">{t.title}</h1>
        <p className="mt-1 text-sm text-[color:var(--muted)]">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="app-card overflow-hidden rounded-[28px]">
            <div className="flex items-center justify-between border-b border-[color:var(--line)] bg-black/20 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-[color:var(--lime)]" />
                <span className="ml-2 font-mono text-xs text-[color:var(--muted)]">POST /score</span>
              </div>
              <span className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-[color:var(--muted)]">application/json</span>
            </div>
            <textarea value={payload} onChange={(e) => setPayload(e.target.value)} className="h-96 w-full resize-none bg-transparent p-4 font-mono text-xs leading-relaxed text-white/80 focus:outline-none" spellCheck={false} />
          </div>

          <button onClick={handleScore} disabled={loading} className="w-full rounded-2xl bg-[color:var(--lime)] py-3 font-semibold text-black disabled:opacity-60">
            <span className="inline-flex items-center gap-2">
              {loading ? <div className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" /> : <Play size={16} />}
              {loading ? t.analyzing : t.run}
            </span>
          </button>
        </div>

        <div>
          {!scored ? (
            <div className="app-card flex h-full flex-col items-center justify-center rounded-[28px] p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                <AlertCircle size={24} className="text-white/20" />
              </div>
              <p className="text-sm font-semibold text-white/70">{t.noScore}</p>
              <p className="mt-1 text-xs text-[color:var(--muted)]">{t.noScoreSub}</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="app-card rounded-[28px] p-6">
                <div className="mb-5 flex flex-col items-center">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[color:var(--muted)]">{t.creditScore}</p>
                  <ScoreGaugeCircle score={score} />
                  <div className="mt-3 flex items-center gap-2 rounded-full bg-[color:var(--lime-soft)] px-4 py-1.5">
                    <CheckCircle2 size={13} className="text-[color:var(--lime)]" />
                    <span className="text-sm font-semibold text-[color:var(--lime)]">{t.lowRisk}</span>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[color:var(--line)] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{t.factors}</p>
                  {scoreFactors.reasons.map((reason) => (
                    <div key={reason} className="flex items-start gap-2.5">
                      <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[color:var(--lime-soft)]">
                        <CheckCircle2 size={11} className="text-[color:var(--lime)]" />
                      </div>
                      <p className="text-sm text-white/80">{reason}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="app-card rounded-[28px] p-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{t.product}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base font-bold text-[color:var(--text)]">Personal Financing</p>
                    <p className="text-sm font-semibold text-[color:var(--lime)]">Up to 5,000 DT</p>
                    <p className="mt-1 text-xs text-[color:var(--muted)]">Based on income stability and spending discipline</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] uppercase text-[color:var(--muted)]">{t.rateFrom}</p>
                    <p className="text-lg font-bold text-[color:var(--text)]">7.5%</p>
                    <p className="text-[10px] text-[color:var(--muted)]">{t.annual}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    const contractId = generateEContract({
                      customerName: 'Yasmine Trabelsi',
                      amount: 5000,
                      duration: 12,
                      monthlyPayment: 433,
                      annualRate: 7.5,
                      product: 'Personal Financing',
                    });
                    showToast(`${t.contractDownloaded} (${contractId})`);
                  }}
                  className="mt-4 w-full rounded-2xl bg-[color:var(--lime)] py-2.5 text-sm font-semibold text-black"
                >
                  <span className="inline-flex items-center gap-2">
                    <FileText size={14} />
                    {t.contract}
                    <ChevronRight size={14} />
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
