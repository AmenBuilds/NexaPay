import DashboardLayout from './components/layout/DashboardLayout';
import DashboardPage from './pages/DashboardPage';
import ApiKeysPage from './pages/ApiKeysPage';
import ScoringEnginePage from './pages/ScoringEnginePage';
import TransactionsPage from './pages/TransactionsPage';
import DocumentationPage from './pages/DocumentationPage';
import BillingPage from './pages/BillingPage';
import SettingsPage from './pages/SettingsPage';
import WebsiteLandingPage from './pages/WebsiteLandingPage';
import WalletWebAppPage from './pages/WalletWebAppPage';
import { AppProvider, useAppContext } from './lib/app-context';

function AppShell() {
  const { appView, activePage, setActivePage, toast, language } = useAppContext();
  const dir = language === 'ar' ? 'rtl' : 'ltr';
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <DashboardPage />;
      case 'api-keys': return <ApiKeysPage />;
      case 'scoring-engine': return <ScoringEnginePage />;
      case 'transactions': return <TransactionsPage />;
      case 'documentation': return <DocumentationPage />;
      case 'billing': return <BillingPage />;
      case 'settings': return <SettingsPage />;
      default: return <DashboardPage />;
    }
  };

  if (appView === 'website') {
    return (
      <>
        <div dir={dir}>
          <WebsiteLandingPage />
        </div>
        {toast && (
          <div className="fixed right-6 top-6 z-[60] rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-4 py-3 text-sm font-medium text-[color:var(--text)] shadow-2xl shadow-black/20">
            {toast}
          </div>
        )}
      </>
    );
  }

  if (appView === 'wallet') {
    return (
      <>
        <div dir={dir}>
          <WalletWebAppPage />
        </div>
        {toast && (
          <div className="fixed right-6 top-6 z-[60] rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-4 py-3 text-sm font-medium text-[color:var(--text)] shadow-2xl shadow-black/20">
            {toast}
          </div>
        )}
      </>
    );
  }

  return (
    <div dir={dir}>
      <DashboardLayout activePage={activePage} onNavigate={setActivePage}>
        {renderPage()}
      </DashboardLayout>
      {toast && (
        <div className="fixed right-6 top-20 z-[60] rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-4 py-3 text-sm font-medium text-[color:var(--text)] shadow-2xl shadow-black/20">
          {toast}
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
