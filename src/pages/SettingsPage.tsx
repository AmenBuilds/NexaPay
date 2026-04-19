import { useState } from 'react';
import { Save, Bell, Shield, Globe, Users, Building2, Plus } from 'lucide-react';
import { useAppContext } from '../lib/app-context';

export default function SettingsPage() {
  const { createApiKey, showToast, language } = useAppContext();
  const t = language === 'ar'
    ? { title: 'الإعدادات', subtitle: 'الحقول والتنبيهات والأعضاء والويب هوكس تحتفظ بالحالة الآن.', organization: 'المؤسسة', save: 'حفظ التغييرات', notifications: 'الإشعارات', security: 'الأمان', team: 'أعضاء الفريق', invite: 'دعوة عضو', webhooks: 'الويب هوكس', addEndpoint: 'إضافة نقطة', saved: 'تم حفظ إعدادات المؤسسة', rotate: 'تم إنشاء مفتاح تدوير جديد', webhook: 'تمت إضافة عنوان ويب هوك' }
    : { title: 'Settings', subtitle: 'Forms, toggles, member actions, and webhooks now keep state instead of acting as placeholders.', organization: 'Organization', save: 'Save Changes', notifications: 'Notifications', security: 'Security', team: 'Team Members', invite: 'Invite Member', webhooks: 'Webhooks', addEndpoint: 'Add Endpoint', saved: 'Organization settings saved', rotate: 'Fresh rotation key created', webhook: 'Webhook endpoint added' };
  const [organization, setOrganization] = useState({
    company: 'EasyBank SARL',
    taxId: '1234567/A/M/000',
    email: 'api@easybank.tn',
    phone: '+216 71 234 567',
    address: 'Les Berges du Lac 2, Tunis 1053, Tunisia',
  });
  const [toggles, setToggles] = useState([
    { label: 'API Rate Limit Alerts', desc: 'Notify when API usage exceeds 80%', enabled: true },
    { label: 'Failed Transaction Alerts', desc: 'Real-time alerts for failed payments', enabled: true },
    { label: 'New Scoring Request', desc: 'Notify on each new score generated', enabled: false },
    { label: 'Billing Reminders', desc: 'Invoice and payment due reminders', enabled: true },
    { label: 'Security Alerts', desc: 'Unusual activity and new key generation', enabled: true },
  ]);
  const [webhook, setWebhook] = useState('');
  const [webhooks, setWebhooks] = useState(['https://api.easybank.tn/hooks/nexapay']);
  const [members, setMembers] = useState([
    { name: 'Yasmine Trabelsi', email: 'yasmine@easybank.tn', role: 'Admin', avatar: 'YT' },
    { name: 'Karim Bouali', email: 'karim@easybank.tn', role: 'Developer', avatar: 'KB' },
    { name: 'Salma Ben Amor', email: 'salma@easybank.tn', role: 'Analyst', avatar: 'SA' },
  ]);

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[color:var(--text)]">{t.title}</h1>
        <p className="mt-1 text-sm text-[color:var(--muted)]">{t.subtitle}</p>
      </div>

      <div className="app-card rounded-[28px] p-5">
        <div className="mb-5 flex items-center gap-2">
          <Building2 size={16} className="text-[color:var(--lime)]" />
          <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.organization}</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            ['Company Name', 'company'],
            ['Tax ID (MF)', 'taxId'],
            ['Contact Email', 'email'],
            ['Phone Number', 'phone'],
          ].map(([label, key]) => (
            <div key={label}>
              <label className="mb-1.5 block text-xs font-semibold text-[color:var(--muted)]">{label}</label>
              <input
                type="text"
                value={organization[key as keyof typeof organization]}
                onChange={(e) => setOrganization((current) => ({ ...current, [key]: e.target.value }))}
                className="w-full rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2.5 text-sm text-white focus:outline-none"
              />
            </div>
          ))}
          <div className="col-span-2">
            <label className="mb-1.5 block text-xs font-semibold text-[color:var(--muted)]">Business Address</label>
            <input
              type="text"
              value={organization.address}
              onChange={(e) => setOrganization((current) => ({ ...current, address: e.target.value }))}
              className="w-full rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2.5 text-sm text-white focus:outline-none"
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button onClick={() => showToast(t.saved)} className="inline-flex items-center gap-2 rounded-2xl bg-[color:var(--lime)] px-4 py-2.5 text-sm font-semibold text-black">
            <Save size={14} />
            {t.save}
          </button>
        </div>
      </div>

      <div className="app-card rounded-[28px] p-5">
        <div className="mb-5 flex items-center gap-2">
          <Bell size={16} className="text-[color:var(--lime)]" />
          <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.notifications}</h3>
        </div>
        <div className="space-y-4">
          {toggles.map((item, index) => (
            <div key={item.label} className="flex items-center justify-between border-b border-[color:var(--line)] py-2 last:border-0">
              <div>
                <p className="text-sm font-medium text-[color:var(--text)]">{item.label}</p>
                <p className="text-xs text-[color:var(--muted)]">{item.desc}</p>
              </div>
              <button
                onClick={() => setToggles((current) => current.map((toggle, i) => i === index ? { ...toggle, enabled: !toggle.enabled } : toggle))}
                className={`relative h-[22px] w-10 rounded-full transition-colors ${item.enabled ? 'bg-[color:var(--lime)]' : 'bg-white/15'}`}
              >
                <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all ${item.enabled ? 'left-5' : 'left-0.5'}`} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="app-card rounded-[28px] p-5">
          <div className="mb-5 flex items-center gap-2">
            <Shield size={16} className="text-[color:var(--lime)]" />
            <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.security}</h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-[22px] bg-black/20 p-3">
              <div>
                <p className="text-xs font-semibold text-[color:var(--text)]">Two-Factor Authentication</p>
                <p className="text-[10px] text-[color:var(--muted)]">Extra protection for admin actions</p>
              </div>
              <span className="rounded-full bg-[color:var(--lime-soft)] px-2 py-0.5 text-xs font-semibold text-[color:var(--lime)]">Enabled</span>
            </div>
            <button onClick={() => { createApiKey(); showToast(t.rotate); }} className="w-full rounded-2xl border border-red-300/20 py-2 text-sm font-medium text-red-200 hover:bg-red-300/10">
              Rotate All API Keys
            </button>
          </div>
        </div>

        <div className="app-card rounded-[28px] p-5">
          <div className="mb-5 flex items-center gap-2">
            <Users size={16} className="text-[color:var(--lime)]" />
            <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.team}</h3>
          </div>
          <div className="space-y-3">
            {members.map(({ name, email, role, avatar }) => (
              <div key={email} className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--lime)] text-[10px] font-black text-black">{avatar}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[color:var(--text)]">{name}</p>
                  <p className="truncate text-[10px] text-[color:var(--muted)]">{email}</p>
                </div>
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] text-white/80">{role}</span>
              </div>
            ))}
          </div>
          <button
            onClick={() => setMembers((current) => [...current, { name: 'New teammate', email: `invite${current.length + 1}@easybank.tn`, role: 'Viewer', avatar: 'NT' }])}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[color:var(--line)] py-2 text-sm text-[color:var(--lime)]"
          >
            <Plus size={14} />
            {t.invite}
          </button>
        </div>
      </div>

      <div className="app-card rounded-[28px] p-5">
        <div className="mb-5 flex items-center gap-2">
          <Globe size={16} className="text-[color:var(--lime)]" />
          <h3 className="text-sm font-semibold text-[color:var(--text)]">{t.webhooks}</h3>
        </div>
        <p className="mb-4 text-xs text-[color:var(--muted)]">Receive real-time HTTP notifications for platform events.</p>
        <div className="mb-4 flex gap-3">
          <input
            type="url"
            value={webhook}
            onChange={(e) => setWebhook(e.target.value)}
            placeholder="https://your-server.com/webhook"
            className="flex-1 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-3 py-2.5 text-sm text-white focus:outline-none"
          />
          <button
            onClick={() => {
              if (webhook.trim()) {
                setWebhooks((current) => [...current, webhook.trim()]);
                setWebhook('');
                showToast(t.webhook);
              }
            }}
            className="rounded-2xl bg-[color:var(--lime)] px-4 py-2.5 text-sm font-semibold text-black"
          >
            {t.addEndpoint}
          </button>
        </div>
        <div className="space-y-3">
          {webhooks.map((item) => (
            <div key={item} className="rounded-[22px] bg-black/20 p-3">
              <code className="text-xs text-white/80">{item}</code>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {['payment.completed', 'account.created', 'score.generated'].map((event) => (
                  <span key={event} className="rounded-full border border-[color:var(--line)] bg-[color:var(--panel)] px-2 py-0.5 text-[10px] text-white/70">{event}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
