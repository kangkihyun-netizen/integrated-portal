import { useState } from 'react';
import { Search, Send, Phone, MoreVertical, UserPlus } from 'lucide-react';
import { conversations } from '../data/mock';

const statusLabel = { active: '상담중', waiting: '대기중', resolved: '완료' };
const statusColor = { active: 'bg-green-400', waiting: 'bg-amber-400', resolved: 'bg-slate-500' };
const statusBadge = { active: 'bg-green-900 text-green-300', waiting: 'bg-amber-900 text-amber-300', resolved: 'bg-slate-700 text-slate-300' };

const chatMessages = [
  { from: 'customer', text: '안녕하세요, 장비 A-102 점검을 요청드립니다.', time: '오후 3:55' },
  { from: 'agent', text: '안녕하세요 김민수님, 어떤 증상이 있나요?', time: '오후 3:56' },
  { from: 'customer', text: '비정상적인 소음이 발생하고 온도가 높아지고 있습니다.', time: '오후 3:57' },
  { from: 'agent', text: '확인 감사합니다. 담당 기술자를 배정하겠습니다. 약 30분 내 도착 예정입니다.', time: '오후 3:58' },
];

export default function CSManagement() {
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState('');
  const conv = conversations[selected];

  return (
    <div className="flex h-screen">
      {/* 대화 목록 */}
      <div className="w-80 bg-[#1e293b] border-r border-[#334155] flex flex-col">
        <div className="p-4 border-b border-[#334155]">
          <h2 className="text-lg font-bold text-white mb-3">고객상담 관리</h2>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="w-full bg-[#0f172a] border border-[#334155] rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" placeholder="상담 검색..." />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c, i) => (
            <button key={c.id} onClick={() => setSelected(i)} className={`w-full p-4 text-left border-b border-[#334155] transition-all ${selected === i ? 'bg-[#334155]' : 'hover:bg-[#0f172a]'}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${statusColor[c.status]}`} />
                  <span className="text-sm font-medium text-white">{c.customer}</span>
                </div>
                <span className="text-xs text-slate-500">{c.time}</span>
              </div>
              <p className="text-xs text-slate-400 truncate">{c.message}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${statusBadge[c.status]}`}>{statusLabel[c.status]}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${c.channel === 'Teams' ? 'bg-purple-900 text-purple-300' : 'bg-blue-900 text-blue-300'}`}>{c.channel}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 채팅 영역 */}
      <div className="flex-1 flex flex-col bg-[#0f172a]">
        <div className="flex items-center justify-between p-4 bg-[#1e293b] border-b border-[#334155]">
          <div>
            <h3 className="text-white font-semibold">{conv.customer}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusBadge[conv.status]}`}>{statusLabel[conv.status]}</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-[#334155] text-slate-400"><Phone className="w-4 h-4" /></button>
            <button className="p-2 rounded-lg hover:bg-[#334155] text-slate-400"><UserPlus className="w-4 h-4" /></button>
            <button className="p-2 rounded-lg hover:bg-[#334155] text-slate-400"><MoreVertical className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((m, i) => (
            <div key={i} className={`flex ${m.from === 'agent' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-md px-4 py-3 rounded-2xl ${m.from === 'agent' ? 'bg-blue-600 text-white' : 'bg-[#1e293b] text-slate-200'}`}>
                <p className="text-sm">{m.text}</p>
                <p className={`text-xs mt-1 ${m.from === 'agent' ? 'text-blue-200' : 'text-slate-500'}`}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-[#1e293b] border-t border-[#334155]">
          <div className="flex items-center gap-2">
            <input
              value={message}
              onChange={e => setMessage(e.target.value)}
              className="flex-1 bg-[#0f172a] border border-[#334155] rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              placeholder="메시지를 입력하세요..."
            />
            <button className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-colors">
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* 고객 정보 사이드바 */}
      <div className="w-72 bg-[#1e293b] border-l border-[#334155] p-5">
        <h3 className="text-white font-semibold mb-4">고객 정보</h3>
        <div className="space-y-4">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold text-white mx-auto">{conv.customer[0]}</div>
            <p className="text-white font-medium mt-2">{conv.customer}</p>
            <p className="text-xs text-slate-400">고객 ID: C-{1000 + conv.id}</p>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-400">채널</span><span className="text-white">{conv.channel}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">상담원</span><span className="text-white">{conv.agent || '미배정'}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">상태</span><span className={`px-2 py-0.5 rounded-full text-xs ${statusBadge[conv.status]}`}>{statusLabel[conv.status]}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">접수시간</span><span className="text-white">{conv.time}</span></div>
          </div>
          <div className="border-t border-[#334155] pt-4">
            <h4 className="text-white font-medium text-sm mb-2">이전 상담 이력</h4>
            <div className="space-y-2">
              <div className="p-2 rounded bg-[#0f172a] text-xs"><p className="text-slate-300">장비 점검 요청</p><p className="text-slate-500">2026-03-15</p></div>
              <div className="p-2 rounded bg-[#0f172a] text-xs"><p className="text-slate-300">네트워크 문의</p><p className="text-slate-500">2026-02-28</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
