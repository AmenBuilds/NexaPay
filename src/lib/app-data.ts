import { ApiKeyItem, NotificationItem, TransactionItem } from './types';

export const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: 'Wallet transfer completed',
    detail: 'Ahmed Ben Ali received 100 DT successfully.',
    time: '2 min ago',
    read: false,
  },
  {
    id: 2,
    title: 'Scoring engine healthy',
    detail: 'Average scoring latency is holding below 900 ms.',
    time: '15 min ago',
    read: false,
  },
  {
    id: 3,
    title: 'Invoice paid',
    detail: 'April Pro subscription invoice was settled.',
    time: '1 hour ago',
    read: true,
  },
];

export const initialTransactions: TransactionItem[] = [
  { id: 'TXN-2891', type: 'credit', amount: 1800, desc: 'Salary Deposit - TechCorp Tunis', account: '**** 4821', date: 'Apr 18, 2025', time: '09:14', status: 'completed', category: 'Salary' },
  { id: 'TXN-2890', type: 'debit', amount: 45, desc: 'Carrefour Berges du Lac', account: '**** 4821', date: 'Apr 18, 2025', time: '08:42', status: 'completed', category: 'Grocery' },
  { id: 'TXN-2889', type: 'debit', amount: 100, desc: 'Transfer - Ahmed Ben Ali', account: '**** 4821', date: 'Apr 17, 2025', time: '19:05', status: 'completed', category: 'Transfer' },
  { id: 'TXN-2888', type: 'debit', amount: 29, desc: 'Orange Tunisie - Recharge', account: '**** 4821', date: 'Apr 17, 2025', time: '14:30', status: 'completed', category: 'Telecom' },
  { id: 'TXN-2887', type: 'debit', amount: 55, desc: 'Topnet Internet - Invoice', account: '**** 4821', date: 'Apr 16, 2025', time: '11:20', status: 'completed', category: 'Utility' },
  { id: 'TXN-2886', type: 'credit', amount: 250, desc: 'Supplier Refund', account: '**** 4821', date: 'Apr 16, 2025', time: '10:55', status: 'completed', category: 'Refund' },
  { id: 'TXN-2885', type: 'debit', amount: 60, desc: 'STEG Electricity - Invoice', account: '**** 4821', date: 'Apr 15, 2025', time: '16:10', status: 'completed', category: 'Utility' },
  { id: 'TXN-2884', type: 'debit', amount: 35, desc: 'Ooredoo Tunisie - Subscription', account: '**** 4821', date: 'Apr 15, 2025', time: '09:30', status: 'completed', category: 'Telecom' },
  { id: 'TXN-2883', type: 'credit', amount: 500, desc: 'Incoming transfer - Yasmine Trabelsi', account: '**** 4821', date: 'Apr 14, 2025', time: '14:02', status: 'completed', category: 'Transfer' },
  { id: 'TXN-2882', type: 'debit', amount: 18, desc: 'Monoprix Lac 1', account: '**** 4821', date: 'Apr 14, 2025', time: '12:45', status: 'pending', category: 'Grocery' },
];

export const initialApiKeys: ApiKeyItem[] = [
  {
    id: 1,
    label: 'Live Key',
    key: 'nst_live_sk_4a8f2c91e3b07d56a1f4e9c2b8d3f7a6',
    type: 'live',
    created: 'Jan 12, 2025',
    lastUsed: '2 minutes ago',
    permissions: 'Full Access',
  },
  {
    id: 2,
    label: 'Test Key',
    key: 'nst_test_sk_7b2d4e86a1c39f04b8e2a7d5c1f0b3e9',
    type: 'test',
    created: 'Dec 5, 2024',
    lastUsed: '1 hour ago',
    permissions: 'Read Only',
  },
];
