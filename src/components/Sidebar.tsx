import { LayoutDashboard, MessageSquare, Wrench, Users, BarChart3, Settings, Plug } from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, label: '대시보드', path: 'dashboard' },
  { icon: MessageSquare, label: '고객상담', path: 'cs' },
  { icon: Wrench, label: '장비점검', path: 'equipment' },
  { icon: Plug, label: 'Teams 연동', path: 'teams' },
  { icon: BarChart3, label: '보고서', path: 'reports' },
];

export default function Sidebar({ active, onNavigate }: { active: string; onNavigate: (p: string) => void }) {
  return (
    <div className="w-64 bg-[#1e293b] border-r border-[#334155] flex flex-col min-h-screen">
      <div className="p-5 border-b border-[#334155]">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-blue-400" />
          통합 관리 포털
        </h1>
        <p className="text-xs text-slate-400 mt-1">KTSAT Integrated Portal</p>
      </div>
      <nav className="flex-1 p-3">
        {menuItems.map(({ icon: Icon, label, path }) => (
          <button
            key={path}
            onClick={() => onNavigate(path)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-all text-left ${
              active === path
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                : 'text-slate-400 hover:bg-[#334155] hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-sm font-medium">{label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-[#334155]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">강</div>
          <div>
            <p className="text-sm font-medium text-white">강기현</p>
            <p className="text-xs text-slate-400">관리자</p>
          </div>
        </div>
      </div>
    </div>
  );
}
