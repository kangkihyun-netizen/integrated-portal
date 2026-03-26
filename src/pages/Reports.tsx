import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { chartData } from '../data/mock';

const pieData = [
  { name: 'Teams', value: 45, color: '#8b5cf6' },
  { name: 'Rocket.Chat', value: 35, color: '#3b82f6' },
  { name: '이메일', value: 15, color: '#22c55e' },
  { name: '전화', value: 5, color: '#f59e0b' },
];

const agentData = [
  { name: '이지은', resolved: 45, satisfaction: 4.8, avgTime: '5분' },
  { name: '김태호', resolved: 38, satisfaction: 4.5, avgTime: '7분' },
  { name: '박민서', resolved: 32, satisfaction: 4.7, avgTime: '6분' },
  { name: '최유진', resolved: 28, satisfaction: 4.3, avgTime: '8분' },
];

const inspectionData = [
  { name: '서버실 1층', total: 20, completed: 18 },
  { name: '전기실', total: 15, completed: 12 },
  { name: '서버실 2층', total: 18, completed: 18 },
  { name: '통신실', total: 12, completed: 8 },
  { name: '옥상', total: 8, completed: 7 },
];

export default function Reports() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">보고서</h2>
          <p className="text-slate-400 text-sm mt-1">운영 통계 및 성과 분석</p>
        </div>
        <div className="flex gap-2">
          {['일간', '주간', '월간'].map(p => (
            <button key={p} className={`px-3 py-1.5 rounded-lg text-sm ${p === '주간' ? 'bg-blue-600 text-white' : 'bg-[#1e293b] text-slate-400 hover:bg-[#334155]'}`}>{p}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 상담 통계 */}
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <h3 className="text-lg font-semibold text-white mb-4">상담 건수 추이</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#f1f5f9' }} />
              <Bar dataKey="chats" fill="#3b82f6" radius={[4, 4, 0, 0]} name="상담" />
              <Bar dataKey="inspections" fill="#22c55e" radius={[4, 4, 0, 0]} name="점검" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 채널별 분포 */}
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <h3 className="text-lg font-semibold text-white mb-4">채널별 상담 분포</h3>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, percent }: { name?: string; percent?: number }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#f1f5f9' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 상담원 성과 */}
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <h3 className="text-lg font-semibold text-white mb-4">상담원 성과</h3>
          <table className="w-full">
            <thead>
              <tr className="text-xs text-slate-400 border-b border-[#334155]">
                <th className="text-left py-2">상담원</th>
                <th className="text-right py-2">처리건수</th>
                <th className="text-right py-2">만족도</th>
                <th className="text-right py-2">평균응답</th>
              </tr>
            </thead>
            <tbody>
              {agentData.map((a, i) => (
                <tr key={i} className="border-b border-[#334155]/50">
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold">{a.name[0]}</div>
                      <span className="text-sm text-white">{a.name}</span>
                    </div>
                  </td>
                  <td className="text-right text-sm text-white">{a.resolved}건</td>
                  <td className="text-right">
                    <span className="text-sm text-amber-400">★ {a.satisfaction}</span>
                  </td>
                  <td className="text-right text-sm text-slate-400">{a.avgTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 장비 점검 완료율 */}
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <h3 className="text-lg font-semibold text-white mb-4">구역별 점검 완료율</h3>
          <div className="space-y-4">
            {inspectionData.map((d, i) => {
              const pct = Math.round((d.completed / d.total) * 100);
              return (
                <div key={i}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-slate-300">{d.name}</span>
                    <span className={pct === 100 ? 'text-green-400' : pct >= 80 ? 'text-amber-400' : 'text-red-400'}>{pct}% ({d.completed}/{d.total})</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#0f172a]">
                    <div className={`h-full rounded-full transition-all ${pct === 100 ? 'bg-green-500' : pct >= 80 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
