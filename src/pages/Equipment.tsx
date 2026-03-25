import { useState } from 'react';
import { QrCode, MapPin, Calendar, CheckCircle, AlertTriangle, XCircle, Search, Plus, Camera } from 'lucide-react';
import { equipment, inspectionChecklist } from '../data/mock';

const statusConfig = {
  normal: { label: '정상', color: 'bg-green-900 text-green-300', icon: CheckCircle },
  warning: { label: '점검필요', color: 'bg-amber-900 text-amber-300', icon: AlertTriangle },
  danger: { label: '고장', color: 'bg-red-900 text-red-300', icon: XCircle },
};

export default function EquipmentPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<number[]>([]);
  const [showQR, setShowQR] = useState<string | null>(null);
  const sel = equipment.find(e => e.id === selected);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">장비점검</h2>
          <p className="text-slate-400 text-sm mt-1">장비 현황 및 점검 관리</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" /> 장비 등록
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input className="w-full bg-[#1e293b] border border-[#334155] rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" placeholder="장비 검색..." />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 장비 목록 */}
        <div className="lg:col-span-2 space-y-3">
          {equipment.map(eq => {
            const cfg = statusConfig[eq.status];
            const Icon = cfg.icon;
            return (
              <div key={eq.id} onClick={() => setSelected(eq.id)} className={`bg-[#1e293b] rounded-xl p-4 border cursor-pointer transition-all ${selected === eq.id ? 'border-blue-500 shadow-lg shadow-blue-500/10' : 'border-[#334155] hover:border-[#475569]'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#0f172a] flex items-center justify-center">
                      <Icon className={`w-6 h-6 ${eq.status === 'normal' ? 'text-green-400' : eq.status === 'warning' ? 'text-amber-400' : 'text-red-400'}`} />
                    </div>
                    <div>
                      <p className="text-white font-medium">{eq.name}</p>
                      <p className="text-xs text-slate-400 flex items-center gap-1"><MapPin className="w-3 h-3" />{eq.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full ${cfg.color}`}>{cfg.label}</span>
                    <button onClick={e => { e.stopPropagation(); setShowQR(eq.id); }} className="p-2 rounded-lg hover:bg-[#334155] text-slate-400">
                      <QrCode className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-6 mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />최근: {eq.lastInspection}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />다음: {eq.nextInspection}</span>
                  <span className="text-slate-500">ID: {eq.id}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 점검 체크리스트 / QR */}
        <div className="space-y-4">
          {showQR && (
            <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
              <h3 className="text-white font-semibold mb-3">QR 코드</h3>
              <div className="bg-white rounded-lg p-6 text-center">
                <div className="w-32 h-32 mx-auto bg-[#0f172a] rounded-lg flex items-center justify-center">
                  <QrCode className="w-20 h-20 text-white" />
                </div>
                <p className="text-black text-sm mt-2 font-mono">{showQR}</p>
              </div>
              <button className="w-full mt-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors">QR 다운로드</button>
            </div>
          )}

          {sel && (
            <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
              <h3 className="text-white font-semibold mb-1">점검 체크리스트</h3>
              <p className="text-xs text-slate-400 mb-4">{sel.name}</p>
              <div className="space-y-2">
                {inspectionChecklist.map(item => (
                  <label key={item.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#0f172a] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkedItems.includes(item.id)}
                      onChange={() => setCheckedItems(prev => prev.includes(item.id) ? prev.filter(x => x !== item.id) : [...prev, item.id])}
                      className="w-4 h-4 rounded border-[#334155] bg-[#0f172a] text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-300 flex-1">{item.item}</span>
                    {item.required && <span className="text-xs text-red-400">필수</span>}
                  </label>
                ))}
              </div>
              <div className="mt-4 space-y-2">
                <button className="w-full flex items-center justify-center gap-2 py-2 bg-[#0f172a] border border-[#334155] rounded-lg text-sm text-slate-300 hover:bg-[#334155] transition-colors">
                  <Camera className="w-4 h-4" /> 사진 첨부
                </button>
                <button className="w-full py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors">
                  점검 완료 ({checkedItems.length}/{inspectionChecklist.length})
                </button>
              </div>
            </div>
          )}

          {!sel && !showQR && (
            <div className="bg-[#1e293b] rounded-xl p-8 border border-[#334155] text-center">
              <Wrench className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-400 text-sm">장비를 선택하면<br />점검 체크리스트가 표시됩니다</p>
            </div>
          )}

          <div className="bg-[#1e293b] rounded-xl p-5 border border-[#334155]">
            <h3 className="text-white font-semibold mb-3">위치 정보</h3>
            <div className="bg-[#0f172a] rounded-lg h-48 flex items-center justify-center border border-[#334155]">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-xs text-slate-400">GPS 지도 영역</p>
                {sel && <p className="text-xs text-slate-500 mt-1">{sel.lat.toFixed(4)}, {sel.lng.toFixed(4)}</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Wrench(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>;
}
