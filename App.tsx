import React, { useState, useRef, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { Sword, PlayerState, AutoSettings, Deployment, ShopItem, Dungeon, ZoneState, INVENTORY_SLOTS, MAX_ITEM_CAP, FloatingText, Artifact, RAID_DUNGEON_ID, SessionStats, MAX_LEVEL, Announcement } from './types';
import * as GameLogic from './services/gameLogic';
import * as GeminiService from './services/geminiService';
import * as BadgeService from './services/badges';
import ThreeDSword from './components/ThreeDSword';
import LoginView from './components/LoginView';
import { formatCurrency } from './utils';

// Lazy load heavy components
const DungeonView = lazy(() => import('./components/DungeonView'));
const ShopView = lazy(() => import('./components/ShopView'));
const InventoryView = lazy(() => import('./components/InventoryView'));
const ArtifactView = lazy(() => import('./components/ArtifactView'));
const MissionView = lazy(() => import('./components/MissionView'));
const AdminView = lazy(() => import('./components/AdminView'));
const MoreView = lazy(() => import('./components/MoreView'));
const ChatView = lazy(() => import('./components/ChatView'));
const ProfileView = lazy(() => import('./components/ProfileView'));
import { io, Socket } from "socket.io-client";
import {
    HomeIcon, MapIcon, ShoppingBagIcon, BoltIcon, LockClosedIcon, LockOpenIcon,
    TrashIcon, XMarkIcon, ArchiveBoxIcon, UserGroupIcon, PlayIcon, StopIcon,
    RectangleStackIcon, ExclamationTriangleIcon, PlusIcon, MinusIcon, BeakerIcon,
    FireIcon, ShieldCheckIcon, ChevronLeftIcon, ChevronRightIcon, StarIcon, CursorArrowRaysIcon,
    ChartBarIcon, GlobeAsiaAustraliaIcon, MegaphoneIcon, ArrowPathIcon, PhotoIcon, ArrowDownTrayIcon,
    ArrowRightOnRectangleIcon, BellIcon, InformationCircleIcon, ClockIcon, TrophyIcon, SparklesIcon, CurrencyDollarIcon,
    ShieldExclamationIcon, ChatBubbleLeftRightIcon
} from '@heroicons/react/24/solid';

type Location = 'HOME' | 'DUNGEON' | 'RAID' | 'SHOP' | 'INVENTORY' | 'ARTIFACT' | 'MISSION' | 'ADMIN' | 'MORE' | 'CHAT' | 'PROFILE';

export default function App() {
  // --- STATE ---
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [actualUsername, setActualUsername] = useState<string>(''); // 실제 아이디
  
  // Game State
  const [swords, setSwords] = useState<Sword[]>([GameLogic.createSword(0), GameLogic.createSword(0)]); 
  const [activeSwordId, setActiveSwordId] = useState<string>(swords[0]?.id); 
  const [player, setPlayer] = useState<PlayerState>({
      username: '',
      isAdmin: false,
      gold: 0,
      ruby: 0,
      protectionScrolls: 0,
      artifacts: GameLogic.INITIAL_ARTIFACTS,
      unlockedSlots: {},
      maxConcurrentSlots: 1,
      stats: GameLogic.createInitialStats(),
      missionProgress: GameLogic.initializeMissionProgress(),
      earnedBadges: [],
      selectedBadge: null,
      profileImage: null
  });
  
  const [location, setLocation] = useState<Location>('HOME');
  const [activeDungeonId, setActiveDungeonId] = useState<number>(1);
  const [deployments, setDeployments] = useState<Deployment[]>([]);
  const [zoneStates, setZoneStates] = useState<ZoneState[]>([]); 
  
  const [dungeonImages, setDungeonImages] = useState<Record<number, string>>({});
  const [sessionStats, setSessionStats] = useState<SessionStats>({ goldGained: 0, rubyGained: 0, itemsFound: 0, startTime: Date.now() });

  const [autoSettings, setAutoSettings] = useState<AutoSettings>({
    isAutoBuying: false, targetBuyId: null, enhanceSpeed: 2000, enhanceSpeedLevel: 1, buySpeed: 3000, buySpeedLevel: 1, concurrentEnhanceLevel: 1,
    autoEnhanceEnabled: false, autoMinLevel: 0, autoTargetLevel: 10, includeGrades: ['NORMAL', 'RARE'], includeSkilled: 'ALL', useProtectionScrolls: false, stopWhenScrollsOut: false, savedSellFilter: null, activeTargetLevel: null
  });

  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhanceMsg, setEnhanceMsg] = useState("무기를 선택해 주세요.");
  const [isSwordSelectModalOpen, setIsSwordSelectModalOpen] = useState(false);
  const [deployTargetZone, setDeployTargetZone] = useState<number | null>(null);
  const [deployTargetDungeonId, setDeployTargetDungeonId] = useState<number | null>(null);
  const [targetLevelPreset, setTargetLevelPreset] = useState(10); // 슬라이더 임시값

  // 검이 바뀔 때 목표 레벨 자동 조정
  useEffect(() => {
    if (activeSword && !isTargetActive) {
      setTargetLevelPreset(Math.min(activeSword.level + 10, 60));
    }
  }, [activeSwordId]);

  const [raidTimeLeft, setRaidTimeLeft] = useState<number>(0);
  const [isRaidActive, setIsRaidActive] = useState(false);
  const [raidResult, setRaidResult] = useState<'success' | 'failed' | null>(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const [socket, setSocket] = useState<Socket | null>(null);

  // 커스텀 Alert (전체화면 유지)
  const showAlert = (message: string) => {
      setAlertMessage(message);
  };
  const [tickerMessage, setTickerMessage] = useState<string>("서버 연결 대기중...");
  const [tickerType, setTickerType] = useState<'NOTICE' | 'GUIDE' | 'ACTION' | 'ENHANCE' | null>(null);
  const [onlineUsers, setOnlineUsers] = useState(0);
  const [onlineUsersList, setOnlineUsersList] = useState<string[]>([]);
  const [isOnlineUsersListOpen, setIsOnlineUsersListOpen] = useState(false);
  const [isDisconnected, setIsDisconnected] = useState(false);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);

  const [isAdminInputOpen, setIsAdminInputOpen] = useState(false);
  const [isAdminSendItemOpen, setIsAdminSendItemOpen] = useState(false);
  const [guestCount, setGuestCount] = useState(0);
  const [unreadChatCount, setUnreadChatCount] = useState(0);
  const [adminNoticeText, setAdminNoticeText] = useState("");
  const [adminNoticeType, setAdminNoticeType] = useState<'NOTICE' | 'GUIDE'>('NOTICE');
  const [adminTargetUser, setAdminTargetUser] = useState("");
  const [adminSwordLevel, setAdminSwordLevel] = useState(20);
  const [adminSwordTranscendence, setAdminSwordTranscendence] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [generatingDungeonId, setGeneratingDungeonId] = useState<number | null>(null);

  // Announcements
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [isAnnouncementListOpen, setIsAnnouncementListOpen] = useState(false);
  const [announcementFilter, setAnnouncementFilter] = useState<'ALL' | 'NOTICE' | 'GUIDE' | 'ACTION' | 'ENHANCE'>('ALL');

  // Rankings
  const [isRankingOpen, setIsRankingOpen] = useState(false);
  const [rankingType, setRankingType] = useState<'cp' | 'level' | 'gold' | 'ruby'>('cp');
  const [rankings, setRankings] = useState<any[]>([]);

  // Income tracking (actual gold/ruby gain)
  const [incomeHistory, setIncomeHistory] = useState<Array<{timestamp: number, goldGained: number, rubyGained: number}>>([]);

  // Track gold/ruby GAINS (from combat only) at fixed intervals (every 1 second)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setIncomeHistory(prev => {
        // Remove entries older than 10 seconds
        const recent = prev.filter(entry => now - entry.timestamp < 10000);
        // Add current GAINED values (from sessionStats, not total gold)
        return [...recent, { timestamp: now, goldGained: sessionStats.goldGained, rubyGained: sessionStats.rubyGained }];
      });
    }, 1000); // Sample every 1 second

    return () => clearInterval(interval);
  }, [sessionStats.goldGained, sessionStats.rubyGained]); // Update when gains change

  // --- REFS ---
  const autoEnhanceTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeAutoEnhanceTimer = useRef<ReturnType<typeof setInterval> | null>(null); 
  const autoBuyTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const combatTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const raidTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const tickerTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const saveTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const stateRef = useRef({ swords, activeSwordId, player, autoSettings, deployments, zoneStates, isRaidActive, socket, authToken, location });
  useEffect(() => { stateRef.current = { swords, activeSwordId, player, autoSettings, deployments, zoneStates, isRaidActive, socket, authToken, location }; }, [swords, activeSwordId, player, autoSettings, deployments, zoneStates, isRaidActive, socket, authToken, location]);

  // Load dungeon background images from bgUrl
  useEffect(() => {
      const images: Record<number, string> = {};
      [GameLogic.RAID_DUNGEON, ...GameLogic.DUNGEONS].forEach(d => {
          if (d.bgUrl) {
              images[d.id] = d.bgUrl;
          }
      });
      setDungeonImages(images);
  }, []);

  // --- RANKING ---
  const fetchRankings = async (type: 'cp' | 'level' | 'gold' | 'ruby') => {
      try {
          const response = await fetch(`/api/rankings?type=${type}`);
          if (response.ok) {
              const data = await response.json();
              setRankings(data);
          }
      } catch (err) {
          console.error('Failed to fetch rankings:', err);
      }
  };

  // 랭킹 창이 열려있으면 자동 업데이트
  useEffect(() => {
      if (!isRankingOpen) return;

      // 처음 열 때 한번 로드
      fetchRankings(rankingType);

      // 5초마다 자동 업데이트
      const interval = setInterval(() => {
          fetchRankings(rankingType);
      }, 5000);

      return () => clearInterval(interval);
  }, [isRankingOpen, rankingType]);

  // 미션 완료 자동 체크 (stats 변경 시)
  useEffect(() => {
      if (!player.stats) return;

      // 모든 미션을 체크하고 완료된 미션의 isCompleted 설정
      const updatedProgress = player.missionProgress.map(mp => {
          const mission = GameLogic.MISSION_TEMPLATES.find(m => m.id === mp.missionId);
          if (!mission || mp.isRewarded) return mp;

          const currentValue = GameLogic.getMissionProgress(mission, player.stats);
          const isCompleted = currentValue >= mission.targetValue;

          // 완료 상태가 변경되었으면 업데이트
          if (isCompleted && !mp.isCompleted) {
              return { ...mp, isCompleted: true };
          }

          return mp;
      });

      // 변경사항이 있으면 업데이트
      const hasChanges = updatedProgress.some((mp, idx) =>
          mp.isCompleted !== player.missionProgress[idx].isCompleted
      );

      if (hasChanges) {
          setPlayer(p => ({ ...p, missionProgress: updatedProgress }));
      }
  }, [player.stats]);

  // --- LOGOUT ---
  const handleLogout = () => {
      setShowExitConfirm(true);
  };

  const confirmExit = async () => {
      // 자동 저장 후 종료
      await saveGame();

      // Clear localStorage
      localStorage.removeItem('authToken');
      localStorage.removeItem('nickname');
      localStorage.removeItem('username');
      localStorage.removeItem('raidStartTime');

      // Disconnect socket
      if (socket) {
          socket.disconnect();
      }

      // Reset ALL game state to initial values
      const initialSwords = [GameLogic.createSword(0), GameLogic.createSword(0)];
      setSwords(initialSwords);
      setActiveSwordId(initialSwords[0].id);
      setPlayer({
          username: '',
          isAdmin: false,
          gold: 0,
          ruby: 0,
          protectionScrolls: 0,
          artifacts: GameLogic.INITIAL_ARTIFACTS,
          unlockedSlots: {},
          maxConcurrentSlots: 1,
          stats: GameLogic.createInitialStats(),
          missionProgress: GameLogic.initializeMissionProgress(),
          earnedBadges: [],
          selectedBadge: null,
          profileImage: null
      });
      setDeployments([]);
      setZoneStates([]);
      setLocation('HOME');
      setActiveDungeonId(1);
      setAutoSettings({
          isAutoBuying: false, targetBuyId: null, enhanceSpeed: 2000, enhanceSpeedLevel: 1,
          buySpeed: 3000, buySpeedLevel: 1, concurrentEnhanceLevel: 1,
          autoEnhanceEnabled: false, autoMinLevel: 0, autoTargetLevel: 10, includeGrades: ['NORMAL', 'RARE'],
          includeSkilled: 'ALL', useProtectionScrolls: false, stopWhenScrollsOut: false, savedSellFilter: null, activeTargetLevel: null
      });
      setSessionStats({ goldGained: 0, rubyGained: 0, itemsFound: 0, startTime: Date.now() });
      setIsLoggedIn(false);
      setAuthToken(null);
      setSocket(null);
      setOnlineUsersList([]);
      setAnnouncements([]);
      setShowExitConfirm(false);
  };

  // 전체화면 모드
  const toggleFullscreen = () => {
      if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen().catch(err => {
          });
      } else {
          document.exitFullscreen();
      }
  };

  // 모바일에서 자동 전체화면 제안 (로그인 2초 후)
  useEffect(() => {
      const isMobile = /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent);
      if (isMobile && isLoggedIn && !document.fullscreenElement) {
          const hasAsked = localStorage.getItem('fullscreenAsked');
          if (!hasAsked) {
              setTimeout(() => {
                  if (window.confirm('전체화면으로 전환하시겠습니까?\n(더 나은 게임 경험을 제공합니다)')) {
                      toggleFullscreen();
                  }
                  localStorage.setItem('fullscreenAsked', 'true');
              }, 2000);
          }
      }
  }, [isLoggedIn]);

  // --- LOGIN & DATA LOADING ---
  const handleLoginSuccess = (token: string, nickname: string, username: string, savedGameData: any) => {
      // Save token to localStorage for auto-login
      localStorage.setItem('authToken', token);
      localStorage.setItem('nickname', nickname);
      localStorage.setItem('username', username);

      setAuthToken(token);
      setActualUsername(username);
      const isAdmin = username === '365850' || nickname.toLowerCase() === 'admin' || nickname.toUpperCase() === 'GM';
      
      // Load Data if exists
      if (savedGameData) {
          console.log("Loading saved data...");
          // 기존 검들의 이름, 설명, 공격력 업데이트 (등급 보너스 적용)
          const updatedSwords = (savedGameData.swords || [GameLogic.createSword(0)]).map((sword: Sword) => ({
              ...sword,
              name: GameLogic.getSwordName(sword.level, sword.transcendence),
              description: GameLogic.getSwordDescription(sword.level),
              attack: GameLogic.getSwordAttack(sword.level, sword.transcendence, sword.grade)
          }));
          setSwords(updatedSwords);

          // 슬롯 데이터 마이그레이션: 기본값보다 작은 슬롯을 삭제해서 기본값 사용하도록
          const migratedSlots = { ...(savedGameData.player?.unlockedSlots || {}) };
          let migrationCount = 0;


          // 레이드 슬롯 체크
          const raidKey = `${RAID_DUNGEON_ID}_0`;
          if (migratedSlots[raidKey] !== undefined && migratedSlots[raidKey] < GameLogic.RAID_DUNGEON.defaultSwordsPerZone) {
              delete migratedSlots[raidKey]; // 삭제해서 기본값 사용하도록
              migrationCount++;
          }

          // 일반 던전 슬롯 체크
          GameLogic.DUNGEONS.forEach(dungeon => {
              for (let z = 0; z < dungeon.zoneCount; z++) {
                  const key = `${dungeon.id}_${z}`;
                  if (migratedSlots[key] !== undefined && migratedSlots[key] < dungeon.defaultSwordsPerZone) {
                      delete migratedSlots[key]; // 삭제해서 기본값 사용하도록
                      migrationCount++;
                  }
              }
          });


          // Migrate old stats to include new fields
          const migratedStats = {
              ...GameLogic.createInitialStats(),
              ...(savedGameData.player?.stats || {}),
              totalPlayTime: savedGameData.player?.stats?.totalPlayTime || 0,
              sessionStartTime: Date.now()
          };

          setPlayer({
              ...savedGameData.player,
              username: nickname,
              isAdmin: isAdmin,
              unlockedSlots: migratedSlots,
              stats: migratedStats,
              missionProgress: savedGameData.player?.missionProgress || GameLogic.initializeMissionProgress(),
              earnedBadges: savedGameData.player?.earnedBadges || [],
              selectedBadge: savedGameData.player?.selectedBadge || null,
              profileImage: savedGameData.player?.profileImage || null
          });
          // Migrate old autoSettings to new format
          const migratedAutoSettings = savedGameData.autoSettings ? {
              ...savedGameData.autoSettings,
              includeGrades: savedGameData.autoSettings.includeGrades || ['NORMAL', 'RARE'],
              includeSkilled: savedGameData.autoSettings.includeSkilled || 'ALL',
              stopWhenScrollsOut: savedGameData.autoSettings.stopWhenScrollsOut !== undefined ? savedGameData.autoSettings.stopWhenScrollsOut : false
          } : autoSettings;
          setAutoSettings(migratedAutoSettings);
          setDeployments(savedGameData.deployments || []);
          // Ensure active sword exists
          if (savedGameData.swords && savedGameData.swords.length > 0) {
             setActiveSwordId(savedGameData.swords[0].id);
          }
      } else {
          // New User Init
           setPlayer(prev => ({
               ...prev,
               username: nickname,
               isAdmin,
               gold: 0,
               ruby: 100000, // Starter Gift
               protectionScrolls: 5,
               stats: GameLogic.createInitialStats(),
               missionProgress: GameLogic.initializeMissionProgress()
           }));
      }

      setIsLoggedIn(true);

      // Load announcements from DB
      fetch('/api/announcements')
          .then(res => res.json())
          .then(data => {
              const loaded = data.map((row: any) => ({
                  id: row.id.toString(),
                  type: row.type,
                  message: row.message,
                  timestamp: row.timestamp,
                  from: row.from_user
              }));
              setAnnouncements(loaded);
          })
          .catch(err => console.error('Failed to load announcements:', err));

      // Connect Socket - Use relative path for production (connects to same origin)
      const newSocket = io('/', {
          reconnection: true,
          reconnectionAttempts: Infinity,
          reconnectionDelay: 1000,
          reconnectionDelayMax: 5000,
          timeout: 20000
      });

      newSocket.on('connect', () => {
          setTickerMessage("서버에 접속되었습니다.");
          setIsDisconnected(false);
          setReconnectAttempts(0);

          // Register username if logged in
          if (nickname) {
              newSocket.emit('user_login', { username: nickname });
          }

          // 온라인 유저 목록 요청
          newSocket.emit('request_online_users');
      });

      newSocket.on('disconnect', (reason) => {
          console.log('Socket disconnected:', reason);
          setIsDisconnected(true);
          setTickerMessage("서버 연결이 끊겼습니다.");
      });

      newSocket.on('reconnect_attempt', (attemptNumber) => {
          console.log('Reconnecting... attempt', attemptNumber);
          setReconnectAttempts(attemptNumber);
          setTickerMessage(`재연결 시도 중... (${attemptNumber})`);
      });

      newSocket.on('reconnect', (attemptNumber) => {
          console.log('Reconnected after', attemptNumber, 'attempts');
          setIsDisconnected(false);
          setReconnectAttempts(0);
          setTickerMessage("서버에 다시 접속되었습니다.");

          // Re-register username after reconnect
          if (nickname) {
              newSocket.emit('user_login', { username: nickname });
          }
      });

      newSocket.on('reconnect_error', (error) => {
          console.error('Reconnection error:', error);
      });

      newSocket.on('reconnect_failed', () => {
          console.error('Reconnection failed');
          setTickerMessage("서버 연결 실패");
      });

      newSocket.on('connect_error', () => {
          setTickerMessage("서버 연결 불가");
          setIsDisconnected(true);
      });
      newSocket.on('online_count', (count) => setOnlineUsers(count));
      newSocket.on('guest_count', (count) => setGuestCount(count));
      newSocket.on('online_users_list', (users: string[]) => {
          setOnlineUsersList(users);
      });
      newSocket.on('global_ticker', (data) => {
          // Support both old string format and new object format
          if (typeof data === 'string') {
              setTickerMessage(data);
              setTickerType(null);
          } else {
              // Add type prefix to ticker message
              const prefix = data.type === 'NOTICE' ? '[공지]' : (data.type === 'GUIDE' ? '[안내]' : '');
              setTickerMessage(prefix ? `${prefix} ${data.message}` : data.message);
              setTickerType(data.type);

              // Add to announcements list
              const announcement: Announcement = {
                  id: Math.random().toString(36),
                  type: data.type,
                  message: data.message,
                  timestamp: data.timestamp,
                  from: data.from
              };
              setAnnouncements(prev => [announcement, ...prev].slice(0, 100)); // Keep last 100
          }
      });

      // 실시간 아이템 수신
      newSocket.on('receive_item', (data) => {
          if (data.swordData) {
              setSwords(prev => [...prev, data.swordData]);
              setTickerMessage(`관리자로부터 +${data.swordData.level} 검을 받았습니다!`);
              setTickerType('NOTICE');
              setSessionStats(prev => ({ ...prev, itemsFound: prev.itemsFound + 1 }));
          }
      });

      // 새 채팅 메시지 알림 (채팅방에 있지 않을 때만)
      newSocket.on('chat_message', (data) => {
          // Only increment if not in chat view
          if (stateRef.current.location !== 'CHAT') {
              setUnreadChatCount(prev => Math.min(prev + 1, 99));
          }
      });

      // 관리자로부터 골드/루비/주문서 실시간 업데이트
      newSocket.on('admin_currency_update', (data) => {
          console.log('[Client] Received admin_currency_update:', data);
          setPlayer(prev => ({
              ...prev,
              gold: data.gold !== undefined ? prev.gold + data.gold : prev.gold,
              ruby: data.ruby !== undefined ? prev.ruby + data.ruby : prev.ruby,
              protectionScrolls: data.protectionScrolls !== undefined ? prev.protectionScrolls + data.protectionScrolls : prev.protectionScrolls
          }));
          if (data.message) {
              setTickerMessage(data.message);
          } else {
              setTickerMessage(`관리자가 재화를 지급했습니다!`);
          }
          setTickerType('NOTICE');
      });

      // 관리자가 닉네임 변경 시 실시간 반영
      newSocket.on('nickname_changed', (data: { newNickname: string, message: string }) => {
          console.log('[Client] Nickname changed:', data);
          setPlayer(prev => ({
              ...prev,
              nickname: data.newNickname
          }));
          setTickerMessage(data.message);
          setTickerType('NOTICE');
      });

      setSocket(newSocket);
  };

  // --- AUTO SAVE ---
  const saveGame = async (useKeepalive = false) => {
      const { authToken, swords, player, autoSettings, deployments } = stateRef.current;
      if (!authToken) return;

      setIsSaving(true);
      const gameData = {
          swords,
          player: { ...player, username: undefined, isAdmin: undefined }, // Don't save session specific info
          autoSettings,
          deployments
      };

      try {
          // Use keepalive for page unload to ensure request completes
          await fetch('/api/save', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${authToken}`
              },
              body: JSON.stringify({ gameData }),
              keepalive: useKeepalive // Keeps request alive even after page closes
          });
      } catch (e) {
          console.error("Save failed", e);
      } finally {
          setTimeout(() => setIsSaving(false), 1000);
      }
  };

  // Auto save on important actions (debounced)
  const autoSaveDebounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerAutoSave = useCallback(() => {
      if (autoSaveDebounceTimer.current) clearTimeout(autoSaveDebounceTimer.current);
      autoSaveDebounceTimer.current = setTimeout(() => {
          saveGame();
      }, 3000); // 3초 후 저장 (연속 액션 시 마지막 것만 저장)
  }, []);

  useEffect(() => {
      if (isLoggedIn) {
          saveTimer.current = setInterval(saveGame, 30000); // Save every 30 seconds
      }
      return () => { if (saveTimer.current) clearInterval(saveTimer.current); };
  }, [isLoggedIn]);

  // 중요한 상태 변경 시 자동 저장 (골드/루비 제외 - 전투 중 과부하 방지)
  useEffect(() => {
      if (isLoggedIn && swords.length > 0) {
          triggerAutoSave();
      }
  }, [swords.length, deployments.length, Object.keys(player.unlockedSlots).length]); // 검 개수, 배치, 슬롯 업그레이드

  // Reset unread chat count when entering chat
  useEffect(() => {
      if (location === 'CHAT') {
          setUnreadChatCount(0);
      }
  }, [location]);

  // Check for new badges (칭호 획득 체크)
  useEffect(() => {
      if (!isLoggedIn) return;

      const newlyEarnedBadges = BadgeService.checkEarnedBadges(player.stats, swords);
      const previousBadges = player.earnedBadges;

      // 새로 획득한 칭호가 있는지 확인
      const newBadges = newlyEarnedBadges.filter(id => !previousBadges.includes(id));

      if (newBadges.length > 0) {
          setPlayer(p => ({ ...p, earnedBadges: newlyEarnedBadges }));

          // 첫 칭호 획득 시 자동 장착
          if (!player.selectedBadge && newBadges.length > 0) {
              const firstBadge = BadgeService.getBadgeById(newBadges[0]);
              if (firstBadge) {
                  setPlayer(p => ({ ...p, selectedBadge: newBadges[0] }));
                  showAlert(`🎉 새 칭호 획득: ${firstBadge.icon} ${firstBadge.name}`);
              }
          } else {
              // 이미 칭호가 있으면 알림만
              newBadges.forEach(badgeId => {
                  const badge = BadgeService.getBadgeById(badgeId);
                  if (badge) {
                      showAlert(`🎉 새 칭호 획득: ${badge.icon} ${badge.name}`);
                  }
              });
          }
      }
  }, [player.stats, swords.length, isLoggedIn]);

  // --- AUTO LOGIN ---
  useEffect(() => {
      const tryAutoLogin = async () => {
          const savedToken = localStorage.getItem('authToken');

          if (savedToken && !isLoggedIn) {
              try {
                  // Verify token and get user data
                  const res = await fetch('/api/me', {
                      method: 'GET',
                      headers: {
                          'Authorization': `Bearer ${savedToken}`
                      }
                  });

                  if (res.ok) {
                      const data = await res.json();
                      // Token is valid, auto-login
                      handleLoginSuccess(savedToken, data.nickname, data.username, data.gameData);
                  } else {
                      // Token invalid, clear localStorage
                      localStorage.removeItem('authToken');
                      localStorage.removeItem('nickname');
                      localStorage.removeItem('username');
                  }
              } catch (err) {
                  console.error('Auto-login failed:', err);
                  localStorage.removeItem('authToken');
                  localStorage.removeItem('nickname');
                  localStorage.removeItem('username');
              }
          }
      };

      tryAutoLogin();
  }, []);

  // Page Visibility API - Reconnect when tab becomes visible
  useEffect(() => {
      const handleVisibilityChange = () => {
          if (document.visibilityState === 'visible' && socket) {
              // Check if socket is disconnected and try to reconnect
              if (!socket.connected) {
                  console.log('Tab visible - attempting to reconnect...');
                  socket.connect();
              }
          }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);
      return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [socket]);

  // Save before page unload (refresh, close, navigation)
  useEffect(() => {
      const handleBeforeUnload = (e: BeforeUnloadEvent) => {
          if (isLoggedIn) {
              // Use keepalive to ensure save completes even after page closes
              saveGame(true);
          }
      };

      const handlePageHide = (e: PageTransitionEvent) => {
          if (isLoggedIn) {
              // pagehide is more reliable than beforeunload
              // Also use keepalive for page hide
              saveGame(true);
          }
      };

      const handleVisibilityHide = () => {
          if (isLoggedIn && document.visibilityState === 'hidden') {
              // Save when tab becomes hidden (user switched tabs, minimized window, etc.)
              saveGame(true);
          }
      };

      window.addEventListener('beforeunload', handleBeforeUnload);
      window.addEventListener('pagehide', handlePageHide);
      document.addEventListener('visibilitychange', handleVisibilityHide);

      return () => {
          window.removeEventListener('beforeunload', handleBeforeUnload);
          window.removeEventListener('pagehide', handlePageHide);
          document.removeEventListener('visibilitychange', handleVisibilityHide);
      };
  }, [isLoggedIn]);


  // --- HELPER & ACTIONS (Rest is similar to before, updated `emitAction`) ---
  const emitAction = (message: string, type: 'ACTION' | 'ENHANCE' = 'ACTION') => {
      if (stateRef.current.socket?.connected) {
          stateRef.current.socket.emit('player_action', { message, username: stateRef.current.player.username, type });
      }
  };

  const handleAdminAnnounce = () => {
      if (!adminNoticeText.trim() || !socket) return;
      socket.emit('admin_announce', { message: adminNoticeText, type: adminNoticeType, from: player.username });
      setAdminNoticeText("");
      setIsAdminInputOpen(false);
  };

  const handleSendSword = async (targetUsername: string, level: number, transcendence: number) => {
      if (!targetUsername.trim() || !authToken) return;

      const newSword = GameLogic.createSword(level);
      newSword.transcendence = transcendence;

      try {
          const response = await fetch('/api/admin/send-sword', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${authToken}`
              },
              body: JSON.stringify({
                  targetUsername,
                  swordData: newSword
              })
          });

          const data = await response.json();
          if (data.success) {
              // 소켓으로 실시간 전송
              socket?.emit('admin_send_item', {
                  targetUsername,
                  swordData: newSword
              });
              setIsAdminSendItemOpen(false);
          } else {
              showAlert('전송 실패: ' + (data.error || '알 수 없는 오류'));
          }
      } catch (error) {
          showAlert('전송 실패: 네트워크 오류');
      }
  };

  const handleGenerateAllAssets = async () => {
      if (!window.confirm("모든 던전 배경 생성을 시작하시겠습니까? (시간이 소요됩니다)")) return;
      
      const allDungeons = [GameLogic.RAID_DUNGEON, ...GameLogic.DUNGEONS];
      
      for (const d of allDungeons) {
          if (dungeonImages[d.id]) continue; // Skip existing
          setGeneratingDungeonId(d.id);
          const base64 = await GeminiService.generateDungeonBackground(d.name);
          if (base64) {
              setDungeonImages(prev => ({ ...prev, [d.id]: base64 }));
          }
          await new Promise(r => setTimeout(r, 2000)); // Delay between calls
      }
      setGeneratingDungeonId(null);
      showAlert("배경 이미지 생성 완료!");
  };

  const handleDownloadAssets = () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dungeonImages));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href", dataStr);
      downloadAnchorNode.setAttribute("download", "dungeon_assets.json");
      document.body.appendChild(downloadAnchorNode);
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
  };

  // Re-use existing logic
  const forgeSwords = useMemo(() => swords.filter(s => !deployments.some(d => d.swordId === s.id)), [swords, deployments]);

  // Clear active sword if it no longer exists or is deployed
  useEffect(() => {
      const currentActive = swords.find(s => s.id === activeSwordId);
      const isDeployed = deployments.some(d => d.swordId === activeSwordId);
      if (activeSwordId && (!currentActive || isDeployed)) {
          setActiveSwordId('');
      }
  }, [deployments, swords, activeSwordId]);

  const activeSword = swords.find(s => s.id === activeSwordId);

  const usedSlots = new Set(swords.map(s => `L${s.level}T${s.transcendence}`)).size;
  const accountCP = swords.reduce((acc, s) => acc + s.attack, 0);
  const activeSwordCost = activeSword ? GameLogic.getUpgradeCost(activeSword.level) : 0;
  const successRate = activeSword ? GameLogic.getSuccessRate(activeSword.level) : 0;
  const failRate = 100 - successRate;
  const destroyChanceOnFail = activeSword ? GameLogic.getDestroyChanceOnFail(activeSword.level) * 100 : 0;
  const actualDestroyChance = (failRate * destroyChanceOnFail) / 100; // 실제 파괴될 확률
  const isTargetActive = autoSettings.activeTargetLevel !== null;
  const isBatchActive = isTargetActive;

  // Calculate actual income per second based on combat gains only (5 second average)
  const totalIncome = useMemo(() => {
    if (incomeHistory.length < 6) { // Need at least 6 seconds of data
      return { goldPerSecond: 0, rubyPerSecond: 0 };
    }

    const newestEntry = incomeHistory[incomeHistory.length - 1];
    // Get entry from 5 seconds ago (5 entries back, since we sample every 1 second)
    const oldEntry = incomeHistory[incomeHistory.length - 6];

    const timeDiff = (newestEntry.timestamp - oldEntry.timestamp) / 1000; // seconds

    if (timeDiff < 3) { // Need at least 3 seconds
      return { goldPerSecond: 0, rubyPerSecond: 0 };
    }

    // Calculate gains from combat (difference in goldGained, not total gold)
    const goldGain = newestEntry.goldGained - oldEntry.goldGained;
    const rubyGain = newestEntry.rubyGained - oldEntry.rubyGained;

    return {
      goldPerSecond: goldGain > 0 ? goldGain / timeDiff : 0,
      rubyPerSecond: rubyGain > 0 ? rubyGain / timeDiff : 0
    };
  }, [incomeHistory]); 

  const cycleSword = (direction: 'prev' | 'next') => {
      if (forgeSwords.length === 0) return;
      let currentIndex = forgeSwords.findIndex(s => s.id === activeSwordId);
      if (currentIndex === -1) currentIndex = 0;
      let nextIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
      if (nextIndex >= forgeSwords.length) nextIndex = 0;
      if (nextIndex < 0) nextIndex = forgeSwords.length - 1;
      setActiveSwordId(forgeSwords[nextIndex].id);
  };

  const handleRecall = (deploymentId: string) => setDeployments(prev => prev.filter(d => d.id !== deploymentId));
  const handleRecallAndEnhance = (swordId: string) => {
      setDeployments(prev => prev.filter(d => d.swordId !== swordId));
      setActiveSwordId(swordId);
      setLocation('HOME');
  };
  const handleSell = (sword: Sword) => {
    setPlayer(p => ({ ...p, gold: p.gold + GameLogic.getSellPrice(sword) }));
    setSwords(prev => prev.filter(s => s.id !== sword.id));
    if (activeSwordId === sword.id) setActiveSwordId('');
  };
  const handleEnhance = () => {
    if (isEnhancing) return;
    let sword = activeSword;
    if (!sword) return;
    const cost = GameLogic.getUpgradeCost(sword.level);
    if (player.gold < cost) {
        setEnhanceMsg("골드가 부족합니다.");
        if (autoSettings.activeTargetLevel !== null) setAutoSettings(prev => ({ ...prev, activeTargetLevel: null }));
        return;
    }
    setPlayer(p => ({ ...p, gold: p.gold - cost }));
    setIsEnhancing(true);
    setEnhanceMsg("강화 시도 중...");
    setTimeout(() => {
        const hasProtection = player.protectionScrolls > 0;
        const result = GameLogic.attemptEnhance(sword!, hasProtection);

        // Track enhance attempt
        setPlayer(p => ({
            ...p,
            stats: {
                ...p.stats,
                enhanceCount: p.stats.enhanceCount + 1
            }
        }));

        if (result.protected) {
            setPlayer(p => ({ ...p, protectionScrolls: Math.max(0, p.protectionScrolls - 1) }));
            setEnhanceMsg("파괴 방지 주문서 사용!");
            setSwords(prev => prev.map(s => s.id === sword!.id ? result.newSword : s));
        } else if (result.destroyed) {
            setSwords(prev => prev.filter(s => s.id !== sword!.id));
            setEnhanceMsg("파괴되었습니다...");
            emitAction(`${player.username}님의 +${sword!.level} 무기가 파괴되었습니다...`);
            if (autoSettings.activeTargetLevel !== null) setAutoSettings(prev => ({ ...prev, activeTargetLevel: null }));
        } else {
            setSwords(prev => prev.map(s => s.id === sword!.id ? result.newSword : s));
            if (result.success) {
                setEnhanceMsg(`성공! +${result.newSword.level}`);

                // Track enhance success and max level
                setPlayer(p => ({
                    ...p,
                    stats: {
                        ...p.stats,
                        enhanceSuccess: p.stats.enhanceSuccess + 1,
                        maxLevelEverAchieved: Math.max(p.stats.maxLevelEverAchieved, result.newSword.level)
                    }
                }));

                // 40강 이상부터 2강 단위로만 알림
                if (result.newSword.level >= 40 && result.newSword.level % 2 === 0) {
                    emitAction(`${player.username}님이 ${result.newSword.name} +${result.newSword.level} 강화에 성공했습니다!`, 'ENHANCE');
                }
                if (autoSettings.activeTargetLevel !== null && result.newSword.level >= autoSettings.activeTargetLevel) setAutoSettings(prev => ({ ...prev, activeTargetLevel: null }));
            } else {
                setEnhanceMsg("실패...");
            }
        }
        setIsEnhancing(false);
    }, 500); 
  };
  const handleTranscendence = (sword: Sword) => {
      if (sword.level < 60) return;
      if (window.confirm("초월하시겠습니까?")) {
          const newSword = GameLogic.attemptTranscendence(sword);
          setSwords(prev => prev.map(s => s.id === sword.id ? newSword : s));
          setEnhanceMsg("초월 성공! ★ 추가");
          emitAction(`${player.username}님이 무기 초월에 성공했습니다!`);
      }
  };
  const handleUnlockSlot = (dungeonId: number, zoneIndex: number, cost: number) => {
      if (player.gold < cost) return showAlert("골드가 부족합니다.");

      // 던전 찾기 (레이드 포함)
      const dungeon = dungeonId === RAID_DUNGEON_ID ? GameLogic.RAID_DUNGEON : GameLogic.DUNGEONS.find(d => d.id === dungeonId);
      const slotKey = `${dungeonId}_${zoneIndex}`;
      const savedSlots = player.unlockedSlots[slotKey];
      // 저장된 값이 기본값보다 작으면 기본값부터 시작 (밸런스 패치 대응)
      const currentSlots = savedSlots ? Math.max(savedSlots, dungeon?.defaultSwordsPerZone || 4) : (dungeon?.defaultSwordsPerZone || 4);
      const newSlots = currentSlots + 1;


      setPlayer(p => {
          const updated = {
              ...p,
              gold: p.gold - cost,
              unlockedSlots: { ...p.unlockedSlots, [slotKey]: newSlots }
          };
          return updated;
      });

      // 슬롯 업그레이드는 즉시 저장
      setTimeout(() => {
          saveGame();
      }, 500);
  };
  const handleGenerateDungeonImage = async (dungeonId: number, name: string) => {
      if (dungeonImages[dungeonId]) return; 
      const imageBase64 = await GeminiService.generateDungeonBackground(name);
      if (imageBase64) setDungeonImages(prev => ({ ...prev, [dungeonId]: imageBase64 }));
  };
  const handleBuy = (item: ShopItem, quantity: number = 1) => {
    let totalCost = item.price * quantity;
    if (item.currency === 'GOLD' && player.gold < totalCost) return;
    if (item.currency === 'RUBY' && player.ruby < totalCost) return;
    if (item.type === 'SWORD') {
        if (swords.length + quantity > MAX_ITEM_CAP) return showAlert("인벤토리가 가득 찼습니다.");
        const hasThisLevel = swords.some(s => s.level === (item.baseLevel || 0));
        if (!hasThisLevel && usedSlots >= INVENTORY_SLOTS) return showAlert("슬롯이 부족합니다.");
    }
    if (item.type === 'UPGRADE') {
         if (item.id === 'up_auto_enhance' && autoSettings.enhanceSpeedLevel >= (item.maxLevel || 99)) return;
         if (item.id === 'up_auto_buy' && autoSettings.buySpeedLevel >= (item.maxLevel || 99)) return;
         if (item.id === 'up_parallel_enhance' && player.maxConcurrentSlots >= 3) return;
    }

    // Track shop purchase
    setPlayer(p => ({
        ...p,
        gold: item.currency === 'GOLD' ? p.gold - totalCost : p.gold,
        ruby: item.currency === 'RUBY' ? p.ruby - totalCost : p.ruby,
        stats: {
            ...p.stats,
            shopPurchases: p.stats.shopPurchases + 1
        }
    }));

    if (item.type === 'SWORD') {
        const newSwords = [];
        for (let i = 0; i < quantity; i++) newSwords.push(GameLogic.createSword(item.baseLevel || 0));
        setSwords(prev => [...prev, ...newSwords]);
        if (swords.length === 0 && newSwords.length > 0) setActiveSwordId(newSwords[0].id);

        // Track sword collection
        setPlayer(p => ({
            ...p,
            stats: {
                ...p.stats,
                totalSwordsCollected: p.stats.totalSwordsCollected + quantity
            }
        }));
    } else if (item.type === 'UPGRADE') {
        for (let i = 0; i < quantity; i++) {
             if (item.id === 'up_auto_enhance') setAutoSettings(prev => ({ ...prev, enhanceSpeed: Math.max(100, prev.enhanceSpeed * 0.9), enhanceSpeedLevel: prev.enhanceSpeedLevel + 1 }));
             if (item.id === 'up_auto_buy') setAutoSettings(prev => ({ ...prev, buySpeed: Math.max(500, prev.buySpeed * 0.9), buySpeedLevel: prev.buySpeedLevel + 1 }));
             if (item.id === 'up_parallel_enhance') {
                setPlayer(prev => ({ ...prev, maxConcurrentSlots: Math.min(3, prev.maxConcurrentSlots + 1) }));
                setAutoSettings(prev => ({ ...prev, concurrentEnhanceLevel: prev.concurrentEnhanceLevel + 1 }));
            }
        }
    } else if (item.type === 'CONSUMABLE') {
        if (item.id === 'protection_scroll') {
            setPlayer(p => ({ ...p, protectionScrolls: (p.protectionScrolls || 0) + quantity }));
        } else if (item.id === 'protection_scroll_100') {
            setPlayer(p => ({ ...p, protectionScrolls: (p.protectionScrolls || 0) + 100 * quantity }));
        }
    }
  };

  const handleExchangeGoldToRuby = (goldAmount: number) => {
      if (player.gold < goldAmount) return;
      const rubyAmount = Math.floor(goldAmount / 200000); // 20만 골드 = 1루비
      setPlayer(p => ({
          ...p,
          gold: p.gold - goldAmount,
          ruby: p.ruby + rubyAmount,
          stats: {
              ...p.stats,
              exchangeUses: p.stats.exchangeUses + 1
          }
      }));
      setSessionStats(prev => ({ ...prev, rubyGained: prev.rubyGained + rubyAmount }));
  };

  const handleUpgradeArtifact = (targetArt: Artifact, levels: number) => {
      let newArts = [...player.artifacts];
      let currentRuby = player.ruby;
      let artIdx = newArts.findIndex(a => a.id === targetArt.id);
      if (artIdx === -1) return;
      for (let i = 0; i < levels; i++) {
          const art = newArts[artIdx];
          const cost = GameLogic.getArtifactCost(art);
          if (currentRuby >= cost && art.level < art.maxLevel) {
              currentRuby -= cost;
              newArts[artIdx] = { ...art, level: art.level + 1 };
          } else break;
      }
      setPlayer(p => ({ ...p, ruby: currentRuby, artifacts: newArts }));
  };

  const handleClaimMissionReward = (missionId: string) => {
      const mission = GameLogic.MISSION_TEMPLATES.find(m => m.id === missionId);
      if (!mission) return;

      const progress = player.missionProgress.find(p => p.missionId === missionId);
      if (!progress || progress.isRewarded) return;

      // Check if mission is actually completed by calculating current progress
      const currentValue = GameLogic.getMissionProgress(mission, player.stats);
      const isCompleted = currentValue >= mission.targetValue;
      if (!isCompleted) return;

      // Give rewards
      const goldReward = mission.reward.gold || 0;
      const rubyReward = mission.reward.ruby || 0;
      const scrollReward = mission.reward.protectionScrolls || 0;

      setPlayer(p => ({
          ...p,
          gold: p.gold + goldReward,
          ruby: p.ruby + rubyReward,
          protectionScrolls: p.protectionScrolls + scrollReward,
          missionProgress: p.missionProgress.map(mp =>
              mp.missionId === missionId ? { ...mp, isCompleted: true, isRewarded: true } : mp
          )
      }));

      // Send announcement
      const rewardText = [
          goldReward > 0 ? `골드 ${formatCurrency(goldReward)}` : '',
          rubyReward > 0 ? `루비 ${formatCurrency(rubyReward)}` : '',
          scrollReward > 0 ? `주문서 ${scrollReward}장` : ''
      ].filter(Boolean).join(', ');

      emitAction(`${player.username}님이 미션 "${mission.name}" 보상을 받았습니다! (${rewardText})`);
  };

  const handleDeploySword = (sword: Sword) => {
      if (deployTargetZone === null || deployTargetDungeonId === null) return;

      // deployTargetDungeonId 사용 (저장된 던전 ID)
      const targetDungeonId = deployTargetDungeonId;
      const dungeon = targetDungeonId === RAID_DUNGEON_ID ? GameLogic.RAID_DUNGEON : GameLogic.DUNGEONS.find(d => d.id === targetDungeonId);
      if (!dungeon) return;

      const currentZoneDeploys = deployments.filter(d => d.dungeonId === dungeon.id && d.zoneIndex === deployTargetZone);

      // 슬롯 키 생성
      const slotKey = `${dungeon.id}_${deployTargetZone}`;
      const savedSlots = player.unlockedSlots[slotKey];
      // 저장된 값이 기본값보다 작으면 기본값 사용 (밸런스 패치 대응)
      const unlockedCount = savedSlots ? Math.max(savedSlots, dungeon.defaultSwordsPerZone) : dungeon.defaultSwordsPerZone;


      if (currentZoneDeploys.length >= unlockedCount) {
          showAlert(`슬롯 가득 참\n\n현재: ${currentZoneDeploys.length} / ${unlockedCount}`);
          return;
      }

      setDeployments(prev => [...prev, { id: GameLogic.generateId(), dungeonId: dungeon.id, zoneIndex: deployTargetZone, swordId: sword.id, lastAttackTime: Date.now(), lastSkillTime: 0 }]);
      setDeployTargetZone(null);
      setDeployTargetDungeonId(null);
      setLocation(targetDungeonId === RAID_DUNGEON_ID ? 'RAID' : 'DUNGEON');
  };
  const handleUnassignAll = () => setDeployments(prev => prev.filter(d => d.dungeonId !== (location === 'RAID' ? RAID_DUNGEON_ID : activeDungeonId)));
  const handleAutoDeploy = (targetDungeonId: number) => {
        const dungeon = targetDungeonId === RAID_DUNGEON_ID ? GameLogic.RAID_DUNGEON : GameLogic.DUNGEONS.find(d => d.id === targetDungeonId);
        if(!dungeon) return;
        const undeployed = swords.filter(s => !deployments.some(dep => dep.swordId === s.id)).sort((a,b) => b.attack - a.attack);
        if(undeployed.length === 0) return showAlert("배치할 수 있는 무기가 없습니다.");
        const newDeps: Deployment[] = [];
        let sIdx = 0;
        for(let z=0; z<dungeon.zoneCount; z++) {
            const used = deployments.filter(d => d.dungeonId === dungeon.id && d.zoneIndex === z).length;
            const slotKey = `${dungeon.id}_${z}`;
            const savedSlots = player.unlockedSlots[slotKey];
            // 저장된 값이 기본값보다 작으면 기본값 사용 (밸런스 패치 대응)
            const unlockedCount = savedSlots ? Math.max(savedSlots, dungeon.defaultSwordsPerZone) : dungeon.defaultSwordsPerZone;
            for(let k=0; k<(unlockedCount - used); k++) {
                if(sIdx < undeployed.length) {
                    newDeps.push({ id: GameLogic.generateId(), dungeonId: dungeon.id, zoneIndex: z, swordId: undeployed[sIdx].id, lastAttackTime: Date.now(), lastSkillTime: 0 });
                    sIdx++;
                }
            }
        }
        if (newDeps.length > 0) setDeployments(p => [...p, ...newDeps]);
        else showAlert("빈 슬롯이 없습니다.");
  };
  const startRaid = () => {
      const startTime = Date.now();
      setRaidTimeLeft(60);
      setIsRaidActive(true);
      setRaidResult(null);
      // 레이드 시작 시간 저장
      localStorage.setItem('raidStartTime', startTime.toString());
      emitAction(`${player.username}님이 월드 보스 레이드를 시작했습니다!`);
  };

  // --- LOOPS (Combat, Raid, AutoBuy, AutoEnhance) ---
  // (Reduced to save space, logic is identical to previous version, just ensuring stateRef is used)
  // 레이드 상태 복구 (새로고침 시)
  useEffect(() => {
      const savedRaidStart = localStorage.getItem('raidStartTime');
      if (savedRaidStart) {
          const startTime = parseInt(savedRaidStart);
          const elapsed = Math.floor((Date.now() - startTime) / 1000);
          const remaining = 60 - elapsed;

          if (remaining > 0) {
              // 아직 시간이 남았으면 레이드 재개
              setRaidTimeLeft(remaining);
              setIsRaidActive(true);
          } else {
              // 시간 초과 - 실패 처리
              localStorage.removeItem('raidStartTime');
              setRaidResult('failed');
          }
      }
  }, []);

  useEffect(() => {
      if (raidTimer.current) clearInterval(raidTimer.current);
      if (isRaidActive && raidTimeLeft > 0) {
          raidTimer.current = setInterval(() => {
              setRaidTimeLeft(p => {
                  if (p <= 1) {
                      setIsRaidActive(false);
                      setRaidResult('failed'); // 시간 초과로 실패
                      localStorage.removeItem('raidStartTime');
                      return 0;
                  }
                  return p - 1;
              });
          }, 1000);
      } else if (raidTimeLeft <= 0 && isRaidActive) {
          setIsRaidActive(false);
          setRaidResult('failed');
          localStorage.removeItem('raidStartTime');
      }
      return () => { if (raidTimer.current) clearInterval(raidTimer.current); };
  }, [isRaidActive, raidTimeLeft]);

  useEffect(() => {
    if (combatTimer.current) clearInterval(combatTimer.current);
    combatTimer.current = setInterval(() => {
        const now = Date.now();
        const { deployments: currentDeploys, swords: currentSwords, zoneStates: currentZones, player: currentPlayer, isRaidActive } = stateRef.current;
        const atkArtifact = currentPlayer.artifacts.find(a => a.effectType === 'ATK_MULT');
        const goldArtifact = currentPlayer.artifacts.find(a => a.effectType === 'GOLD_MULT');
        const critArtifact = currentPlayer.artifacts.find(a => a.effectType === 'CRIT_DMG_ADD');
        const atkMult = 1 + (atkArtifact ? GameLogic.getArtifactEffectValue(atkArtifact) / 100 : 0);
        const goldMult = 1 + (goldArtifact ? GameLogic.getArtifactEffectValue(goldArtifact) / 100 : 0);
        const critDmgAdd = critArtifact ? GameLogic.getArtifactEffectValue(critArtifact) / 100 : 0;
        let goldGained = 0; let rubyGained = 0; let deploysChanged = false; let zonesChanged = false;
        const activeDungeonIds = new Set<number>();
        if (location === 'RAID') activeDungeonIds.add(RAID_DUNGEON_ID); else activeDungeonIds.add(activeDungeonId);
        currentDeploys.forEach(d => activeDungeonIds.add(d.dungeonId));
        let nextZones = [...currentZones];

        activeDungeonIds.forEach(dId => {
            const dungeon = dId === RAID_DUNGEON_ID ? GameLogic.RAID_DUNGEON : GameLogic.DUNGEONS.find(d => d.id === dId);
            if (!dungeon || (dId === RAID_DUNGEON_ID && !isRaidActive)) return;
            for (let zIdx = 0; zIdx < dungeon.zoneCount; zIdx++) {
                if (!nextZones.find(z => z.dungeonId === dId && z.zoneIndex === zIdx)) {
                    // 영역별로 고정된 몬스터 할당
                    // 시작의 숲은 각 영역마다 2개씩 (일반, 보스)
                    const structIdx = dId === 1 ? zIdx * 2 : zIdx % dungeon.structures.length;
                    const m = dungeon.structures[structIdx];
                    nextZones.push({ dungeonId: dId, zoneIndex: zIdx, currentHp: m.maxHp, maxHp: m.maxHp, monsterName: m.name, monsterColor: m.color, monsterType: m.monsterType, structureIndex: structIdx, lastHitTime: 0, floatingTexts: [] });
                    zonesChanged = true;
                }
            }
        });

        const nextDeploys = currentDeploys.map(dep => {
            if (dep.dungeonId === RAID_DUNGEON_ID && !isRaidActive) return dep;
            const sword = currentSwords.find(s => s.id === dep.swordId);
            if (!sword) return dep;
            let updatedDep = { ...dep }; let didAttack = false;
            const zIdx = nextZones.findIndex(z => z.dungeonId === dep.dungeonId && z.zoneIndex === dep.zoneIndex);
            if (zIdx !== -1) {
                const zone = nextZones[zIdx];
                const dungeon = dep.dungeonId === RAID_DUNGEON_ID ? GameLogic.RAID_DUNGEON : GameLogic.DUNGEONS.find(d => d.id === dep.dungeonId);
                const structure = dungeon?.structures[zone.structureIndex] || dungeon?.structures[0];
                if (structure) {
                    if (now - dep.lastAttackTime >= sword.attackSpeed) {
                        const isCrit = Math.random() * 100 < sword.critChance;
                        // Apply artifact bonus BEFORE defense reduction + random variance (90%~110%)
                        const rawAttack = GameLogic.getRandomDamage(sword.attack) * atkMult;
                        let damage = Math.floor(Math.max(1, rawAttack - structure.def) * (isCrit ? (sword.critDamage + critDmgAdd) : 1));
                        if (sword.bonusStat?.type === 'BOSS_DMG' && (structure.monsterType === 'BOSS' || structure.monsterType === 'RAID_BOSS')) damage *= (1 + sword.bonusStat.value / 100);
                        if (sword.bonusStat?.type === 'CRIT_DMG' && isCrit) damage *= (1 + sword.bonusStat.value / 100);
                        // Apply level gap penalty
                        const levelPenalty = GameLogic.getLevelGapPenalty(sword.level, dungeon?.minLevel || 0);
                        damage = Math.floor(damage * levelPenalty);
                        let nextHp = zone.currentHp - damage;
                        const ft: FloatingText = { id: Math.random().toString(), text: damage.toLocaleString(), x: 30 + Math.random() * 40, y: 20 + Math.random() * 20, type: isCrit ? 'CRIT' : 'NORMAL', timestamp: now };
                        nextZones[zIdx] = { ...zone, currentHp: nextHp, lastHitTime: now, floatingTexts: [...zone.floatingTexts.filter(t => now - t.timestamp < 800), ft].slice(-5) };
                        updatedDep.lastAttackTime = now; didAttack = true; zonesChanged = true;
                    }
                    if (sword.skill && now - dep.lastSkillTime >= sword.skill.cooldown) {
                         const dmg = Math.floor(GameLogic.getRandomDamage(sword.attack) * (sword.skill.basePower + (sword.level * 0.1)) * atkMult);
                         nextZones[zIdx].currentHp -= dmg;
                         nextZones[zIdx].floatingTexts.push({ id: Math.random().toString(), text: `${sword.skill.name}! ${dmg.toLocaleString()}`, x: 50, y: 10, type: 'SKILL', timestamp: now });
                         updatedDep.lastSkillTime = now; didAttack = true; zonesChanged = true;
                    }
                    if (nextZones[zIdx].currentHp <= 0) {
                        if (nextZones[zIdx].monsterType === 'RAID_BOSS') {
                            rubyGained += 2000; // 보상 업데이트
                            goldGained += 500000;
                            setIsRaidActive(false);
                            setRaidResult('success'); // 성공!
                            localStorage.removeItem('raidStartTime'); // 레이드 완료
                            nextZones[zIdx].currentHp = structure.maxHp;
                            emitAction(`${currentPlayer.username}님이 월드 보스를 처치했습니다!`);
                            // Track boss kill
                            setPlayer(p => ({ ...p, stats: { ...p.stats, bossKills: p.stats.bossKills + 1 } }));
                        } else {
                            let g = structure.goldReward * goldMult;
                            if (sword.bonusStat?.type === 'GOLD_GAIN') g *= (1 + sword.bonusStat.value / 100);
                            goldGained += Math.floor(g);
                            rubyGained += structure.rubyReward;

                            // Track monster/boss kill
                            const isBoss = structure.monsterType === 'BOSS';
                            setPlayer(p => ({
                                ...p,
                                stats: {
                                    ...p.stats,
                                    monsterKills: p.stats.monsterKills + 1,
                                    bossKills: isBoss ? p.stats.bossKills + 1 : p.stats.bossKills
                                }
                            }));

                            // 시작의 숲은 영역 내에서 일반 or 보스 랜덤, 다른 던전은 순환
                            let nextS;
                            if (dungeon?.id === 1) {
                                // 시작의 숲: 각 영역에서 일반 or 보스 랜덤 (30% 확률로 보스)
                                const zoneBase = zIdx * 2; // Zone 0: 0/1, Zone 1: 2/3...
                                const isBossSpawn = Math.random() < 0.3; // 30% 보스 확률
                                nextS = zoneBase + (isBossSpawn ? 1 : 0); // 짝수(일반), 홀수(보스)
                            } else {
                                // 다른 던전: 전체 순환
                                nextS = (nextZones[zIdx].structureIndex + 1) % (dungeon?.structures.length || 1);
                            }
                            const nextM = dungeon?.structures[nextS] || structure;
                            Object.assign(nextZones[zIdx], { currentHp: nextM.maxHp, maxHp: nextM.maxHp, monsterName: nextM.name, monsterColor: nextM.color, monsterType: nextM.monsterType, structureIndex: nextS });
                        }
                    }
                }
            }
            if (didAttack) { deploysChanged = true; return updatedDep; }
            return dep;
        });
        if (zonesChanged) setZoneStates(nextZones);
        if (deploysChanged) { setDeployments(nextDeploys); stateRef.current.deployments = nextDeploys; }
        if (goldGained > 0 || rubyGained > 0) {
            setPlayer(p => ({
                ...p,
                gold: p.gold + goldGained,
                ruby: p.ruby + rubyGained,
                stats: {
                    ...p.stats,
                    totalGoldEarned: p.stats.totalGoldEarned + goldGained,
                    totalRubyEarned: p.stats.totalRubyEarned + rubyGained
                }
            }));
            setSessionStats(prev => ({ ...prev, goldGained: prev.goldGained + goldGained, rubyGained: prev.rubyGained + rubyGained }));
        }
    }, 100); // Reduced from 50ms to 100ms for better performance
    return () => { if (combatTimer.current) clearInterval(combatTimer.current); };
  }, [activeDungeonId]);

  // Mission Reset Check (every 10 seconds)
  useEffect(() => {
      const resetCheckTimer = setInterval(() => {
          setPlayer(p => {
              let needsUpdate = false;
              let newStats = { ...p.stats };
              let newProgress = [...p.missionProgress];

              // Check daily reset
              if (GameLogic.needsDailyReset(p.stats.lastDailyReset)) {
                  needsUpdate = true;
                  // Reset daily stats
                  newStats.enhanceCount = 0;
                  newStats.enhanceSuccess = 0;
                  newStats.monsterKills = 0;
                  newStats.bossKills = 0;
                  newStats.totalGoldEarned = 0;
                  newStats.totalRubyEarned = 0;
                  newStats.shopPurchases = 0;
                  newStats.exchangeUses = 0;
                  newStats.lastDailyReset = Date.now();

                  // Reset daily mission progress
                  newProgress = newProgress.map(mp => {
                      const mission = GameLogic.MISSION_TEMPLATES.find(m => m.id === mp.missionId);
                      if (mission?.type === 'DAILY') {
                          return { ...mp, currentValue: 0, isCompleted: false, isRewarded: false };
                      }
                      return mp;
                  });
              }

              // Check weekly reset
              if (GameLogic.needsWeeklyReset(p.stats.lastWeeklyReset)) {
                  needsUpdate = true;
                  newStats.lastWeeklyReset = Date.now();

                  // Reset weekly mission progress
                  newProgress = newProgress.map(mp => {
                      const mission = GameLogic.MISSION_TEMPLATES.find(m => m.id === mp.missionId);
                      if (mission?.type === 'WEEKLY') {
                          return { ...mp, currentValue: 0, isCompleted: false, isRewarded: false };
                      }
                      return mp;
                  });
              }

              if (needsUpdate) {
                  return { ...p, stats: newStats, missionProgress: newProgress };
              }
              return p;
          });
      }, 10000); // Check every 10 seconds

      return () => clearInterval(resetCheckTimer);
  }, []);

  // Auto Buy
  useEffect(() => {
      if (autoBuyTimer.current) clearInterval(autoBuyTimer.current);
      if (autoSettings.isAutoBuying && autoSettings.targetBuyId) {
          autoBuyTimer.current = setInterval(() => {
               const { player, autoSettings, swords } = stateRef.current;
               const item = GameLogic.SHOP_ITEMS.find(i => i.id === autoSettings.targetBuyId);
               if (!item) return;
               if (item.type === 'SWORD' && swords.length >= MAX_ITEM_CAP) return;
               const price = item.price;
               if ((item.currency === 'GOLD' && player.gold < price) || (item.currency === 'RUBY' && player.ruby < price)) return;

               // Calculate protection scrolls to add
               let scrollsToAdd = 0;
               if (item.id === 'protection_scroll') scrollsToAdd = 1;
               if (item.id === 'protection_scroll_100') scrollsToAdd = 100;

               setPlayer(p => ({
                   ...p,
                   gold: item.currency === 'GOLD' ? p.gold - price : p.gold,
                   ruby: item.currency === 'RUBY' ? p.ruby - price : p.ruby,
                   protectionScrolls: scrollsToAdd > 0 ? (p.protectionScrolls || 0) + scrollsToAdd : p.protectionScrolls
               }));
               if (item.type === 'SWORD') setSwords(prev => [...prev, GameLogic.createSword(item.baseLevel || 0)]);
          }, autoSettings.buySpeed);
      }
      return () => { if (autoBuyTimer.current) clearInterval(autoBuyTimer.current); };
  }, [autoSettings.isAutoBuying, autoSettings.targetBuyId, autoSettings.buySpeed]);

  // Auto Enhance - 고정 검 추적
  const enhancingIdsRef = useRef<Set<string>>(new Set());
  const [currentEnhancingIds, setCurrentEnhancingIds] = useState<string[]>([]);

  useEffect(() => {
    // Cleanup previous interval if exists
    const previousInterval = autoEnhanceTimer.current;
    if (previousInterval) {
        clearInterval(previousInterval);
        autoEnhanceTimer.current = null;
    }

    if (!autoSettings.autoEnhanceEnabled) {
        // 자동 강화 비활성화 시 추적 초기화
        enhancingIdsRef.current.clear();
        setCurrentEnhancingIds([]);
        return;
    }

    // Start new interval
    const intervalId = setInterval(() => {
        const { swords, player, autoSettings, deployments } = stateRef.current;

              // 1. 현재 강화 중인 검 확인 및 유효성 검사
              // 조건을 만족하지 않는 검은 추적에서 제거
              const currentEnhancing: any[] = [];
              enhancingIdsRef.current.forEach(id => {
                  const sword = swords.find(s => s.id === id);
                  // 검이 없거나, 잠겨있거나, 배치되었거나, 레벨 범위 벗어남 시 제거
                  if (!sword || sword.isLocked || deployments.some(d => d.swordId === sword.id) || sword.level < autoSettings.autoMinLevel || sword.level >= autoSettings.autoTargetLevel) {
                      enhancingIdsRef.current.delete(id);
                  } else {
                      currentEnhancing.push(sword);
                  }
              });

              // 2. 슬롯이 비어있으면 새로운 검 추가
              const maxSlots = Math.min(autoSettings.concurrentEnhanceLevel, player.maxConcurrentSlots);
              if (currentEnhancing.length < maxSlots) {
                  const { activeSwordId } = stateRef.current; // HOME 화면에서 선택된 검
                  const allCandidates = swords.filter(s => {
                      if (enhancingIdsRef.current.has(s.id)) return false; // 이미 강화 중
                      if (s.id === activeSwordId) return false; // HOME 화면에서 강화 중인 검 제외
                      if (s.isLocked || deployments.some(d => d.swordId === s.id) || s.level < autoSettings.autoMinLevel || s.level >= autoSettings.autoTargetLevel) return false;
                      // 등급 필터 (OR 조건) - 안전하게 체크
                      const includeGrades = autoSettings.includeGrades || ['NORMAL', 'RARE'];
                      if (includeGrades.length > 0 && !includeGrades.includes(s.grade)) return false;
                      // 스킬 필터
                      const includeSkilled = autoSettings.includeSkilled || 'ALL';
                      if (includeSkilled === 'SKILLED_ONLY' && !s.skill) return false;
                      if (includeSkilled === 'NO_SKILL' && s.skill) return false;
                      return true;
                  });
                  const needed = maxSlots - currentEnhancing.length;
                  const newSwords = allCandidates.slice(0, needed);
                  newSwords.forEach(s => enhancingIdsRef.current.add(s.id));
                  currentEnhancing.push(...newSwords);
              }

              // 파괴방지 주문서 0개이고 stopWhenScrollsOut 옵션이 켜져있으면 자동 종료
              if (autoSettings.stopWhenScrollsOut && autoSettings.useProtectionScrolls && player.protectionScrolls === 0) {
                  setAutoSettings(p => ({ ...p, autoEnhanceEnabled: false }));
                  setCurrentEnhancingIds([]);
                  showAlert('파괴방지 주문서가 모두 소진되어 자동 강화가 종료되었습니다.');
                  return;
              }

              if (currentEnhancing.length === 0) {
                  setCurrentEnhancingIds([]);
                  return;
              }

              // State 업데이트 (UI 표시용) - 배열로 변환
              const newEnhancingIds = Array.from(enhancingIdsRef.current);
              setCurrentEnhancingIds(newEnhancingIds);

              // 3. 현재 강화 중인 검들만 강화
              let totalCost = 0; let scrollsUsed = 0; let currentGold = player.gold; let currentScrolls = player.protectionScrolls;
              const results: any[] = [];
              for (const target of currentEnhancing) {
                  if (!target) continue;
                  const cost = GameLogic.getUpgradeCost(target.level);
                  if (currentGold < cost) break;
                  currentGold -= cost; totalCost += cost;
                  const useProtect = autoSettings.useProtectionScrolls && currentScrolls > 0 && target.level >= 10;
                  const res = GameLogic.attemptEnhance(target, useProtect);
                  if (res.protected) { currentScrolls--; scrollsUsed++; }
                  results.push({ swordId: target.id, result: res, targetName: target.name });

                  // 40강 이상 성공 시 2강 단위로 로그
                  if (res.success && res.newSword.level >= 40 && res.newSword.level % 2 === 0) {
                      emitAction(`${player.username}님이 ${res.newSword.name} +${res.newSword.level} 강화에 성공했습니다!`, 'ENHANCE');
                  }

                  // 목표 달성 또는 파괴 시 추적 제거
                  if (res.destroyed || res.newSword.level >= autoSettings.autoTargetLevel) {
                      enhancingIdsRef.current.delete(target.id);
                  }
              }
              if (results.length === 0) return;

              // 강화 통계 계산
              const successCount = results.filter(r => r.result.success).length;
              const maxLevel = Math.max(...results.filter(r => !r.result.destroyed).map(r => r.result.newSword.level));

              setPlayer(p => ({
                  ...p,
                  gold: p.gold - totalCost,
                  protectionScrolls: p.protectionScrolls - scrollsUsed,
                  stats: {
                      ...p.stats,
                      enhanceCount: p.stats.enhanceCount + results.length,
                      enhanceSuccess: p.stats.enhanceSuccess + successCount,
                      maxLevelEverAchieved: Math.max(p.stats.maxLevelEverAchieved, maxLevel)
                  }
              }));
              setSwords(prev => {
                  let next = [...prev];
                  results.forEach(({ swordId, result }) => {
                      if (result.destroyed) next = next.filter(s => s.id !== swordId);
                      else { const idx = next.findIndex(s => s.id === swordId); if (idx !== -1) next[idx] = result.newSword; }
                  });
                  return next;
              });
    }, autoSettings.enhanceSpeed);

    autoEnhanceTimer.current = intervalId;

    // Cleanup function
    return () => {
        clearInterval(intervalId);
        if (autoEnhanceTimer.current === intervalId) {
            autoEnhanceTimer.current = null;
        }
    };
  }, [autoSettings.autoEnhanceEnabled, autoSettings.enhanceSpeed, autoSettings.autoMinLevel, autoSettings.autoTargetLevel, autoSettings.includeGrades, autoSettings.includeSkilled, autoSettings.useProtectionScrolls, autoSettings.concurrentEnhanceLevel]);

  // Single Enhance
  useEffect(() => {
      if (activeAutoEnhanceTimer.current) clearInterval(activeAutoEnhanceTimer.current);
      if (autoSettings.activeTargetLevel !== null) {
          activeAutoEnhanceTimer.current = setInterval(() => {
              const { activeSwordId, swords, player, autoSettings } = stateRef.current;
              const target = swords.find(s => s.id === activeSwordId);
              if (!target || target.level >= autoSettings.activeTargetLevel!) { setAutoSettings(p => ({ ...p, activeTargetLevel: null })); return; }
              const cost = GameLogic.getUpgradeCost(target.level);
              if (player.gold < cost) return;
              const useProtect = player.protectionScrolls > 0 && target.level >= 10;
              const result = GameLogic.attemptEnhance(target, useProtect);
              setPlayer(p => ({
                  ...p,
                  gold: p.gold - cost,
                  protectionScrolls: result.protected ? p.protectionScrolls - 1 : p.protectionScrolls,
                  stats: {
                      ...p.stats,
                      enhanceCount: p.stats.enhanceCount + 1,
                      enhanceSuccess: result.success ? p.stats.enhanceSuccess + 1 : p.stats.enhanceSuccess,
                      maxLevelEverAchieved: result.destroyed ? p.stats.maxLevelEverAchieved : Math.max(p.stats.maxLevelEverAchieved, result.newSword.level)
                  }
              }));
              setSwords(prev => result.destroyed ? prev.filter(s => s.id !== target.id) : prev.map(s => s.id === target.id ? result.newSword : s));
              if (result.destroyed) { setEnhanceMsg("파괴됨..."); setAutoSettings(p => ({ ...p, activeTargetLevel: null })); setActiveSwordId(''); }

              // 40강 이상 성공 시 2강 단위로 로그
              if (result.success && result.newSword.level >= 40 && result.newSword.level % 2 === 0) {
                  emitAction(`${player.username}님이 ${result.newSword.name} +${result.newSword.level} 강화에 성공했습니다!`, 'ENHANCE');
              }
          }, autoSettings.enhanceSpeed); 
      }
      return () => { if (activeAutoEnhanceTimer.current) clearInterval(activeAutoEnhanceTimer.current); };
  }, [autoSettings.activeTargetLevel, autoSettings.enhanceSpeed]);

  if (!isLoggedIn) {
      return <LoginView onLogin={handleLoginSuccess} />;
  }

  return (
    <div className="h-screen w-full bg-black flex flex-col overflow-hidden font-sans select-none text-slate-200">
        <style>{`
            /* Custom Scrollbar Design */
            ::-webkit-scrollbar {
                width: 8px;
                height: 8px;
            }

            ::-webkit-scrollbar-track {
                background: rgba(15, 23, 42, 0.5);
                border-radius: 4px;
            }

            ::-webkit-scrollbar-thumb {
                background: linear-gradient(180deg, #475569 0%, #334155 100%);
                border-radius: 4px;
                border: 1px solid rgba(71, 85, 105, 0.3);
            }

            ::-webkit-scrollbar-thumb:hover {
                background: linear-gradient(180deg, #64748b 0%, #475569 100%);
            }

            ::-webkit-scrollbar-thumb:active {
                background: linear-gradient(180deg, #94a3b8 0%, #64748b 100%);
            }

            /* Firefox scrollbar */
            * {
                scrollbar-width: thin;
                scrollbar-color: #475569 rgba(15, 23, 42, 0.5);
            }

            .scrollbar-hide::-webkit-scrollbar { display: none; }
            .scrollbar-hide { scrollbar-width: none; }

            /* Mobile safe area fix - 모바일 브라우저 UI 대응 */
            .top-bar-safe {
                padding-top: env(safe-area-inset-top);
            }

            .bottom-nav-safe {
                padding: 1rem 0;
                padding-bottom: max(1rem, env(safe-area-inset-bottom));
            }

            @media (max-width: 768px) {
                .bottom-nav-safe {
                    padding: 1.5rem 0;
                    padding-bottom: max(1.5rem, env(safe-area-inset-bottom)) !important;
                }
                .top-bar-safe {
                    padding-top: env(safe-area-inset-top) !important;
                }
            }
        `}</style>
        
        {/* TOP BAR */}
        <div className="bg-slate-900/90 backdrop-blur border-b border-white/10 z-50 shadow-lg flex-shrink-0 flex flex-col top-bar-safe">
            <div className="min-h-14 flex justify-between items-center px-4 py-2">
                <div className="flex gap-4">
                    <div className="flex flex-col">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Gold</span>
                        <span className="text-yellow-400 font-mono font-bold text-sm leading-none">{formatCurrency(player.gold)}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Ruby</span>
                        <span className="text-rose-500 font-mono font-bold text-sm leading-none">{formatCurrency(player.ruby)}</span>
                    </div>
                    <div className="flex flex-col border-l border-white/10 pl-4">
                        <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                            <StarIcon className="w-3 h-3 text-orange-400"/> 전투력
                        </span>
                        <span className="text-white font-mono font-bold text-sm leading-none">{formatCurrency(accountCP)}</span>
                    </div>
                    {(totalIncome.goldPerSecond > 0 || totalIncome.rubyPerSecond > 0) && (
                        <div className="flex flex-col border-l border-white/10 pl-4">
                            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Income/sec</span>
                            <div className="flex gap-2 items-baseline">
                                {totalIncome.goldPerSecond > 0 && (
                                    <span className="text-yellow-400 font-mono font-bold text-[11px] leading-none">
                                        {totalIncome.goldPerSecond >= 1 ? formatCurrency(Math.floor(totalIncome.goldPerSecond)) : totalIncome.goldPerSecond.toFixed(1)}G
                                    </span>
                                )}
                                {totalIncome.rubyPerSecond > 0 && (
                                    <span className="text-rose-400 font-mono font-bold text-[11px] leading-none">
                                        {totalIncome.rubyPerSecond >= 0.01 ? totalIncome.rubyPerSecond.toFixed(2) : totalIncome.rubyPerSecond.toFixed(3)}R
                                    </span>
                                )}
                            </div>
                        </div>
                    )}
                </div>
                
                <div className="flex items-center gap-2">
                    {/* Auto Save Indicator */}
                    {isSaving && (
                         <div className="flex items-center gap-1 text-[10px] text-green-400 font-bold animate-pulse">
                             <ArrowPathIcon className="w-3 h-3 animate-spin" />
                             SAVING...
                         </div>
                    )}

                    {player.isAdmin && (
                        <>
                            <button
                                onClick={() => setIsAdminInputOpen(!isAdminInputOpen)}
                                className={`p-2 rounded-full border transition-all ${isAdminInputOpen ? 'bg-red-600 text-white border-red-400' : 'bg-slate-800 text-red-400 border-slate-700 hover:text-white'}`}
                                title="Admin Announce"
                            >
                                <MegaphoneIcon className="w-5 h-5" />
                            </button>
                        </>
                    )}

                    {/* User Info, Save & Logout */}
                    <div className="flex items-center gap-2 border-l border-white/10 pl-2 ml-2">
                        <div className="text-right">
                            <div className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">Player</div>
                            <div className="text-[11px] text-white font-bold leading-none">{player.username}</div>
                        </div>
                        <button
                            onClick={toggleFullscreen}
                            className="p-2 rounded-full border bg-slate-800 text-slate-400 border-slate-700 hover:text-blue-400 hover:bg-slate-700 transition-all"
                            title="전체화면"
                        >
                            {document.fullscreenElement ? (
                                <span className="w-5 h-5 flex items-center justify-center text-xs">⊡</span>
                            ) : (
                                <span className="w-5 h-5 flex items-center justify-center text-xs">⛶</span>
                            )}
                        </button>
                    </div>
                </div>
            </div>
            
            {isAdminInputOpen && player.isAdmin && (
                <div className="bg-red-900/20 border-b border-red-500/30 p-2 flex flex-col gap-2 animate-fadeIn">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setAdminNoticeType('NOTICE')}
                            className={`px-3 py-1 text-xs font-bold rounded transition-all ${adminNoticeType === 'NOTICE' ? 'bg-red-600 text-white' : 'bg-black/50 text-slate-400 border border-red-500/30'}`}
                        >
                            <BellIcon className="w-3 h-3 inline mr-1" />
                            공지
                        </button>
                        <button
                            onClick={() => setAdminNoticeType('GUIDE')}
                            className={`px-3 py-1 text-xs font-bold rounded transition-all ${adminNoticeType === 'GUIDE' ? 'bg-blue-600 text-white' : 'bg-black/50 text-slate-400 border border-blue-500/30'}`}
                        >
                            <InformationCircleIcon className="w-3 h-3 inline mr-1" />
                            안내
                        </button>
                    </div>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={adminNoticeText}
                            onChange={(e) => setAdminNoticeText(e.target.value)}
                            placeholder={adminNoticeType === 'NOTICE' ? "공지사항 입력..." : "안내사항 입력..."}
                            className="flex-1 bg-black/50 border border-red-500/30 rounded px-3 py-1 text-sm text-white focus:outline-none focus:border-red-500"
                            onKeyDown={(e) => e.key === 'Enter' && handleAdminAnnounce()}
                        />
                        <button onClick={handleAdminAnnounce} className="bg-red-600 hover:bg-red-500 text-white text-xs font-bold px-4 py-1 rounded">전송</button>
                    </div>
                </div>
            )}
            
            {/* TICKER */}
            <div className="h-6 bg-black flex items-center justify-between px-4 border-t border-white/5 overflow-hidden relative">
                 <button
                     onClick={() => setIsAnnouncementListOpen(!isAnnouncementListOpen)}
                     className="flex items-center gap-2 text-[10px] text-slate-400 font-mono whitespace-nowrap overflow-hidden flex-1 hover:text-white transition-colors group"
                     title="공지 목록 보기"
                 >
                     {tickerType === 'NOTICE' ? (
                         <BellIcon className="w-3 h-3 flex-shrink-0 text-red-500 group-hover:animate-bounce" />
                     ) : tickerType === 'GUIDE' ? (
                         <InformationCircleIcon className="w-3 h-3 flex-shrink-0 text-blue-500 group-hover:animate-bounce" />
                     ) : tickerType === 'ENHANCE' ? (
                         <BoltIcon className="w-3 h-3 flex-shrink-0 text-green-500 group-hover:animate-pulse" />
                     ) : (
                         <ClockIcon className="w-3 h-3 flex-shrink-0 text-yellow-500 group-hover:animate-spin" />
                     )}
                     <div className="animate-marquee inline-block">
                        {tickerMessage}
                     </div>
                 </button>
                 <button
                     onClick={() => {
                         setIsOnlineUsersListOpen(!isOnlineUsersListOpen);
                         if (socket && !isOnlineUsersListOpen) socket.emit('request_online_users');
                     }}
                     className="flex items-center gap-3 pl-4 bg-black z-10 hover:bg-slate-900 transition-colors px-3 py-1 rounded-lg"
                 >
                     <GlobeAsiaAustraliaIcon className={`w-3 h-3 flex-shrink-0 ${socket?.connected ? 'text-green-500' : 'text-red-500'}`} />
                     <div className={`w-2 h-2 rounded-full ${socket?.connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                     <span className="text-[10px] font-mono text-slate-300 font-bold">{onlineUsers.toLocaleString()} Online</span>
                     <UserGroupIcon className="w-4 h-4 text-slate-400" />
                 </button>
            </div>
        </div>

        {/* ANNOUNCEMENT LIST MODAL */}
        {isAnnouncementListOpen && (
            <div className="absolute top-14 left-0 right-0 bottom-0 bg-black/95 z-[100] flex flex-col">
                <div className="bg-slate-900 border-b border-white/10">
                    <div className="h-12 flex items-center justify-between px-4">
                        <div className="flex items-center gap-2">
                            <ClockIcon className="w-5 h-5 text-yellow-500" />
                            <h2 className="text-white font-bold">공지 & 안내 기록</h2>
                        </div>
                        <button
                            onClick={() => setIsAnnouncementListOpen(false)}
                            className="p-2 hover:bg-slate-800 rounded transition-colors"
                        >
                            <XMarkIcon className="w-5 h-5 text-white" />
                        </button>
                    </div>
                    {/* Filter Tabs */}
                    <div className="flex gap-2 px-4 pb-3">
                        <button
                            onClick={() => setAnnouncementFilter('ALL')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                announcementFilter === 'ALL'
                                    ? 'bg-slate-700 text-white border border-slate-500'
                                    : 'bg-slate-800/50 text-slate-400 hover:text-white border border-transparent'
                            }`}
                        >
                            전체 ({announcements.length})
                        </button>
                        <button
                            onClick={() => setAnnouncementFilter('NOTICE')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                announcementFilter === 'NOTICE'
                                    ? 'bg-red-600 text-white border border-red-500'
                                    : 'bg-slate-800/50 text-slate-400 hover:text-white border border-transparent'
                            }`}
                        >
                            공지 ({announcements.filter(a => a.type === 'NOTICE').length})
                        </button>
                        <button
                            onClick={() => setAnnouncementFilter('GUIDE')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                announcementFilter === 'GUIDE'
                                    ? 'bg-blue-600 text-white border border-blue-500'
                                    : 'bg-slate-800/50 text-slate-400 hover:text-white border border-transparent'
                            }`}
                        >
                            안내 ({announcements.filter(a => a.type === 'GUIDE').length})
                        </button>
                        <button
                            onClick={() => setAnnouncementFilter('ACTION')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                announcementFilter === 'ACTION'
                                    ? 'bg-slate-600 text-white border border-slate-500'
                                    : 'bg-slate-800/50 text-slate-400 hover:text-white border border-transparent'
                            }`}
                        >
                            활동 ({announcements.filter(a => a.type === 'ACTION').length})
                        </button>
                        <button
                            onClick={() => setAnnouncementFilter('ENHANCE')}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                                announcementFilter === 'ENHANCE'
                                    ? 'bg-green-600 text-white border border-green-500'
                                    : 'bg-slate-800/50 text-slate-400 hover:text-white border border-transparent'
                            }`}
                        >
                            강화 ({announcements.filter(a => a.type === 'ENHANCE').length})
                        </button>
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                    {(() => {
                        const filteredAnnouncements = announcementFilter === 'ALL'
                            ? announcements
                            : announcements.filter(a => a.type === announcementFilter);

                        return filteredAnnouncements.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-500">
                                <BellIcon className="w-12 h-12 mb-2 opacity-20" />
                                <p>아직 {announcementFilter === 'ALL' ? '공지나 안내가' : (announcementFilter === 'NOTICE' ? '공지가' : (announcementFilter === 'GUIDE' ? '안내가' : (announcementFilter === 'ENHANCE' ? '강화 기록이' : '활동이')))} 없습니다.</p>
                            </div>
                        ) : (
                            <div className="space-y-2 max-w-4xl mx-auto">
                                {filteredAnnouncements.map((announcement) => {
                                const isNotice = announcement.type === 'NOTICE';
                                const isGuide = announcement.type === 'GUIDE';
                                const isAction = announcement.type === 'ACTION';
                                const isEnhance = announcement.type === 'ENHANCE';
                                const TypeIcon = isNotice ? BellIcon : (isGuide ? InformationCircleIcon : (isEnhance ? BoltIcon : CursorArrowRaysIcon));
                                const date = new Date(announcement.timestamp);

                                return (
                                    <div
                                        key={announcement.id}
                                        className={`rounded-lg p-3 transition-colors ${
                                            isNotice
                                                ? 'bg-red-900/20 border border-red-500/30 hover:bg-red-900/30'
                                                : isGuide
                                                ? 'bg-blue-900/20 border border-blue-500/30 hover:bg-blue-900/30'
                                                : isEnhance
                                                ? 'bg-green-900/20 border border-green-500/30 hover:bg-green-900/30'
                                                : 'bg-slate-900/20 border border-slate-500/30 hover:bg-slate-900/30'
                                        }`}
                                    >
                                        <div className="flex items-start gap-3">
                                            <TypeIcon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isNotice ? 'text-red-400' : (isGuide ? 'text-blue-400' : (isEnhance ? 'text-green-400' : 'text-slate-400'))}`} />
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                    <span className={`text-xs font-bold px-2 py-0.5 rounded text-white ${
                                                        isNotice ? 'bg-red-600' : (isGuide ? 'bg-blue-600' : (isEnhance ? 'bg-green-600' : 'bg-slate-600'))
                                                    }`}>
                                                        {isNotice ? '공지' : (isGuide ? '안내' : (isEnhance ? '강화' : '활동'))}
                                                    </span>
                                                    <span className="text-xs text-slate-500">
                                                        {date.toLocaleDateString()} {date.toLocaleTimeString()}
                                                    </span>
                                                    {announcement.from && (
                                                        <span className="text-xs text-slate-600">by {announcement.from}</span>
                                                    )}
                                                </div>
                                                <p className="text-sm text-white break-words">{announcement.message}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            </div>
                        );
                    })()}
                </div>
            </div>
        )}

        {/* ONLINE USERS LIST MODAL */}
        {isOnlineUsersListOpen && (
            <div className="absolute top-14 left-0 right-0 bottom-0 bg-black/95 z-[100] flex flex-col">
                <div className="h-12 bg-slate-900 border-b border-white/10 flex items-center justify-between px-4">
                    <div className="flex items-center gap-2">
                        <UserGroupIcon className="w-5 h-5 text-green-500" />
                        <h2 className="text-white font-bold">접속 중인 유저</h2>
                        <span className="text-sm text-slate-400">({onlineUsersList.length}명)</span>
                    </div>
                    <button
                        onClick={() => setIsOnlineUsersListOpen(false)}
                        className="text-white hover:text-red-500 transition-colors"
                    >
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                    {onlineUsersList.length === 0 ? (
                        <div className="text-center text-slate-500 py-8">
                            <UserGroupIcon className="w-12 h-12 mx-auto mb-2 opacity-30" />
                            <p>접속 중인 유저가 없습니다.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {onlineUsersList.map((username, idx) => (
                                <div
                                    key={idx}
                                    className="bg-slate-900/50 border border-green-500/20 rounded-lg p-3 flex items-center gap-2 hover:bg-slate-900/70 transition-colors"
                                >
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0"></div>
                                    <span className="text-white font-bold text-sm truncate">{username}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* RANKING MODAL */}
        {isRankingOpen && (
            <div className="fixed inset-0 bg-black/95 z-[100] flex flex-col">
                <div className="h-12 bg-slate-900 border-b border-white/10 flex items-center justify-between px-4">
                    <div className="flex items-center gap-2">
                        <TrophyIcon className="w-5 h-5 text-yellow-500" />
                        <h2 className="text-white font-bold">랭킹</h2>
                    </div>
                    <button
                        onClick={() => setIsRankingOpen(false)}
                        className="text-white hover:text-red-500 transition-colors"
                    >
                        <XMarkIcon className="w-6 h-6" />
                    </button>
                </div>

                {/* Ranking Type Tabs */}
                <div className="flex border-b border-white/10 bg-slate-900">
                    {[
                        { type: 'cp', label: '전투력', icon: <StarIcon className="w-4 h-4" /> },
                        { type: 'level', label: '레벨', icon: <BoltIcon className="w-4 h-4" /> },
                        { type: 'gold', label: '골드', icon: <CurrencyDollarIcon className="w-4 h-4" /> },
                        { type: 'ruby', label: '루비', icon: <SparklesIcon className="w-4 h-4" /> }
                    ].map(tab => (
                        <button
                            key={tab.type}
                            onClick={() => setRankingType(tab.type as any)}
                            className={`flex-1 px-4 py-3 font-bold transition-all relative flex items-center justify-center gap-2 ${
                                rankingType === tab.type
                                    ? 'text-white'
                                    : 'text-slate-500 hover:text-white'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                            {rankingType === tab.type && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500"></div>
                            )}
                        </button>
                    ))}
                </div>

                {/* Rankings List */}
                <div className="flex-1 overflow-y-auto p-4">
                    {rankings.length === 0 ? (
                        <div className="text-center text-slate-500 py-8">
                            <TrophyIcon className="w-12 h-12 mx-auto mb-2 opacity-30" />
                            <p>랭킹 데이터가 없습니다.</p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {rankings.map((user, idx) => {
                                const isCurrentUser = user.nickname === player.username;
                                const rank = idx + 1;
                                let rankColor = 'text-slate-400';
                                if (rank === 1) rankColor = 'text-yellow-400';
                                else if (rank === 2) rankColor = 'text-slate-300';
                                else if (rank === 3) rankColor = 'text-orange-400';

                                return (
                                    <div
                                        key={idx}
                                        className={`flex items-center gap-4 p-3 rounded-lg ${
                                            isCurrentUser
                                                ? 'bg-blue-900/30 border border-blue-500/30'
                                                : 'bg-slate-900/50 border border-white/5'
                                        } hover:bg-slate-900/70 transition-colors`}
                                    >
                                        {/* Rank */}
                                        <div className={`w-8 text-center font-black text-xl ${rankColor}`}>
                                            {rank <= 3 ? (
                                                <TrophyIcon className="w-7 h-7 mx-auto" />
                                            ) : (
                                                rank
                                            )}
                                        </div>

                                        {/* User Info */}
                                        <div className="flex-1">
                                            <div className="text-white font-bold flex items-center gap-2">
                                                {user.nickname}
                                                {isCurrentUser && (
                                                    <span className="text-xs bg-blue-600 px-2 py-0.5 rounded">나</span>
                                                )}
                                            </div>
                                            <div className="text-xs text-slate-500">
                                                검 {user.swordCount}개 보유
                                            </div>
                                        </div>

                                        {/* Stats */}
                                        <div className="text-right">
                                            {rankingType === 'cp' && (
                                                <>
                                                    <div className="text-white font-black text-lg">
                                                        {user.cp.toLocaleString()}
                                                    </div>
                                                    <div className="text-xs text-slate-500">CP</div>
                                                </>
                                            )}
                                            {rankingType === 'level' && (
                                                <>
                                                    <div className="text-white font-black text-lg">
                                                        +{user.maxLevel}
                                                        {user.maxTranscendence > 0 && (
                                                            <span className="text-sm text-purple-400 ml-1">
                                                                ({user.maxTranscendence}초월)
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="text-xs text-slate-500">최고 레벨</div>
                                                </>
                                            )}
                                            {rankingType === 'gold' && (
                                                <>
                                                    <div className="text-yellow-400 font-black text-lg">
                                                        {formatCurrency(user.gold)}
                                                    </div>
                                                    <div className="text-xs text-slate-500">골드</div>
                                                </>
                                            )}
                                            {rankingType === 'ruby' && (
                                                <>
                                                    <div className="text-rose-400 font-black text-lg">
                                                        {user.ruby.toLocaleString()}
                                                    </div>
                                                    <div className="text-xs text-slate-500">루비</div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* DISCONNECTION MODAL */}
        {isDisconnected && (
            <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
                <div className="bg-slate-900 border-2 border-red-500/50 rounded-2xl p-6 max-w-md w-full shadow-2xl">
                    <div className="flex flex-col items-center gap-4">
                        {/* Icon */}
                        <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                            <ExclamationTriangleIcon className="w-10 h-10 text-red-500 animate-pulse" />
                        </div>

                        {/* Title */}
                        <h2 className="text-xl font-black text-white text-center">
                            서버 연결이 끊겼습니다
                        </h2>

                        {/* Message */}
                        <div className="text-center space-y-2">
                            <p className="text-slate-300">
                                네트워크 연결을 확인해주세요.
                            </p>
                            {reconnectAttempts > 0 && (
                                <p className="text-sm text-yellow-400 animate-pulse">
                                    재연결 시도 중... ({reconnectAttempts}회)
                                </p>
                            )}
                        </div>

                        {/* Reconnect Button */}
                        <button
                            onClick={() => {
                                if (socket) {
                                    console.log('Manual reconnect triggered');
                                    socket.connect();
                                }
                            }}
                            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold py-3 px-6 rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                        >
                            <ArrowPathIcon className={`w-5 h-5 ${reconnectAttempts > 0 ? 'animate-spin' : ''}`} />
                            수동 재연결
                        </button>

                        {/* Info */}
                        <p className="text-xs text-slate-500 text-center">
                            화면을 다시 켜거나 네트워크가 복구되면<br />
                            자동으로 재연결을 시도합니다.
                        </p>
                    </div>
                </div>
            </div>
        )}

        {/* RAID RESULT MODAL */}
        {raidResult && (
            <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
                <div className={`bg-slate-900 border-2 rounded-2xl p-8 max-w-md w-full shadow-2xl ${
                    raidResult === 'success' ? 'border-yellow-500/50' : 'border-red-500/50'
                }`}>
                    <div className="flex flex-col items-center gap-6">
                        {/* Icon */}
                        <div className={`w-24 h-24 rounded-full flex items-center justify-center ${
                            raidResult === 'success' ? 'bg-yellow-500/20' : 'bg-red-500/20'
                        }`}>
                            {raidResult === 'success' ? (
                                <TrophyIcon className="w-16 h-16 text-yellow-400 animate-pulse" />
                            ) : (
                                <XMarkIcon className="w-16 h-16 text-red-500 animate-pulse" />
                            )}
                        </div>

                        {/* Title */}
                        <h2 className={`text-3xl font-black text-center ${
                            raidResult === 'success' ? 'text-yellow-400' : 'text-red-400'
                        }`}>
                            {raidResult === 'success' ? '레이드 성공!' : '레이드 실패'}
                        </h2>

                        {/* Message */}
                        <p className="text-center text-slate-300">
                            {raidResult === 'success'
                                ? '월드 보스를 처치했습니다!'
                                : '시간이 초과되었습니다.'}
                        </p>

                        {raidResult === 'success' && (
                            <div className="bg-black/40 rounded-xl p-4 w-full">
                                <div className="text-center space-y-2">
                                    <div className="text-yellow-400 font-bold">
                                        💰 골드 +500,000
                                    </div>
                                    <div className="text-rose-400 font-bold">
                                        💎 루비 +2,000
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Button */}
                        <button
                            onClick={() => setRaidResult(null)}
                            className={`w-full py-3 px-6 rounded-xl font-bold text-lg transition-all hover:scale-105 active:scale-95 ${
                                raidResult === 'success'
                                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-white'
                                    : 'bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 text-white'
                            }`}
                        >
                            {raidResult === 'success' ? '확인' : '재시도'}
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* EXIT CONFIRM MODAL */}
        {showExitConfirm && (
            <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-slate-900 border-2 border-red-500/50 rounded-2xl p-8 max-w-md w-full shadow-2xl">
                    <div className="flex flex-col items-center gap-6">
                        <div className="w-20 h-20 rounded-full bg-red-500/20 flex items-center justify-center">
                            <ExclamationTriangleIcon className="w-12 h-12 text-red-500" />
                        </div>
                        <h2 className="text-2xl font-black text-white text-center">
                            게임을 종료하시겠습니까?
                        </h2>
                        <p className="text-center text-slate-300 text-sm">
                            데이터를 저장한 후 종료합니다.
                        </p>
                        <div className="flex gap-3 w-full">
                            <button
                                onClick={() => setShowExitConfirm(false)}
                                className="flex-1 py-3 px-6 rounded-xl font-bold text-lg bg-slate-700 hover:bg-slate-600 text-white transition-all"
                            >
                                취소
                            </button>
                            <button
                                onClick={confirmExit}
                                className="flex-1 py-3 px-6 rounded-xl font-bold text-lg bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white transition-all"
                            >
                                종료하기
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* ASSET MANAGER MODAL */}
        {/* ALERT MODAL */}
        {alertMessage && (
            <div className="fixed inset-0 z-[200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setAlertMessage(null)}>
                <div className="bg-slate-900 border-2 border-blue-500/50 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-fadeIn" onClick={(e) => e.stopPropagation()}>
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center">
                            <InformationCircleIcon className="w-10 h-10 text-blue-400" />
                        </div>
                        <p className="text-center text-white text-lg font-bold whitespace-pre-line">
                            {alertMessage}
                        </p>
                        <button
                            onClick={() => setAlertMessage(null)}
                            className="w-full py-3 px-6 rounded-xl font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all"
                        >
                            확인
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* MAIN CONTENT */}
        <div className="flex-1 min-h-0 overflow-y-auto relative flex flex-col">
            <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center bg-slate-950"><div className="text-white text-xl font-bold animate-pulse">로딩 중...</div></div>}>
            {location === 'RAID' && !isRaidActive && (
                <div className="absolute bottom-24 left-0 right-0 z-30 flex justify-center px-4">
                    <button
                        onClick={startRaid}
                        className="relative group bg-gradient-to-r from-red-600 via-red-700 to-red-600 hover:from-red-500 hover:via-red-600 hover:to-red-500 text-white px-12 py-4 rounded-2xl font-black text-2xl shadow-[0_0_40px_rgba(220,38,38,0.8)] border-4 border-red-500/50 active:scale-95 transition-all overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 group-hover:translate-x-full transition-transform duration-1000"></div>
                        <span className="relative z-10 flex items-center gap-3">
                            <FireIcon className="w-8 h-8 animate-pulse"/>
                            BOSS RAID START
                            <FireIcon className="w-8 h-8 animate-pulse"/>
                        </span>
                    </button>
                </div>
            )}

            {/* VIEWS SWITCH */}
            {location === 'RAID' ? (
                <DungeonView
                    dungeon={GameLogic.RAID_DUNGEON} zoneStates={zoneStates} deployments={deployments} inventory={swords} artifacts={player.artifacts} sessionStats={sessionStats}
                    onDeploy={() => {}} onRecall={handleRecall} onRecallAndEnhance={handleRecallAndEnhance}
                    onOpenInventory={(z) => { setDeployTargetZone(z); setDeployTargetDungeonId(RAID_DUNGEON_ID); setLocation('INVENTORY'); }}
                    onAutoDeploy={() => handleAutoDeploy(RAID_DUNGEON_ID)} onUnassignAll={handleUnassignAll}
                    unlockedSlots={player.unlockedSlots} onUnlockSlot={handleUnlockSlot}
                    generatedBackgrounds={dungeonImages} onGenerateBackground={handleGenerateDungeonImage}
                    isRaidActive={isRaidActive}
                    raidTimeLeft={raidTimeLeft}
                />
            ) : location === 'INVENTORY' ? (
                 <InventoryView
                    swords={swords} deployments={deployments} player={player} autoSettings={autoSettings}
                    currentEnhancingIds={currentEnhancingIds}
                    activeSwordId={activeSwordId}
                    onUpdateAutoSettings={(newSettings) => setAutoSettings(prev => ({ ...prev, ...newSettings }))}
                    onToggleLock={(id) => setSwords(prev => prev.map(s => s.id === id ? { ...s, isLocked: !s.isLocked } : s))}
                    onSell={handleSell} onTranscend={handleTranscendence}
                    onSelectSword={(s) => { setActiveSwordId(s.id); setLocation('HOME'); }}
                    onRecallAndEnhance={handleRecallAndEnhance} isDeployMode={deployTargetZone !== null}
                    onDeploy={handleDeploySword}
                    onClose={() => {
                        setDeployTargetZone(null);
                        setDeployTargetDungeonId(null);
                        setLocation('HOME');
                    }}
                />
            ) : location === 'DUNGEON' ? (
                <div className="flex flex-col h-full bg-slate-950">
                     <div className="h-20 relative flex items-center bg-black/40 backdrop-blur-md border-b border-white/10 z-30 flex-shrink-0">
                        {/* Left Arrow - 스크롤만 시킴 */}
                        <button
                            onClick={() => {
                                const container = document.querySelector('.dungeon-scroll-container');
                                if (container) {
                                    container.scrollBy({ left: -150, behavior: 'smooth' });
                                }
                            }}
                            className="flex absolute left-0 z-40 w-10 md:w-12 h-full items-center justify-center bg-gradient-to-r from-black/90 to-transparent hover:from-black/95 transition-all active:scale-95"
                        >
                            <ChevronLeftIcon className="w-5 h-5 md:w-6 md:h-6 text-white"/>
                        </button>

                        {/* Dungeon List */}
                        <div className="dungeon-scroll-container flex overflow-x-auto items-center px-12 md:px-16 gap-2 scrollbar-hide flex-1 scroll-smooth">
                            {GameLogic.DUNGEONS.map(d => {
                                const isLocked = swords.reduce((max, s) => Math.max(max, s.level), 0) < d.minLevel;
                                return (
                                    <button key={d.id} onClick={() => setActiveDungeonId(d.id)} disabled={isLocked} className={`relative px-4 py-2 min-w-[120px] rounded-xl text-left transition-all border border-transparent flex-shrink-0 flex flex-col justify-center gap-0.5 group ${activeDungeonId === d.id ? 'bg-blue-600/20 text-white border-blue-500/50' : isLocked ? 'bg-slate-900/50 text-slate-700' : 'bg-slate-800 text-slate-300'}`}>
                                        <div className="text-xs font-bold truncate">{d.id}. {d.name}</div>
                                        <div className="text-[10px] text-slate-400 font-mono">Lv.{d.minLevel}+</div>
                                        {isLocked && <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-xl"><LockClosedIcon className="w-5 h-5 text-slate-500"/></div>}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Right Arrow - 스크롤만 시킴 */}
                        <button
                            onClick={() => {
                                const container = document.querySelector('.dungeon-scroll-container');
                                if (container) {
                                    container.scrollBy({ left: 150, behavior: 'smooth' });
                                }
                            }}
                            className="flex absolute right-0 z-40 w-10 md:w-12 h-full items-center justify-center bg-gradient-to-l from-black/90 to-transparent hover:from-black/95 transition-all active:scale-95"
                        >
                            <ChevronRightIcon className="w-5 h-5 md:w-6 md:h-6 text-white"/>
                        </button>
                    </div>
                    <div className="flex-1 flex flex-col overflow-hidden">
                        <DungeonView
                            dungeon={GameLogic.DUNGEONS.find(d => d.id === activeDungeonId)!}
                            zoneStates={zoneStates} deployments={deployments} inventory={swords} artifacts={player.artifacts} sessionStats={sessionStats}
                            onDeploy={() => {}} onRecall={handleRecall} onRecallAndEnhance={handleRecallAndEnhance}
                            onOpenInventory={(z) => { setDeployTargetZone(z); setDeployTargetDungeonId(activeDungeonId); setLocation('INVENTORY'); }}
                            onAutoDeploy={() => handleAutoDeploy(activeDungeonId)} onUnassignAll={handleUnassignAll}
                            unlockedSlots={player.unlockedSlots} onUnlockSlot={handleUnlockSlot}
                            generatedBackgrounds={dungeonImages} onGenerateBackground={handleGenerateDungeonImage}
                        />
                    </div>
                </div>
            ) : location === 'SHOP' ? (
                 <ShopView
                    items={GameLogic.SHOP_ITEMS}
                    player={player}
                    autoSettings={autoSettings}
                    onBuy={handleBuy}
                    onToggleAutoBuy={(id) => setAutoSettings(p => ({...p, isAutoBuying: p.targetBuyId === id ? !p.isAutoBuying : true, targetBuyId: id}))}
                    onExchangeGoldToRuby={handleExchangeGoldToRuby}
                 />
            ) : location === 'ARTIFACT' ? (
                <ArtifactView player={player} onUpgrade={handleUpgradeArtifact} />
            ) : location === 'MISSION' ? (
                <MissionView player={player} onClaimReward={handleClaimMissionReward} />
            ) : location === 'ADMIN' ? (
                <AdminView authToken={authToken!} socket={socket} onlineUsersList={onlineUsersList} guestCount={guestCount} onSendSword={handleSendSword} />
            ) : location === 'CHAT' ? (
                <ChatView
                    socket={socket}
                    playerNickname={player.username}
                    playerUsername={actualUsername}
                    isAdmin={player.isAdmin}
                    authToken={authToken!}
                />
            ) : location === 'PROFILE' ? (
                <ProfileView
                    player={player}
                    authToken={authToken!}
                    onBadgeChange={(badgeId) => setPlayer(p => ({ ...p, selectedBadge: badgeId }))}
                />
            ) : location === 'MORE' ? (
                <MoreView
                    onNavigate={(loc) => setLocation(loc)}
                    onLogout={handleLogout}
                    onSave={saveGame}
                    isAdmin={player.isAdmin}
                    missionBadgeCount={player.missionProgress.filter(p => p.isCompleted && !p.isRewarded).length}
                    isSaving={isSaving}
                />
            ) : (
                // HOME VIEW
                 <div className="flex-1 flex flex-col bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black relative overflow-y-auto">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none"></div>

                    <div className="flex flex-col items-center relative z-10 p-2 py-3">
                        {activeSword ? (
                            <>
                                <div className="text-center mb-2 relative w-full max-w-sm">
                                    <div className="absolute left-0 top-0 flex gap-2">
                                        <button
                                            onClick={() => setSwords(prev => prev.map(s => s.id === activeSword.id ? { ...s, isLocked: !s.isLocked } : s))}
                                            className={`p-1.5 rounded-full ${activeSword.isLocked ? 'text-yellow-400 bg-yellow-400/10' : 'text-slate-600 hover:text-white'}`}
                                        >
                                            {activeSword.isLocked ? <LockClosedIcon className="w-4 h-4"/> : <LockOpenIcon className="w-4 h-4"/>}
                                        </button>
                                        <button onClick={() => {
                                            if(window.confirm("판매?")) {
                                                 setPlayer(p => ({...p, gold: p.gold + GameLogic.getSellPrice(activeSword)}));
                                                 setSwords(p => p.filter(s => s.id !== activeSword.id));
                                                 const rem = swords.filter(s => s.id !== activeSword.id);
                                                 if(rem.length) setActiveSwordId(rem[0].id);
                                            }
                                        }} disabled={activeSword.isLocked} className="p-1.5 rounded-full text-slate-600 hover:text-red-500 disabled:opacity-30">
                                            <TrashIcon className="w-4 h-4"/>
                                        </button>
                                    </div>
                                    <div className="mb-1">
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                                            activeSword.grade === 'LEGENDARY' ? 'bg-red-500/20 border-red-500 text-red-400' :
                                            activeSword.grade === 'EPIC' ? 'bg-purple-500/20 border-purple-500 text-purple-400' :
                                            'bg-slate-800 border-slate-600 text-slate-400'
                                        }`}>
                                            {activeSword.grade}
                                        </span>
                                    </div>
                                    <h1 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 drop-shadow-md uppercase tracking-widest mb-1">
                                        {activeSword.name}
                                    </h1>
                                    <div className="flex gap-2 justify-center text-[10px] font-mono text-slate-400 flex-wrap">
                                        <span className="bg-slate-800 px-2 py-0.5 rounded border border-white/10 text-[9px]">ATK {activeSword.attack.toLocaleString()}</span>
                                        <span className="bg-slate-800 px-2 py-0.5 rounded border border-white/10 flex items-center gap-1 text-[9px]">
                                            <StarIcon className="w-2.5 h-2.5 text-orange-400"/>
                                            전투력 {formatCurrency(accountCP)}
                                        </span>
                                    </div>
                                </div>
                                <div className="relative transform hover:scale-105 transition-transform duration-500 flex items-center gap-1 scale-[0.5] -my-8">
                                    <button onClick={() => cycleSword('prev')} className="p-1.5 bg-slate-800/50 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
                                        <ChevronLeftIcon className="w-5 h-5"/>
                                    </button>
                                    <ThreeDSword level={activeSword.level} isEnhancing={isEnhancing} isAttacking={false} />
                                    <button onClick={() => cycleSword('next')} className="p-1.5 bg-slate-800/50 hover:bg-slate-700 rounded-full text-slate-400 hover:text-white transition-colors">
                                        <ChevronRightIcon className="w-5 h-5"/>
                                    </button>
                                </div>
                                {activeSword.description && (
                                    <div className="bg-slate-800/50 rounded-lg px-3 py-1 mb-2 border border-white/10 max-w-sm mx-auto">
                                        <p className="text-xs text-slate-300 text-center italic leading-tight">{activeSword.description}</p>
                                    </div>
                                )}
                                <div className="w-full max-w-sm space-y-2">
                                    <div className={`text-center h-5 font-bold text-xs ${enhanceMsg.includes('성공') || enhanceMsg.includes('완료') ? 'text-green-400' : 'text-slate-400'}`}>
                                        {enhanceMsg}
                                    </div>
                                    <button onClick={() => setIsSwordSelectModalOpen(true)} className="w-full flex items-center justify-center gap-2 py-2 bg-slate-800/50 rounded-lg text-xs text-slate-300 hover:bg-slate-800 hover:text-white border border-white/5">
                                        <CursorArrowRaysIcon className="w-4 h-4"/>
                                        강화 대상 변경 (목록에서 선택)
                                    </button>
                                    <div className="grid grid-cols-3 gap-2 mb-2">
                                        <div className="bg-slate-800/50 rounded-lg p-2 border border-white/5 flex flex-col items-center">
                                            <span className="text-[10px] text-slate-400 uppercase">성공</span>
                                            <span className={`text-lg font-black ${successRate > 50 ? 'text-green-400' : successRate > 20 ? 'text-yellow-400' : 'text-red-400'}`}>
                                                {successRate}%
                                            </span>
                                        </div>
                                        <div className="bg-slate-800/50 rounded-lg p-2 border border-white/5 flex flex-col items-center">
                                            <span className="text-[10px] text-slate-400 uppercase">실패</span>
                                            <span className={`text-lg font-black ${failRate < 50 ? 'text-green-400' : failRate < 80 ? 'text-yellow-400' : 'text-red-400'}`}>
                                                {failRate}%
                                            </span>
                                        </div>
                                        <div className="bg-slate-800/50 rounded-lg p-2 border border-white/5 flex flex-col items-center relative overflow-hidden">
                                            <span className="text-[10px] text-slate-400 uppercase">파괴</span>
                                            <span className={`text-lg font-black ${actualDestroyChance > 0 ? 'text-red-500' : 'text-slate-500'}`}>
                                                {actualDestroyChance.toFixed(1)}%
                                            </span>
                                            {actualDestroyChance > 0 && player.protectionScrolls > 0 && (
                                                <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center backdrop-blur-[1px]">
                                                    <ShieldCheckIcon className="w-5 h-5 text-green-400"/>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="bg-slate-800/50 rounded-lg p-3 border border-white/5 space-y-2">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-xs text-slate-400 font-bold">목표 레벨 설정</span>
                                            {isTargetActive ? (
                                                <button
                                                    onClick={() => setAutoSettings(p => ({...p, activeTargetLevel: null}))}
                                                    className="bg-red-500 text-white px-3 py-1 text-[10px] rounded font-bold hover:bg-red-600"
                                                >
                                                    OFF
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => setAutoSettings(p => ({...p, activeTargetLevel: targetLevelPreset}))}
                                                    className="bg-green-500 text-white px-3 py-1 text-[10px] rounded font-bold hover:bg-green-600"
                                                >
                                                    ON
                                                </button>
                                            )}
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] text-slate-500">현재 +{activeSword?.level || 0}</span>
                                            <span className="text-xl font-black text-green-400">→ +{isTargetActive ? autoSettings.activeTargetLevel : targetLevelPreset}</span>
                                        </div>
                                        <input
                                            type="range"
                                            min={Math.min((activeSword?.level || 0) + 1, 60)}
                                            max="60"
                                            value={isTargetActive ? autoSettings.activeTargetLevel! : targetLevelPreset}
                                            onChange={(e) => {
                                                const val = parseInt(e.target.value);
                                                if (isTargetActive) {
                                                    setAutoSettings(p => ({...p, activeTargetLevel: val}));
                                                } else {
                                                    setTargetLevelPreset(val);
                                                }
                                            }}
                                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                                        />
                                        <div className="flex justify-between text-[9px] text-slate-600">
                                            <span>+{(activeSword?.level || 0) + 1}</span>
                                            <span>+60</span>
                                        </div>
                                        <div className="text-[10px] text-slate-500 text-center">
                                            {isTargetActive ? '자동 강화 진행 중' : '슬라이더로 목표 설정 후 ON 클릭'}
                                        </div>
                                    </div>
                                    <button
                                        onClick={handleEnhance}
                                        disabled={isEnhancing || isBatchActive}
                                        className="w-full relative group overflow-hidden bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl shadow-xl border-t border-white/10 transition-all active:scale-95 disabled:grayscale disabled:opacity-50"
                                    >
                                        <span className="relative z-10 font-black text-lg uppercase tracking-wider">
                                            {isTargetActive ? `목표 강화 진행 중 (-> ${autoSettings.activeTargetLevel})` : "강화 하기"}
                                        </span>
                                        {!isBatchActive && (
                                            <div className="text-xs text-blue-200 mt-1 font-mono">{formatCurrency(activeSwordCost)} G</div>
                                        )}
                                    </button>
                                    
                                    {player.protectionScrolls > 0 && activeSword.level >= 10 && (
                                        <div className="flex items-center justify-center gap-2 text-xs text-green-400 font-bold">
                                            <ShieldCheckIcon className="w-4 h-4"/> 
                                            파괴 방지 적용 중 ({player.protectionScrolls})
                                        </div>
                                    )}

                                    <button onClick={() => setLocation('INVENTORY')} className="text-xs text-slate-500 hover:text-white block w-full text-center mt-2">
                                        인벤토리 확인
                                    </button>
                                </div>
                            </>
                        ) : (() => {
                            // 자동강화 중이지 않은 검만 필터링
                            const availableSwords = forgeSwords.filter(s => !currentEnhancingIds.includes(s.id));

                            if (availableSwords.length > 0) {
                                return (
                                    <div className="w-full max-w-3xl mx-auto px-3 py-4">
                                        <div className="mb-4">
                                            <h2 className="text-lg font-bold text-white mb-1">강화할 검 선택</h2>
                                            <p className="text-xs text-slate-500">검을 클릭해서 대장간에 올려놓으세요</p>
                                        </div>

                                        <div className="space-y-2 mb-4 max-h-[60vh] overflow-y-auto">
                                            {availableSwords.map(s => {
                                                const gradeColor = s.grade === 'LEGENDARY' ? 'border-l-red-500 bg-red-500/5' :
                                                                  s.grade === 'EPIC' ? 'border-l-purple-500 bg-purple-500/5' :
                                                                  s.grade === 'RARE' ? 'border-l-blue-500 bg-blue-500/5' : 'border-l-slate-600';
                                                return (
                                                    <button
                                                        key={s.id}
                                                        onClick={() => setActiveSwordId(s.id)}
                                                        className={`w-full border-l-4 ${gradeColor} bg-slate-800/50 hover:bg-slate-700 active:bg-slate-600 rounded-r-lg p-2.5 flex items-center gap-3 transition-all`}
                                                    >
                                                        <div className="w-10 h-10 flex-shrink-0 relative overflow-hidden">
                                                            <div className="transform scale-[0.18] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                                                <ThreeDSword level={s.level} isEnhancing={false} isAttacking={false} />
                                                            </div>
                                                        </div>
                                                        <div className="flex-1 text-left min-w-0">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <span className="text-white font-bold text-sm">+{s.level}</span>
                                                                <span className="text-slate-300 text-xs truncate">{s.name}</span>
                                                                {s.transcendence > 0 && (
                                                                    <span className="text-yellow-400 text-xs">★{s.transcendence}</span>
                                                                )}
                                                            </div>
                                                            <div className="flex items-center gap-2 text-xs">
                                                                <span className="text-orange-400 font-mono">ATK {s.attack.toLocaleString()}</span>
                                                                {s.skill && (
                                                                    <span className="bg-indigo-600 text-white px-1.5 py-0.5 rounded text-[10px]">{s.skill.rank}</span>
                                                                )}
                                                                {s.bonusStat && (
                                                                    <span className="bg-green-600 text-white px-1.5 py-0.5 rounded text-[10px]">OPT</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                        <ChevronRightIcon className="w-5 h-5 text-slate-500 flex-shrink-0"/>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => setLocation('INVENTORY')}
                                                className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-lg text-sm font-bold"
                                            >
                                                인벤토리
                                            </button>
                                            <button
                                                onClick={() => setLocation('SHOP')}
                                                className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-black py-2.5 rounded-lg text-sm font-bold"
                                            >
                                                상점
                                            </button>
                                        </div>
                                    </div>
                                );
                            }

                            return (
                                <div className="flex flex-col items-center gap-4 py-12">
                                    <ShoppingBagIcon className="w-12 h-12 text-slate-600 opacity-50"/>
                                    <p className="text-white font-bold">강화 가능한 무기가 없습니다</p>
                                    <button
                                        onClick={() => setLocation('SHOP')}
                                        className="bg-yellow-600 hover:bg-yellow-500 text-black px-6 py-2 rounded-lg text-sm font-bold"
                                    >
                                        상점 가기
                                    </button>
                                </div>
                            );
                        })()}
                    </div>

                    {isSwordSelectModalOpen && (
                        <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-sm p-4 flex flex-col">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-white font-bold text-lg">강화 대상 선택</h3>
                                <button onClick={() => setIsSwordSelectModalOpen(false)}><XMarkIcon className="w-6 h-6 text-white"/></button>
                            </div>
                            <div className="flex-1 overflow-y-auto space-y-2">
                                {forgeSwords.filter(s => !currentEnhancingIds.includes(s.id)).map(s => {
                                    const gradeColor = s.grade === 'LEGENDARY' ? 'border-l-red-500 bg-red-500/5' :
                                                      s.grade === 'EPIC' ? 'border-l-purple-500 bg-purple-500/5' :
                                                      s.grade === 'RARE' ? 'border-l-blue-500 bg-blue-500/5' : 'border-l-slate-600';
                                    const isActive = activeSwordId === s.id;
                                    return (
                                        <button
                                            key={s.id}
                                            onClick={() => { setActiveSwordId(s.id); setIsSwordSelectModalOpen(false); }}
                                            className={`w-full border-l-4 ${gradeColor} ${isActive ? 'bg-blue-600/30 border-blue-500' : 'bg-slate-800/50'} hover:bg-slate-700 active:bg-slate-600 rounded-r-lg p-2.5 flex items-center gap-3 transition-all`}
                                        >
                                            <div className="w-10 h-10 flex-shrink-0 relative overflow-hidden">
                                                <div className="transform scale-[0.18] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                                    <ThreeDSword level={s.level} isEnhancing={false} isAttacking={false} />
                                                </div>
                                            </div>
                                            <div className="flex-1 text-left min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-white font-bold text-sm">+{s.level}</span>
                                                    <span className="text-slate-300 text-xs truncate">{s.name}</span>
                                                    {s.transcendence > 0 && (
                                                        <span className="text-yellow-400 text-xs">★{s.transcendence}</span>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs">
                                                    <span className="text-orange-400 font-mono">ATK {s.attack.toLocaleString()}</span>
                                                    {s.skill && (
                                                        <span className="bg-indigo-600 text-white px-1.5 py-0.5 rounded text-[10px]">{s.skill.rank}</span>
                                                    )}
                                                    {s.bonusStat && (
                                                        <span className="bg-green-600 text-white px-1.5 py-0.5 rounded text-[10px]">OPT</span>
                                                    )}
                                                </div>
                                            </div>
                                            {isActive && <span className="text-blue-400 text-xs font-bold">선택됨</span>}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            )}
            </Suspense>
        </div>

        {/* BOTTOM NAV */}
        <div className="bg-slate-950 border-t border-white/10 flex justify-around items-center z-50 flex-shrink-0 bottom-nav-safe">
            <NavBtn icon={<HomeIcon className="w-6 h-6"/>} label="대장간" active={location === 'HOME'} onClick={() => setLocation('HOME')} />
            <NavBtn icon={<RectangleStackIcon className="w-6 h-6"/>} label="인벤토리" active={location === 'INVENTORY'} onClick={() => setLocation('INVENTORY')} />
            <NavBtn icon={<ShieldCheckIcon className="w-6 h-6"/>} label="전장" active={location === 'DUNGEON'} onClick={() => setLocation('DUNGEON')} />
            <NavBtn icon={<FireIcon className="w-6 h-6 text-red-500"/>} label="레이드" active={location === 'RAID'} onClick={() => setLocation('RAID')} />
            <NavBtn
                icon={<ChatBubbleLeftRightIcon className={`w-6 h-6 ${unreadChatCount > 0 ? 'text-blue-400 animate-pulse' : ''}`}/>}
                label="채팅"
                active={location === 'CHAT'}
                onClick={() => setLocation('CHAT')}
                badge={unreadChatCount}
            />
            <NavBtn icon={<ShoppingBagIcon className="w-6 h-6"/>} label="상점" active={location === 'SHOP'} onClick={() => setLocation('SHOP')} />
            <NavBtn
                icon={<BoltIcon className="w-6 h-6"/>}
                label="더보기"
                active={location === 'MORE' || location === 'ARTIFACT' || location === 'MISSION' || location === 'ADMIN' || location === 'PROFILE'}
                onClick={() => setLocation('MORE')}
                badge={player.missionProgress.filter(p => p.isCompleted && !p.isRewarded).length}
            />
        </div>
    </div>
  );
}

const NavBtn = ({ icon, label, active, onClick, badge }: any) => (
    <button onClick={onClick} className={`flex flex-col items-center gap-1 w-20 justify-center transition-all relative ${active ? 'text-blue-400 scale-110' : 'text-slate-600 hover:text-slate-400'}`}>
        {icon}
        <span className="text-[9px] font-bold tracking-wider">{label}</span>
        {(badge !== undefined && badge > 0) && (
            <div className="absolute top-0 right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-slate-950 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.8)]">
                {badge > 9 ? '9+' : badge}
            </div>
        )}
    </button>
);