import { useAppContext } from '../../lib/app-context';

const activities = [
  { endpoint: 'POST /account/create', status: 200, statusText: 'OK', latency: '142ms', time: '2 min ago', method: 'POST' },
  { endpoint: 'POST /score', status: 200, statusText: 'OK', latency: '891ms', time: '5 min ago', method: 'POST' },
  { endpoint: 'POST /wallet/transfer', status: 200, statusText: 'OK', latency: '203ms', time: '8 min ago', method: 'POST' },
  { endpoint: 'GET /account/balance', status: 200, statusText: 'OK', latency: '67ms', time: '11 min ago', method: 'GET' },
  { endpoint: 'POST /payment/initiate', status: 201, statusText: 'Created', latency: '318ms', time: '15 min ago', method: 'POST' },
  { endpoint: 'GET /transactions/list', status: 200, statusText: 'OK', latency: '124ms', time: '19 min ago', method: 'GET' },
];

const methodColors: Record<string, string> = {
  POST: 'bg-[color:var(--lime-soft)] text-[color:var(--lime)]',
  GET: 'bg-white/10 text-white',
  DELETE: 'bg-red-500/10 text-red-300',
  PUT: 'bg-violet-500/10 text-violet-300',
};

const latencyColor = (ms: string) => {
  const val = parseInt(ms, 10);
  if (val < 200) return 'text-[color:var(--lime)]';
  if (val < 500) return 'text-amber-300';
  return 'text-red-300';
};

export default function ApiActivityTable() {
  const { language } = useAppContext();
  const copy = language === 'ar'
    ? { title: 'آخر نشاط للواجهة', sub: 'آخر 20 دقيقة', live: 'مباشر', endpoint: 'النقطة', status: 'الحالة', latency: 'التأخير', timestamp: 'الوقت' }
    : { title: 'Recent API Activity', sub: 'Last 20 minutes', live: 'Live', endpoint: 'Endpoint', status: 'Status', latency: 'Latency', timestamp: 'Timestamp' };
  return (
    <div className="app-card overflow-hidden rounded-[28px]">
      <div className="flex items-center justify-between border-b border-[color:var(--line)] px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-[color:var(--text)]">{copy.title}</h3>
          <p className="mt-0.5 text-xs text-[color:var(--muted)]">{copy.sub}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[color:var(--lime)] animate-pulse" />
          <span className="text-xs text-[color:var(--muted)]">{copy.live}</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-white/[0.02]">
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{copy.endpoint}</th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{copy.status}</th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{copy.latency}</th>
              <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-[0.2em] text-[color:var(--muted)]">{copy.timestamp}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[color:var(--line)]">
            {activities.map((item) => (
              <tr key={item.endpoint + item.time} className="transition-colors hover:bg-white/[0.02]">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${methodColors[item.method]}`}>
                      {item.method}
                    </span>
                    <code className="text-xs text-[color:var(--text)]">{item.endpoint.replace(item.method + ' ', '')}</code>
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[color:var(--lime)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--lime)]" />
                    {item.status} {item.statusText}
                  </span>
                </td>
                <td className="px-3 py-3">
                  <span className={`text-xs font-mono font-semibold ${latencyColor(item.latency)}`}>{item.latency}</span>
                </td>
                <td className="px-3 py-3 text-xs text-[color:var(--muted)]">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
