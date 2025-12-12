import React, { useState, useEffect } from 'react';
import { ShieldExclamationIcon, UsersIcon, ChartBarIcon, MegaphoneIcon, XMarkIcon, MagnifyingGlassIcon, BanknotesIcon, CurrencyDollarIcon, UserIcon } from '@heroicons/react/24/solid';
import { Socket } from 'socket.io-client';

type AdminTab = 'USERS' | 'MONITOR';

interface AdminViewProps {
  authToken: string;
  socket: Socket | null;
  onlineUsersList: string[];
  guestCount: number;
  onSendSword: (targetUsername: string, level: number, transcendence: number) => void;
}

export default function AdminView({ authToken, socket, onlineUsersList, guestCount, onSendSword }: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('USERS');
  const [users, setUsers] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [userDetail, setUserDetail] = useState<any>(null);
  const [detailTab, setDetailTab] = useState<'give' | 'info' | 'item'>('give');
  const [noticeText, setNoticeText] = useState('');
  const [noticeType, setNoticeType] = useState<'NOTICE' | 'GUIDE' | 'ACTION'>('NOTICE');
  const [customGold, setCustomGold] = useState('');
  const [customRuby, setCustomRuby] = useState('');
  const [customScrolls, setCustomScrolls] = useState('');
  const [swordLevel, setSwordLevel] = useState(20);
  const [swordTranscendence, setSwordTranscendence] = useState(0);
  const [massRubyAmount, setMassRubyAmount] = useState('');
  const [bannedWords, setBannedWords] = useState<any[]>([]);
  const [newBannedWord, setNewBannedWord] = useState('');
  const [editingNickname, setEditingNickname] = useState('');

  // 유저 목록 로드
  const loadUsers = async () => {
    const res = await fetch('/api/admin/users', {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    if (res.ok) {
      const data = await res.json();
      setUsers(data);
    }
  };

  // 통계 로드
  const loadStats = async () => {
    const res = await fetch('/api/admin/statistics', {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    if (res.ok) {
      const data = await res.json();
      setStats(data);
    }
  };

  // 유저 상세 정보 로드
  const loadUserDetail = async (username: string) => {
    const res = await fetch(`/api/admin/users/${username}`, {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    if (res.ok) {
      const data = await res.json();
      setUserDetail(data);
    }
  };

  // 금지어 목록 로드
  const loadBannedWords = async () => {
    const res = await fetch('/api/admin/banned-words', {
      headers: { 'Authorization': `Bearer ${authToken}` }
    });
    if (res.ok) {
      const data = await res.json();
      setBannedWords(data);
    }
  };

  // 금지어 추가
  const handleAddBannedWord = async () => {
    if (!newBannedWord.trim()) return;

    const res = await fetch('/api/admin/banned-words', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
      },
      body: JSON.stringify({ word: newBannedWord.trim() })
    });

    if (res.ok) {
      setNewBannedWord('');
      loadBannedWords();
    } else {
      const data = await res.json();
      alert(data.error || '추가 실패');
    }
  };

  // 금지어 삭제
  const handleDeleteBannedWord = async (id: number) => {
    if (!confirm('이 금지어를 삭제하시겠습니까?')) return;

    const res = await fetch(`/api/admin/banned-words/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${authToken}` }
    });

    if (res.ok) {
      loadBannedWords();
    }
  };

  useEffect(() => {
    loadUsers();
    loadStats();
    loadBannedWords();
    const interval = setInterval(() => {
      loadStats();
      loadUsers();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // 디버깅: 온라인 유저 리스트 확인
  useEffect(() => {
  }, [onlineUsersList]);

  // 루비 일괄 지급
  const handleMassGiveRuby = async () => {
    const amount = parseInt(massRubyAmount);
    if (!amount || amount <= 0) {
      alert('유효한 루비 개수를 입력하세요');
      return;
    }

    if (!confirm(`모든 유저에게 루비 ${amount}개를 지급하시겠습니까?`)) return;

    try {
      const res = await fetch('/api/admin/give-all-ruby', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ rubyAmount: amount })
      });

      if (res.ok) {
        const data = await res.json();
        alert(`${data.totalUsers}명에게 루비 ${amount}개 지급 완료!`);
        setMassRubyAmount('');
      } else {
        alert('지급 실패');
      }
    } catch (err) {
      console.error('Failed to give ruby:', err);
      alert('지급 실패');
    }
  };

  // 닉네임 변경
  const handleChangeNickname = async () => {
    if (!editingNickname.trim()) {
      alert('닉네임을 입력하세요');
      return;
    }

    if (!confirm(`닉네임을 "${editingNickname}"(으)로 변경하시겠습니까?`)) return;

    try {
      const res = await fetch(`/api/admin/users/${selectedUser.username}/nickname`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${authToken}`
        },
        body: JSON.stringify({ newNickname: editingNickname })
      });

      if (res.ok) {
        alert('닉네임 변경 완료!');
        setEditingNickname('');
        loadUsers();
        if (selectedUser) {
          loadUserDetail(selectedUser.username);
        }
      } else {
        const data = await res.json();
        alert(data.error || '변경 실패');
      }
    } catch (err) {
      console.error('Failed to change nickname:', err);
      alert('변경 실패');
    }
  };

  // 선택된 유저 변경 시 상세 정보 로드
  useEffect(() => {
    if (selectedUser) {
      loadUserDetail(selectedUser.username);
      setDetailTab('give');
      setEditingNickname('');
    } else {
      setUserDetail(null);
    }
  }, [selectedUser]);

  // 골드/루비 지급
  const handleGiveCurrency = async (username: string, gold: number, ruby: number) => {
    const res = await fetch(`/api/admin/users/${username}/currency`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ gold, ruby })
    });
    if (res.ok) {
      alert('지급 완료!');
      loadUsers();
      setSelectedUser(null);
    } else {
      alert('실패!');
    }
  };

  // 공지사항 전송
  const handleSendNotice = () => {
    if (!noticeText.trim()) return;
    socket?.emit('admin_announce', {
      message: noticeText,
      type: noticeType,
      from: 'ADMIN'
    });
    setNoticeText('');
    alert('공지사항 전송 완료!');
  };

  const filteredUsers = users.filter(u =>
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.nickname.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
      {/* Header */}
      <div className="bg-red-900/20 border-b border-red-500/30 p-4">
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <ShieldExclamationIcon className="w-8 h-8 text-red-500"/>
          관리자 패널
        </h1>
        <p className="text-xs text-slate-400 mt-1">게임 관리 및 모니터링</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 bg-slate-900 border-b border-white/10 px-4">
        <button
          onClick={() => setActiveTab('USERS')}
          className={`px-4 py-3 font-bold transition-all relative ${
            activeTab === 'USERS' ? 'text-white' : 'text-slate-500'
          }`}
        >
          <UsersIcon className="w-4 h-4 inline mr-1"/>
          사용자 관리
          {activeTab === 'USERS' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
          )}
        </button>
        <button
          onClick={() => setActiveTab('MONITOR')}
          className={`px-4 py-3 font-bold transition-all relative ${
            activeTab === 'MONITOR' ? 'text-white' : 'text-slate-500'
          }`}
        >
          <MegaphoneIcon className="w-4 h-4 inline mr-1"/>
          모니터링
          {activeTab === 'MONITOR' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
          )}
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'USERS' && (
          <div>
            {/* Stats Cards */}
            {stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                <div className="bg-slate-900 rounded-lg p-3 border border-white/10">
                  <div className="text-xs text-slate-400">총 유저</div>
                  <div className="text-2xl font-bold text-white">{stats.totalUsers}</div>
                </div>
                <div className="bg-green-900/20 rounded-lg p-3 border border-green-500/20">
                  <div className="text-xs text-green-400">온라인</div>
                  <div className="text-2xl font-bold text-green-400">{stats.onlineUsers}</div>
                </div>
                <div className="bg-slate-900 rounded-lg p-3 border border-white/10">
                  <div className="text-xs text-slate-400">총 검</div>
                  <div className="text-2xl font-bold text-white">{stats.totalSwords?.toLocaleString()}</div>
                </div>
                <div className="bg-slate-900 rounded-lg p-3 border border-white/10">
                  <div className="text-xs text-slate-400">평균 레벨</div>
                  <div className="text-2xl font-bold text-white">{stats.avgLevel}</div>
                </div>
              </div>
            )}

            {/* Search */}
            <div className="mb-4">
              <div className="relative">
                <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"/>
                <input
                  type="text"
                  placeholder="유저명 또는 닉네임 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-500"
                />
              </div>
            </div>

            {/* User List */}
            <div className="bg-slate-900 rounded-lg border border-white/10 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-slate-800 border-b border-white/10">
                  <tr>
                    <th className="text-left p-3 text-slate-400 font-bold">유저명</th>
                    <th className="text-left p-3 text-slate-400 font-bold">닉네임</th>
                    <th className="text-left p-3 text-slate-400 font-bold">상태</th>
                    <th className="text-right p-3 text-slate-400 font-bold">작업</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => {
                    // userSockets는 nickname으로 저장되므로 nickname과 비교
                    const isOnline = onlineUsersList.some(onlineNickname =>
                      onlineNickname.toLowerCase() === user.nickname.toLowerCase()
                    );
                    return (
                      <tr key={user.id} className="border-b border-white/5 hover:bg-slate-800/50">
                        <td className="p-3 text-white font-mono">{user.username}</td>
                        <td className="p-3 text-slate-300">{user.nickname}</td>
                        <td className="p-3">
                          {isOnline ? (
                            <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full font-bold">● 온라인</span>
                          ) : (
                            <span className="text-xs bg-slate-700 text-slate-400 px-2 py-1 rounded-full">○ 오프라인</span>
                          )}
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => setSelectedUser(user)}
                            className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded text-xs font-bold"
                          >
                            관리
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'MONITOR' && (
          <div>
            {/* Guest Count */}
            <div className="bg-slate-900 rounded-lg p-4 border border-white/10 mb-4">
              <h3 className="text-white font-bold mb-2 flex items-center gap-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                로그인 화면 접속자 ({guestCount}명)
              </h3>
              <div className="text-slate-400 text-sm">
                현재 로그인 페이지에 {guestCount}명이 접속해 있습니다.
              </div>
            </div>

            {/* Online Users */}
            <div className="bg-slate-900 rounded-lg p-4 border border-white/10 mb-4">
              <h3 className="text-white font-bold mb-2">온라인 유저 ({onlineUsersList.length}명)</h3>
              <div className="flex flex-wrap gap-2">
                {onlineUsersList.map(username => (
                  <span key={username} className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-mono">
                    {username}
                  </span>
                ))}
                {onlineUsersList.length === 0 && (
                  <span className="text-slate-500 text-sm">현재 온라인 유저가 없습니다</span>
                )}
              </div>
            </div>

            {/* Send Notice */}
            <div className="bg-slate-900 rounded-lg p-4 border border-white/10">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <MegaphoneIcon className="w-5 h-5 text-red-500"/>
                공지사항 전송
              </h3>

              {/* Type Selection */}
              <div className="flex gap-2 mb-3">
                {(['NOTICE', 'GUIDE', 'ACTION'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setNoticeType(type)}
                    className={`px-3 py-1 rounded text-sm font-bold ${
                      noticeType === type ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Text Input */}
              <textarea
                value={noticeText}
                onChange={(e) => setNoticeText(e.target.value)}
                placeholder="공지사항 내용을 입력하세요..."
                className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500 mb-3 min-h-[100px]"
              />

              <button
                onClick={handleSendNotice}
                disabled={!noticeText.trim()}
                className="w-full bg-red-600 hover:bg-red-500 text-white py-2 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                전체 공지 전송
              </button>
            </div>

            {/* Mass Ruby Give */}
            <div className="bg-slate-900 rounded-lg p-4 border border-white/10 mt-4">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <CurrencyDollarIcon className="w-5 h-5 text-purple-400"/>
                루비 일괄 지급
              </h3>

              <div className="mb-3">
                <label className="text-xs text-slate-400 block mb-2">지급할 루비 개수</label>
                <input
                  type="number"
                  value={massRubyAmount}
                  onChange={(e) => setMassRubyAmount(e.target.value)}
                  placeholder="예: 1000"
                  className="w-full bg-slate-800 border border-white/10 rounded-lg p-3 text-white placeholder-slate-500"
                  min="1"
                />
              </div>

              <button
                onClick={handleMassGiveRuby}
                disabled={!massRubyAmount || parseInt(massRubyAmount) <= 0}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white py-2 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                모든 유저에게 지급
              </button>
              <p className="text-xs text-slate-500 mt-2 text-center">
                현재 {stats?.totalUsers || 0}명의 유저에게 지급됩니다
              </p>
            </div>

            {/* Banned Words Management */}
            <div className="bg-slate-900 rounded-lg p-4 border border-white/10 mt-4">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <XMarkIcon className="w-5 h-5 text-red-400"/>
                금지어 관리
              </h3>

              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newBannedWord}
                  onChange={(e) => setNewBannedWord(e.target.value)}
                  placeholder="금지어 입력..."
                  className="flex-1 bg-slate-800 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm"
                  onKeyDown={(e) => e.key === 'Enter' && handleAddBannedWord()}
                />
                <button
                  onClick={handleAddBannedWord}
                  disabled={!newBannedWord.trim()}
                  className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm disabled:opacity-50"
                >
                  추가
                </button>
              </div>

              <div className="space-y-2 max-h-40 overflow-y-auto">
                {bannedWords.length === 0 ? (
                  <p className="text-slate-500 text-sm text-center py-4">등록된 금지어가 없습니다</p>
                ) : (
                  bannedWords.map(word => (
                    <div key={word.id} className="flex items-center justify-between bg-slate-800 p-2 rounded-lg">
                      <span className="text-white text-sm">{word.word}</span>
                      <button
                        onClick={() => handleDeleteBannedWord(word.id)}
                        className="text-red-400 hover:text-red-300 p-1"
                      >
                        <XMarkIcon className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              <p className="text-xs text-slate-500 mt-3">
                총 {bannedWords.length}개의 금지어가 등록되어 있습니다
              </p>
            </div>
          </div>
        )}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 rounded-xl max-w-2xl w-full max-h-[90vh] flex flex-col border border-red-500/30">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-white/10">
              <div>
                <h3 className="text-xl font-bold text-white">{selectedUser.nickname}</h3>
                <p className="text-xs text-slate-400 font-mono">{selectedUser.username}</p>
              </div>
              <button onClick={() => setSelectedUser(null)}>
                <XMarkIcon className="w-6 h-6 text-white"/>
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 px-6 pt-4 border-b border-white/10">
              <button
                onClick={() => setDetailTab('give')}
                className={`px-4 py-2 font-bold text-sm transition-all relative ${
                  detailTab === 'give' ? 'text-white' : 'text-slate-500'
                }`}
              >
                재화 지급
                {detailTab === 'give' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
                )}
              </button>
              <button
                onClick={() => setDetailTab('info')}
                className={`px-4 py-2 font-bold text-sm transition-all relative ${
                  detailTab === 'info' ? 'text-white' : 'text-slate-500'
                }`}
              >
                상세 정보
                {detailTab === 'info' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
                )}
              </button>
              <button
                onClick={() => setDetailTab('item')}
                className={`px-4 py-2 font-bold text-sm transition-all relative ${
                  detailTab === 'item' ? 'text-white' : 'text-slate-500'
                }`}
              >
                아이템 전송
                {detailTab === 'item' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500"></div>
                )}
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {detailTab === 'give' ? (
                <div className="space-y-3">

              {/* Give Gold */}
              <div className="bg-slate-800 rounded p-3">
                <div className="text-xs text-slate-400 mb-2">골드 지급</div>
                <div className="flex gap-2 mb-2">
                  <input
                    type="number"
                    placeholder="골드 입력..."
                    value={customGold}
                    onChange={(e) => setCustomGold(e.target.value)}
                    className="flex-1 bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                  />
                  <button
                    onClick={() => {
                      const amount = parseInt(customGold);
                      if (amount > 0) {
                        handleGiveCurrency(selectedUser.username, amount, 0);
                        setCustomGold('');
                      }
                    }}
                    disabled={!customGold || parseInt(customGold) <= 0}
                    className="bg-yellow-600 hover:bg-yellow-500 text-black px-4 py-2 rounded text-sm font-bold disabled:opacity-50"
                  >
                    지급
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleGiveCurrency(selectedUser.username, 10000, 0)}
                    className="flex-1 bg-yellow-700 hover:bg-yellow-600 text-black px-2 py-1 rounded text-xs font-bold"
                  >
                    +10K
                  </button>
                  <button
                    onClick={() => handleGiveCurrency(selectedUser.username, 100000, 0)}
                    className="flex-1 bg-yellow-700 hover:bg-yellow-600 text-black px-2 py-1 rounded text-xs font-bold"
                  >
                    +100K
                  </button>
                  <button
                    onClick={() => handleGiveCurrency(selectedUser.username, 1000000, 0)}
                    className="flex-1 bg-yellow-700 hover:bg-yellow-600 text-black px-2 py-1 rounded text-xs font-bold"
                  >
                    +1M
                  </button>
                </div>
              </div>

              {/* Give Ruby */}
              <div className="bg-slate-800 rounded p-3">
                <div className="text-xs text-slate-400 mb-2">루비 지급</div>
                <div className="flex gap-2 mb-2">
                  <input
                    type="number"
                    placeholder="루비 입력..."
                    value={customRuby}
                    onChange={(e) => setCustomRuby(e.target.value)}
                    className="flex-1 bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                  />
                  <button
                    onClick={() => {
                      const amount = parseInt(customRuby);
                      if (amount > 0) {
                        handleGiveCurrency(selectedUser.username, 0, amount);
                        setCustomRuby('');
                      }
                    }}
                    disabled={!customRuby || parseInt(customRuby) <= 0}
                    className="bg-rose-600 hover:bg-rose-500 text-white px-4 py-2 rounded text-sm font-bold disabled:opacity-50"
                  >
                    지급
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleGiveCurrency(selectedUser.username, 0, 100)}
                    className="flex-1 bg-rose-700 hover:bg-rose-600 text-white px-2 py-1 rounded text-xs font-bold"
                  >
                    +100
                  </button>
                  <button
                    onClick={() => handleGiveCurrency(selectedUser.username, 0, 500)}
                    className="flex-1 bg-rose-700 hover:bg-rose-600 text-white px-2 py-1 rounded text-xs font-bold"
                  >
                    +500
                  </button>
                  <button
                    onClick={() => handleGiveCurrency(selectedUser.username, 0, 1000)}
                    className="flex-1 bg-rose-700 hover:bg-rose-600 text-white px-2 py-1 rounded text-xs font-bold"
                  >
                    +1K
                  </button>
                </div>
              </div>

              {/* Give Protection Scrolls */}
              <div className="bg-slate-800 rounded p-3">
                <div className="text-xs text-slate-400 mb-2">보호 주문서 지급</div>
                <div className="flex gap-2 mb-2">
                  <input
                    type="number"
                    placeholder="주문서 개수..."
                    value={customScrolls}
                    onChange={(e) => setCustomScrolls(e.target.value)}
                    className="flex-1 bg-slate-900 border border-white/10 rounded px-3 py-2 text-white text-sm"
                  />
                  <button
                    onClick={async () => {
                      const amount = parseInt(customScrolls);
                      if (amount > 0) {
                        const res = await fetch(`/api/admin/users/${selectedUser.username}/currency`, {
                          method: 'POST',
                          headers: {
                            'Authorization': `Bearer ${authToken}`,
                            'Content-Type': 'application/json'
                          },
                          body: JSON.stringify({ protectionScrolls: amount })
                        });
                        if (res.ok) {
                          alert('주문서 지급 완료!');
                          setCustomScrolls('');
                        }
                      }
                    }}
                    disabled={!customScrolls || parseInt(customScrolls) <= 0}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-sm font-bold disabled:opacity-50"
                  >
                    지급
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      const res = await fetch(`/api/admin/users/${selectedUser.username}/currency`, {
                        method: 'POST',
                        headers: {
                          'Authorization': `Bearer ${authToken}`,
                          'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ protectionScrolls: 10 })
                      });
                      if (res.ok) alert('주문서 10개 지급 완료!');
                    }}
                    className="flex-1 bg-blue-700 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold"
                  >
                    +10
                  </button>
                  <button
                    onClick={async () => {
                      const res = await fetch(`/api/admin/users/${selectedUser.username}/currency`, {
                        method: 'POST',
                        headers: {
                          'Authorization': `Bearer ${authToken}`,
                          'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ protectionScrolls: 50 })
                      });
                      if (res.ok) alert('주문서 50개 지급 완료!');
                    }}
                    className="flex-1 bg-blue-700 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold"
                  >
                    +50
                  </button>
                  <button
                    onClick={async () => {
                      const res = await fetch(`/api/admin/users/${selectedUser.username}/currency`, {
                        method: 'POST',
                        headers: {
                          'Authorization': `Bearer ${authToken}`,
                          'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({ protectionScrolls: 100 })
                      });
                      if (res.ok) alert('주문서 100개 지급 완료!');
                    }}
                    className="flex-1 bg-blue-700 hover:bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold"
                  >
                    +100
                  </button>
                </div>
              </div>
              </div>
              ) : detailTab === 'info' ? (
                // 상세 정보 탭
                <div>
                  {userDetail ? (
                    <div className="space-y-4">
                      {/* 계정 정보 */}
                      <div className="bg-slate-800 rounded-lg p-4">
                        <h4 className="text-white font-bold mb-3 text-sm">계정 정보</h4>
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div>
                            <div className="text-slate-400">생성일</div>
                            <div className="text-white">{new Date(userDetail.created_at).toLocaleString('ko-KR')}</div>
                          </div>
                          <div>
                            <div className="text-slate-400">최근 접속</div>
                            <div className="text-white">{userDetail.last_login ? new Date(userDetail.last_login).toLocaleString('ko-KR') : '-'}</div>
                          </div>
                        </div>
                      </div>

                      {/* 닉네임 변경 */}
                      <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                        <h4 className="text-white font-bold mb-3 text-sm flex items-center gap-2">
                          <UserIcon className="w-4 h-4 text-red-400"/>
                          닉네임 변경
                        </h4>
                        <div className="space-y-2">
                          <div className="text-xs text-slate-400">
                            현재 닉네임: <span className="text-white font-bold">{selectedUser.nickname}</span>
                          </div>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={editingNickname}
                              onChange={(e) => setEditingNickname(e.target.value)}
                              placeholder="새 닉네임..."
                              className="flex-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500 text-sm"
                              maxLength={12}
                            />
                            <button
                              onClick={handleChangeNickname}
                              disabled={!editingNickname.trim()}
                              className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm disabled:opacity-50"
                            >
                              변경
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-500">
                            ⚠️ 닉네임 변경 시 로그아웃 후 재로그인이 필요할 수 있습니다
                          </p>
                        </div>
                      </div>

                      {/* 보유 재화 */}
                      <div className="bg-slate-800 rounded-lg p-4">
                        <h4 className="text-white font-bold mb-3 text-sm">보유 재화</h4>
                        <div className="grid grid-cols-3 gap-3">
                          <div className="bg-slate-900 rounded p-2">
                            <div className="text-xs text-slate-400">골드</div>
                            <div className="text-yellow-400 font-bold">{(userDetail.gameData?.player?.gold || 0).toLocaleString()}</div>
                          </div>
                          <div className="bg-slate-900 rounded p-2">
                            <div className="text-xs text-slate-400">루비</div>
                            <div className="text-rose-400 font-bold">{(userDetail.gameData?.player?.ruby || 0).toLocaleString()}</div>
                          </div>
                          <div className="bg-slate-900 rounded p-2">
                            <div className="text-xs text-slate-400">주문서</div>
                            <div className="text-blue-400 font-bold">{(userDetail.gameData?.player?.protectionScrolls || 0).toLocaleString()}</div>
                          </div>
                        </div>
                      </div>

                      {/* 인벤토리 */}
                      <div className="bg-slate-800 rounded-lg p-4">
                        <h4 className="text-white font-bold mb-3 text-sm">인벤토리</h4>
                        <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                          <div className="bg-slate-900 rounded p-2">
                            <div className="text-slate-400">총 검 개수</div>
                            <div className="text-white font-bold">{userDetail.gameData?.swords?.length || 0}개</div>
                          </div>
                          <div className="bg-slate-900 rounded p-2">
                            <div className="text-slate-400">총 전투력</div>
                            <div className="text-orange-400 font-bold">
                              {(userDetail.gameData?.swords?.reduce((acc: number, s: any) => acc + (s.attack || 0), 0) || 0).toLocaleString()}
                            </div>
                          </div>
                        </div>

                        {/* 검 목록 (레벨별 상위 10개) */}
                        {userDetail.gameData?.swords && userDetail.gameData.swords.length > 0 && (
                          <div className="bg-slate-900 rounded p-3 max-h-60 overflow-y-auto">
                            <div className="text-xs text-slate-400 mb-2">보유 검 (레벨 높은 순)</div>
                            <div className="space-y-1">
                              {[...userDetail.gameData.swords]
                                .sort((a: any, b: any) => b.level - a.level)
                                .slice(0, 15)
                                .map((sword: any, idx: number) => (
                                  <div key={idx} className="flex justify-between items-center text-xs py-1 border-b border-white/5">
                                    <span className="text-white">+{sword.level} {sword.name}</span>
                                    <span className="text-slate-400">{sword.attack?.toLocaleString()} ATK</span>
                                  </div>
                                ))}
                              {userDetail.gameData.swords.length > 15 && (
                                <div className="text-xs text-slate-500 text-center pt-2">
                                  외 {userDetail.gameData.swords.length - 15}개
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-slate-500 py-8">로딩 중...</div>
                  )}
                </div>
              ) : detailTab === 'item' ? (
                // 아이템 전송 탭
                <div className="space-y-4">
                  <div className="bg-slate-800 rounded-lg p-4">
                    <h4 className="text-white font-bold mb-3 text-sm">검 전송</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">검 레벨</label>
                        <input
                          type="number"
                          value={swordLevel}
                          onChange={(e) => setSwordLevel(Math.max(0, Math.min(60, parseInt(e.target.value) || 0)))}
                          className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-slate-400 block mb-1">초월 단계</label>
                        <input
                          type="number"
                          value={swordTranscendence}
                          onChange={(e) => setSwordTranscendence(Math.max(0, Math.min(10, parseInt(e.target.value) || 0)))}
                          className="w-full bg-slate-900 border border-white/10 rounded px-3 py-2 text-white"
                        />
                      </div>
                      <div className="bg-slate-900 rounded p-3 border border-purple-500/20">
                        <div className="text-xs text-slate-400 mb-1">미리보기</div>
                        <div className="text-white font-bold">
                          +{swordLevel} {swordTranscendence > 0 && `(초월 ${swordTranscendence}★)`}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          onSendSword(selectedUser.username, swordLevel, swordTranscendence);
                          alert('검 전송 완료!');
                        }}
                        className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-lg font-bold"
                      >
                        검 전송
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
