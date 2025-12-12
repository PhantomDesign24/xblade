import React, { useState, useEffect, useRef } from 'react';
import { PaperAirplaneIcon, ChatBubbleLeftRightIcon, FaceSmileIcon, TrashIcon } from '@heroicons/react/24/solid';
import { Socket } from 'socket.io-client';
import * as BadgeService from '../services/badges';

const EMOJIS = [
    '🗡️', '⚔️', '🔥', '⚡', '❄️', '☄️', '💀', '👑',
    '💎', '💰', '✨', '⭐', '🌟', '💫', '🎯', '🏆',
    '👍', '👎', '😂', '😎', '🤔', '😱', '🎉', '💪'
];

interface ChatViewProps {
    socket: Socket | null;
    playerNickname: string;
    playerUsername: string;
    isAdmin: boolean;
    authToken: string;
}

interface ChatMessage {
    id?: number;
    username: string;
    nickname: string;
    message: string;
    timestamp: number;
    combatPower?: number;
    maxEnhancement?: number;
    badge?: string | null;
}

export default function ChatView({ socket, playerNickname, playerUsername, isAdmin, authToken }: ChatViewProps) {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const isInitialLoad = useRef(true);

    // Load initial messages
    useEffect(() => {
        fetch('/api/chat/messages')
            .then(res => res.json())
            .then(data => {
                setMessages(data);
                setIsLoading(false);
                // First load: instant scroll
                setTimeout(() => {
                    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
                }, 100);
            })
            .catch(err => {
                console.error('Failed to load chat messages:', err);
                setIsLoading(false);
            });
    }, []);

    // Listen for new messages
    useEffect(() => {
        if (!socket) return;

        const handleNewMessage = (msg: ChatMessage) => {
            setMessages(prev => [...prev, msg]);
        };

        const handleMessageDeleted = (data: { messageId: number }) => {
            setMessages(prev => prev.filter(m => m.id !== data.messageId));
        };

        socket.on('chat_message', handleNewMessage);
        socket.on('chat_message_deleted', handleMessageDeleted);

        return () => {
            socket.off('chat_message', handleNewMessage);
            socket.off('chat_message_deleted', handleMessageDeleted);
        };
    }, [socket]);

    // Auto scroll to bottom (only for new messages, not initial load)
    useEffect(() => {
        if (isInitialLoad.current) {
            isInitialLoad.current = false;
            return;
        }
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputMessage.trim() || !socket) return;

        socket.emit('send_chat_message', {
            username: playerUsername,
            nickname: playerNickname,
            message: inputMessage.trim()
        });

        setInputMessage('');
        setShowEmojiPicker(false);
    };

    const addEmoji = (emoji: string) => {
        setInputMessage(prev => prev + emoji);
        inputRef.current?.focus();
    };

    const handleDeleteMessage = async (messageId: number) => {
        if (!confirm('이 메시지를 삭제하시겠습니까?')) return;

        try {
            const res = await fetch(`/api/chat/message/${messageId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${authToken}`
                }
            });

            if (res.ok) {
                // Remove from local state
                setMessages(prev => prev.filter(m => m.id !== messageId));
            }
        } catch (err) {
            console.error('Failed to delete message:', err);
        }
    };

    const formatTime = (timestamp: number) => {
        const date = new Date(timestamp);
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    };

    const formatNumber = (num: number) => {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
        return num.toString();
    };

    return (
        <div className="flex-1 flex flex-col bg-gradient-to-b from-slate-900 via-slate-950 to-black overflow-hidden">
            {/* Header */}
            <div className="bg-slate-900/80 backdrop-blur-sm border-b border-white/10 p-4 flex items-center gap-3 flex-shrink-0">
                <ChatBubbleLeftRightIcon className="w-6 h-6 text-blue-400" />
                <div>
                    <h2 className="text-xl font-black text-white">전체 채팅</h2>
                    <p className="text-xs text-slate-400">모든 유저와 실시간 대화</p>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {isLoading ? (
                    <div className="text-center text-slate-500 py-8">
                        채팅 로딩 중...
                    </div>
                ) : messages.length === 0 ? (
                    <div className="text-center text-slate-500 py-8">
                        <ChatBubbleLeftRightIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p>아직 채팅 메시지가 없습니다.</p>
                        <p className="text-xs mt-1">첫 메시지를 보내보세요!</p>
                    </div>
                ) : (
                    messages.map((msg, idx) => {
                        const isMyMessage = msg.nickname === playerNickname;
                        return (
                            <div
                                key={idx}
                                className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'} animate-slideIn group/message`}
                            >
                                <div className={`max-w-[80%] sm:max-w-[70%] ${isMyMessage ? 'items-end' : 'items-start'} flex flex-col gap-1 relative`}>
                                    {!isMyMessage && (
                                        <div className="flex items-center gap-2 px-2 flex-wrap">
                                            {msg.badge && (
                                                <span className="text-[10px] bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 px-2 py-0.5 rounded-full font-bold">
                                                    {BadgeService.getBadgeDisplay(msg.badge)}
                                                </span>
                                            )}
                                            <span className="text-xs font-bold text-blue-400">{msg.nickname}</span>
                                            {msg.combatPower !== undefined && msg.combatPower > 0 && (
                                                <span className="text-[9px] text-yellow-400 bg-yellow-500/10 px-1.5 py-0.5 rounded border border-yellow-500/30">
                                                    CP {formatNumber(msg.combatPower)}
                                                </span>
                                            )}
                                            {msg.maxEnhancement !== undefined && msg.maxEnhancement > 0 && (
                                                <span className="text-[9px] text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded border border-purple-500/30">
                                                    +{msg.maxEnhancement}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                    <div className="flex items-start gap-2">
                                        <div className={`rounded-2xl px-4 py-2.5 ${
                                            isMyMessage
                                                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white'
                                                : 'bg-slate-800/80 text-slate-200 border border-white/10'
                                        }`}>
                                            <p className="text-sm whitespace-pre-wrap break-words">{msg.message}</p>
                                        </div>
                                        {isAdmin && msg.id && (
                                            <button
                                                onClick={() => handleDeleteMessage(msg.id!)}
                                                className="opacity-0 group-hover/message:opacity-100 transition-opacity bg-red-600/80 hover:bg-red-500 p-1.5 rounded-lg"
                                                title="메시지 삭제 (관리자)"
                                            >
                                                <TrashIcon className="w-3 h-3 text-white" />
                                            </button>
                                        )}
                                    </div>
                                    <div className="text-[10px] text-slate-500 px-2">
                                        {formatTime(msg.timestamp)}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="bg-slate-900/80 backdrop-blur-sm border-t border-white/10 p-4 flex-shrink-0 relative">
                {/* Emoji Picker */}
                {showEmojiPicker && (
                    <div className="absolute bottom-full left-4 right-4 mb-2 bg-slate-800 border border-white/20 rounded-2xl p-4 shadow-2xl max-h-64 overflow-y-auto custom-scrollbar">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-bold text-white">이모티콘</h3>
                            <button
                                onClick={() => setShowEmojiPicker(false)}
                                className="text-slate-400 hover:text-white"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="grid grid-cols-8 gap-2">
                            {EMOJIS.map((emoji, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => addEmoji(emoji)}
                                    className="text-2xl hover:scale-125 transition-transform active:scale-95 p-2 rounded-lg hover:bg-white/10"
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <form onSubmit={handleSendMessage} className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                        className={`p-3 rounded-xl border transition-all ${
                            showEmojiPicker
                                ? 'bg-blue-600 border-blue-400 text-white'
                                : 'bg-slate-800 border-white/10 text-slate-400 hover:text-white hover:bg-slate-700'
                        }`}
                    >
                        <FaceSmileIcon className="w-5 h-5" />
                    </button>
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="메시지를 입력하세요..."
                        className="flex-1 bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                        maxLength={200}
                    />
                    <button
                        type="submit"
                        disabled={!inputMessage.trim()}
                        className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold px-6 py-3 rounded-xl transition-all active:scale-95 flex items-center gap-2"
                    >
                        <PaperAirplaneIcon className="w-5 h-5" />
                        전송
                    </button>
                </form>
            </div>

            <style>{`
                @keyframes slideIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slideIn {
                    animation: slideIn 0.3s ease-out;
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: rgba(0, 0, 0, 0.2);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(255, 255, 255, 0.4);
                }
            `}</style>
        </div>
    );
}
