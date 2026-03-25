export const dashboardStats = {
  activeChats: 12,
  pendingInspections: 5,
  onlineAgents: 8,
  equipmentIssues: 3,
};

export const conversations = [
  { id: 1, customer: '김민수', status: 'active' as const, channel: 'Teams', message: '장비 A-102 점검 요청합니다', time: '2분 전', agent: '이지은' },
  { id: 2, customer: '박서연', status: 'waiting' as const, channel: 'Rocket.Chat', message: '네트워크 장비 이상 신고', time: '5분 전', agent: null },
  { id: 3, customer: '최준혁', status: 'active' as const, channel: 'Teams', message: 'UPS 배터리 교체 문의', time: '8분 전', agent: '김태호' },
  { id: 4, customer: '정하윤', status: 'resolved' as const, channel: 'Rocket.Chat', message: '서버실 온도 알림 확인', time: '15분 전', agent: '이지은' },
  { id: 5, customer: '강도윤', status: 'waiting' as const, channel: 'Teams', message: '모니터링 시스템 오류', time: '20분 전', agent: null },
];

export const equipment = [
  { id: 'EQ-001', name: '서버 랙 A-01', location: '서버실 1층', status: 'normal' as const, lastInspection: '2026-03-20', nextInspection: '2026-04-20', lat: 37.5665, lng: 126.978 },
  { id: 'EQ-002', name: 'UPS 시스템 B-03', location: '전기실', status: 'warning' as const, lastInspection: '2026-03-15', nextInspection: '2026-03-25', lat: 37.5670, lng: 126.979 },
  { id: 'EQ-003', name: '냉각장치 C-12', location: '서버실 2층', status: 'normal' as const, lastInspection: '2026-03-22', nextInspection: '2026-04-22', lat: 37.5660, lng: 126.977 },
  { id: 'EQ-004', name: '네트워크 스위치 D-05', location: '통신실', status: 'danger' as const, lastInspection: '2026-03-10', nextInspection: '2026-03-24', lat: 37.5675, lng: 126.980 },
  { id: 'EQ-005', name: '발전기 E-01', location: '옥상', status: 'normal' as const, lastInspection: '2026-03-18', nextInspection: '2026-04-18', lat: 37.5668, lng: 126.976 },
];

export const teamsChannels = [
  { rcChannel: '#general', teamsChannel: 'General', status: 'connected' as const, messages: 245 },
  { rcChannel: '#support', teamsChannel: 'CS Support', status: 'connected' as const, messages: 189 },
  { rcChannel: '#equipment', teamsChannel: 'Equipment Team', status: 'disconnected' as const, messages: 0 },
  { rcChannel: '#urgent', teamsChannel: 'Urgent Issues', status: 'connected' as const, messages: 67 },
];

export const chartData = [
  { date: '3/19', chats: 45, inspections: 8 },
  { date: '3/20', chats: 52, inspections: 12 },
  { date: '3/21', chats: 38, inspections: 6 },
  { date: '3/22', chats: 61, inspections: 15 },
  { date: '3/23', chats: 55, inspections: 9 },
  { date: '3/24', chats: 48, inspections: 11 },
  { date: '3/25', chats: 42, inspections: 7 },
];

export const inspectionChecklist = [
  { id: 1, item: '외관 상태 확인', required: true },
  { id: 2, item: '전원 공급 정상 여부', required: true },
  { id: 3, item: '온도/습도 측정', required: true },
  { id: 4, item: '케이블 연결 상태', required: true },
  { id: 5, item: '경보 이력 확인', required: false },
  { id: 6, item: '청소 상태', required: false },
  { id: 7, item: '소모품 교체 필요 여부', required: false },
];
