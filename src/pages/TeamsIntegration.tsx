import { CheckCircle, XCircle, RefreshCw, ExternalLink, MessageSquare, Plug } from 'lucide-react';
import { teamsChannels } from '../data/mock';

const activityLog = [
  { time: '16:02', type: 'message', from: 'Teams', to: 'Rocket.Chat', content: '김민수: 장비 점검 요청', channel: '#support' },
  { time: '16:00', type: 'message', from: 'Rocket.Chat', to: 'Teams', content: '이지은: 확인했습니다', channel: '#general' },
  { time: '15:58', type: 'sync', from: 'System', to: '', content: '채널 동기화 완료', channel: '' },
  { time: '15:55', type: 'message', from: 'Teams', to: 'Rocket.Chat', content: '박서연: 네트워크 이상 보고', channel: '#support' },
  { time: '15:50', type: 'message', from: 'Rocket.Chat', to: 'Teams', content: '김태호: UPS 상태 보고', channel: '#equipment' },
  { time: '15:45', type: 'connect', from: 'System', to: '', content: 'Teams Bridge 연결 갱신', channel: '' },
];

export default function TeamsIntegration() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Microsoft Teams 연동</h2>
        <p className="text-slate-400 text-sm mt-1">Rocket.Chat ↔ Teams 브릿지 상태</p>
      </div>

      {/* 연결 상태 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-green-900 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-white font-medium">Rocket.Chat</p>
              <p className="text-xs text-green-400">연결됨</p>
            </div>
          </div>
          <div className="text-xs text-slate-400 space-y-1">
            <p>URL: localhost:3000</p>
            <p>버전: 8.2.1</p>
          </div>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-purple-900 flex items-center justify-center">
              <Plug className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className="text-white font-medium">Teams Bridge</p>
              <p className="text-xs text-green-400">활성</p>
            </div>
          </div>
          <div className="text-xs text-slate-400 space-y-1">
            <p>앱 버전: 0.1.0</p>
            <p>상태: manually_enabled</p>
          </div>
        </div>

        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-blue-900 flex items-center justify-center">
              <ExternalLink className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-white font-medium">Microsoft Teams</p>
              <p className="text-xs text-green-400">연결됨</p>
            </div>
          </div>
          <div className="text-xs text-slate-400 space-y-1">
            <p>Tenant: ktsat</p>
            <p>Bot: rocketchat-teams-bot</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 채널 매핑 */}
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">채널 매핑</h3>
            <button className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300">
              <RefreshCw className="w-3 h-3" /> 동기화
            </button>
          </div>
          <div className="space-y-3">
            {teamsChannels.map((ch, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#0f172a]">
                <div className="flex items-center gap-3">
                  <span className={`w-2 h-2 rounded-full ${ch.status === 'connected' ? 'bg-green-400' : 'bg-red-400'}`} />
                  <div>
                    <p className="text-sm text-white">{ch.rcChannel}</p>
                    <p className="text-xs text-slate-500">→ {ch.teamsChannel}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded-full ${ch.status === 'connected' ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                    {ch.status === 'connected' ? '연결됨' : '끊김'}
                  </span>
                  {ch.messages > 0 && <p className="text-xs text-slate-500 mt-1">{ch.messages}건</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 활동 로그 */}
        <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
          <h3 className="text-lg font-semibold text-white mb-4">브릿지 활동 로그</h3>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {activityLog.map((log, i) => (
              <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-[#0f172a]">
                <span className="text-xs text-slate-500 mt-0.5 w-10 shrink-0">{log.time}</span>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  log.type === 'message' ? 'bg-blue-900' : log.type === 'sync' ? 'bg-green-900' : 'bg-purple-900'
                }`}>
                  {log.type === 'message' ? <MessageSquare className="w-3 h-3 text-blue-400" /> :
                   log.type === 'sync' ? <RefreshCw className="w-3 h-3 text-green-400" /> :
                   <Plug className="w-3 h-3 text-purple-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-300 truncate">{log.content}</p>
                  <p className="text-xs text-slate-500">
                    {log.from}{log.to ? ` → ${log.to}` : ''} {log.channel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
