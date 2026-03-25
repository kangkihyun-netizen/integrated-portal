import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import CSManagement from './pages/CSManagement';
import Equipment from './pages/Equipment';
import TeamsIntegration from './pages/TeamsIntegration';
import Reports from './pages/Reports';

export default function App() {
  const [page, setPage] = useState('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />;
      case 'cs': return <CSManagement />;
      case 'equipment': return <Equipment />;
      case 'teams': return <TeamsIntegration />;
      case 'reports': return <Reports />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0f172a]">
      <Sidebar active={page} onNavigate={setPage} />
      <main className="flex-1 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
}
