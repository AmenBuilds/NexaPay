import { createContext, ReactNode, useContext, useMemo, useRef, useState } from 'react';
import { initialApiKeys, initialNotifications, initialTransactions } from './app-data';
import { ApiKeyItem, AppLanguage, AppView, NotificationItem, PageId, TransactionItem } from './types';

interface AppContextValue {
  appView: AppView;
  setAppView: (view: AppView) => void;
  language: AppLanguage;
  setLanguage: (language: AppLanguage) => void;
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  notifications: NotificationItem[];
  unreadCount: number;
  markAllNotificationsRead: () => void;
  apiKeys: ApiKeyItem[];
  createApiKey: () => void;
  revokeApiKey: (id: number) => void;
  allowedIps: string[];
  addAllowedIp: (ip: string) => boolean;
  removeAllowedIp: (ip: string) => void;
  transactions: TransactionItem[];
  addTransaction: (transaction: Omit<TransactionItem, 'id'>) => void;
  plan: 'Starter' | 'Pro' | 'Enterprise';
  setPlan: (plan: 'Starter' | 'Pro' | 'Enterprise') => void;
  toast: string | null;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const searchPageMap: Record<string, PageId> = {
  dashboard: 'dashboard',
  overview: 'dashboard',
  key: 'api-keys',
  api: 'api-keys',
  docs: 'documentation',
  documentation: 'documentation',
  transaction: 'transactions',
  payment: 'transactions',
  scoring: 'scoring-engine',
  score: 'scoring-engine',
  billing: 'billing',
  invoice: 'billing',
  settings: 'settings',
  team: 'settings',
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [appView, setAppView] = useState<AppView>('website');
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [searchQuery, setSearchQueryState] = useState('');
  const [notifications, setNotifications] = useState(initialNotifications);
  const [apiKeys, setApiKeys] = useState(initialApiKeys);
  const [allowedIps, setAllowedIps] = useState(['196.12.45.22', '41.226.0.0/16']);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [plan, setPlan] = useState<'Starter' | 'Pro' | 'Enterprise'>('Pro');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  };

  const setSearchQuery = (value: string) => {
    setSearchQueryState(value);
    const normalized = value.trim().toLowerCase();
    if (normalized.includes('wallet')) {
      setAppView('wallet');
      return;
    }
    const target = Object.entries(searchPageMap).find(([term]) => normalized.includes(term))?.[1];
    if (target) {
      setAppView('business');
      setActivePage(target);
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications((current) => current.map((item) => ({ ...item, read: true })));
  };

  const createApiKey = () => {
    const id = Date.now();
    const suffix = Math.random().toString(16).slice(2, 34);
    const type = apiKeys.some((key) => key.type === 'test') ? 'live' : 'test';
    const label = type === 'live' ? 'Live Key' : 'Test Key';
    setApiKeys((current) => [
      {
        id,
        label,
        key: `nst_${type}_sk_${suffix}`,
        type,
        created: 'Apr 18, 2026',
        lastUsed: 'Never',
        permissions: type === 'live' ? 'Full Access' : 'Read Only',
      },
      ...current,
    ]);
    setNotifications((current) => [
      {
        id,
        title: `${label} generated`,
        detail: 'A new API key is ready for use and should be stored securely.',
        time: 'just now',
        read: false,
      },
      ...current,
    ]);
    showToast(`${label} generated`);
  };

  const revokeApiKey = (id: number) => {
    setApiKeys((current) => current.filter((key) => key.id !== id));
    showToast('API key revoked');
  };

  const addAllowedIp = (ip: string) => {
    const trimmed = ip.trim();
    if (!trimmed || allowedIps.includes(trimmed)) {
      return false;
    }
    setAllowedIps((current) => [...current, trimmed]);
    showToast('IP restriction added');
    return true;
  };

  const removeAllowedIp = (ip: string) => {
    setAllowedIps((current) => current.filter((item) => item !== ip));
    showToast('IP restriction removed');
  };

  const addTransaction = (transaction: Omit<TransactionItem, 'id'>) => {
    const id = `TXN-${Date.now().toString().slice(-6)}`;
    setTransactions((current) => [{ id, ...transaction }, ...current]);
  };

  const value = useMemo(() => ({
    appView,
    setAppView,
    language,
    setLanguage,
    activePage,
    setActivePage,
    searchQuery,
    setSearchQuery,
    notifications,
    unreadCount: notifications.filter((item) => !item.read).length,
    markAllNotificationsRead,
    apiKeys,
    createApiKey,
    revokeApiKey,
    allowedIps,
    addAllowedIp,
    removeAllowedIp,
    transactions,
    addTransaction,
    plan,
    setPlan,
    toast,
    showToast,
  }), [appView, language, activePage, searchQuery, notifications, apiKeys, allowedIps, transactions, plan, toast]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return value;
}
