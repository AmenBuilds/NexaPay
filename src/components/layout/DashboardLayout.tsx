import { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { PageId } from '../../lib/types';

interface DashboardLayoutProps {
  children: ReactNode;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export default function DashboardLayout({ children, activePage, onNavigate }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-transparent text-[color:var(--text)]">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      <Navbar activePage={activePage} />
      <main className="ml-64 pt-20 min-h-screen">
        <div className="p-6 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
