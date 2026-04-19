import { useMemo, useState } from 'react';
import { Copy, Eye, EyeOff, Trash2, Plus, AlertTriangle, Shield, Clock, CheckCircle2 } from 'lucide-react';
import { useAppContext } from '../lib/app-context';

const maskKey = (key: string) => `${key.slice(0, 12)}${'x'.repeat(Math.max(key.length - 12, 0))}`;

export default function ApiKeysPage() {
  const { apiKeys, createApiKey, revokeApiKey, allowedIps, addAllowedIp, removeAllowedIp, showToast, language } = useAppContext();
  const [visibleKey, setVisibleKey] = useState<number | null>(null);
  const [copiedKey, setCopiedKey] = useState<number | null>(null);
  const [newIp, setNewIp] = useState('');
  const t = language === 'ar'
    ? {
      title: 'مفاتيح الواجهة',
      subtitle: 'إدارة مفاتيح المصادقة وقيود الوصول من مكان واحد.',
      generate: 'إنشاء مفتاح جديد',
      security: 'تنبيه أمني',
      securityText: 'يجب التعامل مع المفاتيح الحية كأنها كلمات مرور. قم بإلغائها وتدويرها فور الاشتباه في كشفها.',
      revoke: 'إلغاء',
      copied: 'تم النسخ',
      copy: 'نسخ',
      created: 'تم الإنشاء',
      used: 'آخر استخدام',
      allowedIps: 'عناوين IP المسموح بها',
      ipConfigured: `${allowedIps.length} مواقع موثوقة مضافة`,
      invalidIp: 'أدخل عنوان IP أو نطاق CIDR صالحا',
      addIp: 'إضافة IP',
    }
    : {
      title: 'API Keys',
      subtitle: 'Manage authentication keys and access restrictions from one place.',
      generate: 'Generate New Key',
      security: 'Security Notice',
      securityText: 'Live keys should be treated like passwords. Revoke and rotate immediately if they are ever exposed.',
      revoke: 'Revoke',
      copied: 'Copied',
      copy: 'Copy',
      created: 'Created',
      used: 'Last used',
      allowedIps: 'Allowed IP Addresses',
      ipConfigured: `${allowedIps.length} trusted locations configured`,
      invalidIp: 'Enter a new valid IP or CIDR block',
      addIp: 'Add IP',
    };
  const ipCountLabel = useMemo(() => t.ipConfigured, [t.ipConfigured]);

  const handleCopy = (id: number, key: string) => {
    navigator.clipboard.writeText(key).catch(() => undefined);
    setCopiedKey(id);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleAddIp = () => {
    if (addAllowedIp(newIp)) {
      setNewIp('');
    } else {
      showToast(t.invalidIp);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[color:var(--text)]">{t.title}</h1>
          <p className="mt-1 text-sm text-[color:var(--muted)]">{t.subtitle}</p>
        </div>
        <button onClick={createApiKey} className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--lime)] px-4 py-2.5 text-sm font-semibold text-black">
          <Plus size={15} />
          {t.generate}
        </button>
      </div>

      <div className="rounded-[28px] border border-amber-300/20 bg-amber-300/10 p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle size={16} className="mt-0.5 flex-shrink-0 text-amber-300" />
          <div>
            <p className="text-sm font-semibold text-amber-100">{t.security}</p>
            <p className="mt-0.5 text-xs text-amber-200/80">{t.securityText}</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {apiKeys.map((k) => (
          <div key={k.id} className="app-card overflow-hidden rounded-[28px]">
            <div className="flex items-center justify-between border-b border-[color:var(--line)] px-5 py-4">
              <div className="flex items-center gap-3">
                <div className={`h-2 w-2 rounded-full ${k.type === 'live' ? 'bg-[color:var(--lime)]' : 'bg-violet-300'}`} />
                <span className="text-sm font-semibold text-[color:var(--text)]">{k.label}</span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                  k.permissions === 'Full Access' ? 'bg-[color:var(--lime-soft)] text-[color:var(--lime)]' : 'bg-white/10 text-white'
                }`}>
                  <Shield size={10} />
                  {k.permissions}
                </span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${k.type === 'live' ? 'bg-[color:var(--lime)] text-black' : 'bg-violet-400/20 text-violet-200'}`}>
                  {k.type.toUpperCase()}
                </span>
              </div>
              <button onClick={() => revokeApiKey(k.id)} className="inline-flex items-center gap-1.5 rounded-2xl border border-red-400/20 px-3 py-1.5 text-xs font-semibold text-red-300">
                <Trash2 size={12} />
                {t.revoke}
              </button>
            </div>

            <div className="px-5 py-4">
              <div className="flex items-center gap-3 rounded-[22px] border border-[color:var(--line)] bg-black/20 px-4 py-3 font-mono text-sm">
                <span className="flex-1 tracking-wider text-xs text-white/80">
                  {visibleKey === k.id ? k.key : maskKey(k.key)}
                </span>
                <button onClick={() => setVisibleKey(visibleKey === k.id ? null : k.id)} className="p-1 text-[color:var(--muted)] hover:text-white">
                  {visibleKey === k.id ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
                <button
                  onClick={() => handleCopy(k.id, k.key)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                    copiedKey === k.id ? 'bg-[color:var(--lime)] text-black' : 'border border-[color:var(--line)] bg-[color:var(--panel)] text-white'
                  }`}
                >
                  {copiedKey === k.id ? <><CheckCircle2 size={12} /> {t.copied}</> : <><Copy size={12} /> {t.copy}</>}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-6">
                <div className="flex items-center gap-2 text-xs text-[color:var(--muted)]">
                  <Clock size={12} />
                  <span>{t.created} {k.created}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[color:var(--muted)]">
                  <CheckCircle2 size={12} className="text-[color:var(--lime)]" />
                  <span>{t.used} {k.lastUsed}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="app-card rounded-[28px] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.allowedIps}</h3>
            <p className="mt-1 text-xs text-[color:var(--muted)]">{ipCountLabel}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            value={newIp}
            onChange={(e) => setNewIp(e.target.value)}
            placeholder="e.g. 196.12.45.0/24"
            className="flex-1 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2 text-sm text-[color:var(--text)] focus:outline-none"
          />
          <button onClick={handleAddIp} className="rounded-2xl bg-[color:var(--lime)] px-4 py-2 text-sm font-semibold text-black">{t.addIp}</button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {allowedIps.map((ip) => (
            <span key={ip} className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line)] bg-black/20 px-3 py-1.5 text-xs text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--lime)]" />
              {ip}
              <button onClick={() => removeAllowedIp(ip)} className="text-[color:var(--muted)] hover:text-red-300">x</button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
