import { MessageSquare, Wrench, Users, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { dashboardStats, chartData, conversations } from '../data/mock';

function StatCard({ icon: Icon, label, value, trend, color }: any) {
  return (
    <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {trend && (
          <span className={`text-xs flex items-center gap-1 ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-slate-400 mt-1">{label}</p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">대시보드</h2>
        <p className="text-slate-400 text-sm mt-1">실시간 운영 현황</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={MessageSquare} label="활성 상담" value={dashboardStats.activeChats} trend={12} color="bg-blue-600" />
        <StatCard icon={Wrench} label="대기 점검" value={dashboardStats.pendingInspections} trend={-5} color="bg-amber-600" />
        <StatCard icon={Users} label="온라인 상담원" value={dashboardStats.onlineAgents} trend={8} color="bg-green-600" />
        <StatCard icon={AlertTriangle} label="장비 이상" value={dashboardStats.equipmentIssues} trend={-15} color="bg-red-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <h3 className="text-lg font-semibold text-white mb-4">상담 현황 (최근 7일)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#f1f5f9' }} />
              <Bar dataKey="chats" fill="#3b82f6" radius={[4, 4, 0, 0]} name="상담 건수" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <h3 className="text-lg font-semibold text-white mb-4">점검 현황 (최근 7일)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#f1f5f9' }} />
              <Line type="monotone" dataKey="inspections" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e' }} name="점검 건수" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
        <h3 className="text-lg font-semibold text-white mb-4">최근 상담 요청</h3>
        <div className="space-y-3">
          {conversations.slice(0, 4).map(c => (
            <div key={c.id} className="flex items-center justify-between p-3 rounded-lg bg-[#0f172a]">
              <div className="flex items-center gap-3">
                <span className={`w-2 h-2 rounded-full ${c.status === 'active' ? 'bg-green-400' : c.status === 'waiting' ? 'bg-amber-400 animate-pulse' : 'bg-slate-500'}`} />
                <div>
                  <p className="text-sm font-medium text-white">{c.customer}</p>
                  <p className="text-xs text-slate-400">{c.message}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-xs px-2 py-1 rounded-full ${c.channel === 'Teams' ? 'bg-purple-900 text-purple-300' : 'bg-blue-900 text-blue-300'}`}>{c.channel}</span>
                <p className="text-xs text-slate-500 mt-1">{c.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
