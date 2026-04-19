export type PageId =
  | 'dashboard'
  | 'api-keys'
  | 'documentation'
  | 'transactions'
  | 'scoring-engine'
  | 'billing'
  | 'settings';

export type AppView = 'website' | 'business' | 'wallet';
export type AppLanguage = 'en' | 'ar';

export interface NotificationItem {
  id: number;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}

export interface TransactionItem {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  desc: string;
  account: string;
  date: string;
  time: string;
  status: 'completed' | 'pending';
  category: string;
}

export interface ApiKeyItem {
  id: number;
  label: string;
  key: string;
  type: 'live' | 'test';
  created: string;
  lastUsed: string;
  permissions: 'Full Access' | 'Read Only';
}
