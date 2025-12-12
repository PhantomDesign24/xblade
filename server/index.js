const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const compression = require('compression');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const PORT = 3001;
const JWT_SECRET = 'infinite-blade-secret-key-change-this'; // 실무에서는 환경변수로 관리

// Middleware
app.use(compression()); // Gzip compression
app.use(cors());
app.use(express.json({ limit: '10mb' })); // 게임 데이터가 클 수 있으므로 제한 확장

// --- DATABASE SETUP (SQLite) ---
const dbPath = path.resolve(__dirname, 'game.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('DB Connection Error:', err.message);
    else console.log('Connected to SQLite database.');
});

// 테이블 생성 (유저 정보 + 게임 데이터 JSON 저장)
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE,
        password TEXT,
        nickname TEXT,
        game_data TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        last_login DATETIME
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS announcements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        type TEXT NOT NULL,
        message TEXT NOT NULL,
        from_user TEXT,
        timestamp INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS activity_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        gold INTEGER,
        ruby INTEGER,
        sword_count INTEGER,
        max_level INTEGER,
        combat_power INTEGER,
        logged_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS chat_messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        nickname TEXT NOT NULL,
        message TEXT NOT NULL,
        timestamp INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS banned_words (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        word TEXT NOT NULL UNIQUE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // 칭호 및 프로필 시스템을 위한 칼럼 추가 (기존 테이블이 있어도 안전)
    db.run(`ALTER TABLE users ADD COLUMN profile_image TEXT`, () => {});
    db.run(`ALTER TABLE users ADD COLUMN earned_badges TEXT DEFAULT '[]'`, () => {});
    db.run(`ALTER TABLE users ADD COLUMN selected_badge TEXT`, () => {});
    db.run(`ALTER TABLE users ADD COLUMN total_playtime INTEGER DEFAULT 0`, () => {});
});

// 30일 이상 오래된 로그 자동 삭제 (서버 시작 시 1회)
db.run(`DELETE FROM activity_logs WHERE logged_at < datetime('now', '-30 days')`);
// 오래된 채팅 메시지 삭제 (최근 100개만 유지)
db.run(`DELETE FROM chat_messages WHERE id NOT IN (SELECT id FROM chat_messages ORDER BY timestamp DESC LIMIT 100)`);

// 5분마다 전체 유저 활동 로그 수집 (온라인+오프라인 모두)
setInterval(() => {
    db.all(`SELECT username, game_data FROM users WHERE game_data IS NOT NULL`, [], (err, users) => {
        if (err) return console.error('Failed to collect activity logs:', err);

        users.forEach(user => {
            try {
                const gameData = JSON.parse(user.game_data);
                if (!gameData || !gameData.player) return;

                const swords = gameData.swords || [];
                const maxLevel = swords.reduce((max, s) => Math.max(max, s.level || 0), 0);
                const combatPower = swords.reduce((sum, s) => sum + (s.attack || 0), 0);

                db.run(`INSERT INTO activity_logs (username, gold, ruby, sword_count, max_level, combat_power)
                        VALUES (?, ?, ?, ?, ?, ?)`,
                    [user.username, gameData.player.gold || 0, gameData.player.ruby || 0, swords.length, maxLevel, combatPower]);
            } catch (e) {
                console.error('Failed to log user:', user.username, e);
            }
        });
    });
}, 5 * 60 * 1000); // 5분

// --- HTTP API ROUTES (Auth & Save) ---

// 1. 회원가입
app.post('/api/register', async (req, res) => {
    const { username, password, nickname } = req.body;
    if (!username || !password || !nickname) {
        return res.status(400).json({ error: '모든 필드를 입력해주세요.' });
    }

    // 닉네임 중복 체크
    db.get(`SELECT nickname FROM users WHERE nickname = ?`, [nickname], async (err, existingNickname) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        if (existingNickname) {
            return res.status(409).json({ error: '이미 사용 중인 닉네임입니다.' });
        }

        // 금지어 체크
        db.all(`SELECT word FROM banned_words`, [], async (bannedErr, bannedWords) => {
            if (!bannedErr && bannedWords) {
                const lowerNickname = nickname.toLowerCase();
                for (const banned of bannedWords) {
                    if (lowerNickname.includes(banned.word.toLowerCase())) {
                        return res.status(400).json({ error: '사용할 수 없는 닉네임입니다.' });
                    }
                }
            }

            try {
                const hashedPassword = await bcrypt.hash(password, 10);
                const initialGameData = JSON.stringify(null);

                const query = `INSERT INTO users (username, password, nickname, game_data) VALUES (?, ?, ?, ?)`;
                db.run(query, [username, hashedPassword, nickname, initialGameData], function(err) {
                    if (err) {
                        if (err.message.includes('UNIQUE constraint failed')) {
                            return res.status(409).json({ error: '이미 존재하는 아이디입니다.' });
                        }
                        return res.status(500).json({ error: 'DB Error' });
                    }
                    res.status(201).json({ message: '회원가입 성공!' });
                });
            } catch (e) {
                res.status(500).json({ error: 'Server Error' });
            }
        });
    });
});

// 2. 로그인
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    db.get(`SELECT * FROM users WHERE username = ?`, [username], async (err, user) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        if (!user) return res.status(401).json({ error: '존재하지 않는 아이디입니다.' });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ error: '비밀번호가 일치하지 않습니다.' });

        // 토큰 발급
        const token = jwt.sign({ id: user.id, username: user.username, nickname: user.nickname }, JWT_SECRET, { expiresIn: '7d' });
        
        // 마지막 로그인 업데이트
        db.run(`UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = ?`, [user.id]);

        res.json({
            token,
            username: user.username,
            nickname: user.nickname,
            gameData: user.game_data ? JSON.parse(user.game_data) : null
        });
    });
});

// 3. 게임 데이터 저장 (인증 필요)
app.post('/api/save', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token' });

    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });

        const { gameData } = req.body;
        const jsonStr = JSON.stringify(gameData);

        db.run(`UPDATE users SET game_data = ? WHERE id = ?`, [jsonStr, decoded.id], (dbErr) => {
            if (dbErr) return res.status(500).json({ error: 'Save failed' });
            res.json({ success: true });
        });
    });
});

// 4. 현재 사용자 정보 가져오기 (토큰으로 자동 로그인용)
app.get('/api/me', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token' });

    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });

        db.get(`SELECT * FROM users WHERE id = ?`, [decoded.id], (dbErr, user) => {
            if (dbErr) return res.status(500).json({ error: 'DB Error' });
            if (!user) return res.status(404).json({ error: 'User not found' });

            res.json({
                username: user.username,
                nickname: user.nickname,
                gameData: user.game_data ? JSON.parse(user.game_data) : null
            });
        });
    });
});

// 5. 공지사항 목록 가져오기 (최근 100개)
app.get('/api/announcements', (req, res) => {
    db.all(`SELECT * FROM announcements ORDER BY timestamp DESC LIMIT 100`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        res.json(rows || []);
    });
});

// 6. 채팅 메시지 가져오기
app.get('/api/chat/messages', (req, res) => {
    db.all(`SELECT id, username, nickname, message, timestamp
            FROM chat_messages
            ORDER BY timestamp DESC
            LIMIT 100`, [], (err, messages) => {
        if (err) return res.status(500).json({ error: 'DB Error' });

        // 각 메시지에 대해 유저의 최신 전투력/레벨/칭호 정보 추가
        const messagesWithStats = messages.reverse().map(msg => {
            return new Promise((resolve) => {
                db.get(`SELECT game_data, selected_badge FROM users WHERE username = ?`, [msg.username], (err, user) => {
                    let combatPower = 0;
                    let maxEnhancement = 0;

                    if (!err && user && user.game_data) {
                        try {
                            const gameData = JSON.parse(user.game_data);
                            const swords = gameData.swords || [];
                            combatPower = swords.reduce((sum, s) => sum + (s.attack || 0), 0);
                            maxEnhancement = swords.reduce((max, s) => Math.max(max, s.level || 0), 0);
                        } catch (e) {}
                    }

                    resolve({
                        ...msg,
                        combatPower,
                        maxEnhancement,
                        badge: user?.selected_badge || null
                    });
                });
            });
        });

        Promise.all(messagesWithStats).then(results => {
            res.json(results);
        });
    });
});

// 7. 칭호 변경
app.post('/api/profile/badge', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token' });

    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });

        const { badgeId } = req.body;

        db.run(`UPDATE users SET selected_badge = ? WHERE id = ?`, [badgeId, decoded.id], function(updateErr) {
            if (updateErr) return res.status(500).json({ error: 'DB Error' });
            res.json({ success: true, selectedBadge: badgeId });
        });
    });
});

// 7-1. 프로필 이미지 변경
app.post('/api/profile/image', (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token' });

    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });

        const { imageData } = req.body;

        // Validate base64 image (max 500KB)
        if (!imageData || !imageData.startsWith('data:image/')) {
            return res.status(400).json({ error: 'Invalid image format' });
        }

        // Check size (base64 is ~1.33x original size)
        if (imageData.length > 700000) {
            return res.status(400).json({ error: 'Image too large (max 500KB)' });
        }

        db.run(`UPDATE users SET profile_image = ? WHERE id = ?`, [imageData, decoded.id], function(updateErr) {
            if (updateErr) return res.status(500).json({ error: 'DB Error' });
            res.json({ success: true, profileImage: imageData });
        });
    });
});

// 8. 최근 활동 및 게임 통계 (로그인 페이지용)
app.get('/api/game-stats', (req, res) => {
    // 전체 통계 - users 테이블에서 직접 계산
    db.all(`SELECT game_data FROM users WHERE game_data IS NOT NULL`, [], (err, users) => {
        if (err) return res.status(500).json({ error: 'DB Error' });

        let totalSwords = 0;
        let highestCP = 0;

        users.forEach(user => {
            try {
                if (!user.game_data) return;
                const gameData = JSON.parse(user.game_data);
                if (!gameData || !gameData.swords) return;

                const swords = gameData.swords || [];
                totalSwords += swords.length;

                // Calculate combat power
                const combatPower = swords.reduce((sum, s) => sum + (s.attack || 0), 0);
                if (combatPower > highestCP) {
                    highestCP = combatPower;
                }
            } catch (e) {
                // Silently skip invalid data
            }
        });

        // 최근 공지사항을 활동으로 표시 (최근 20개)
        db.all(`SELECT message, from_user as username, timestamp
                FROM announcements
                WHERE type = 'ACTION' OR type = 'ENHANCE'
                ORDER BY timestamp DESC
                LIMIT 20`, [], (err2, activities) => {
            if (err2) return res.status(500).json({ error: 'DB Error' });

            res.json({
                activities: activities || [],
                stats: {
                    totalUsers: users.length,
                    totalSwords: totalSwords,
                    onlineNow: userSockets.size,
                    highestCP: highestCP
                }
            });
        });
    });
});

// 7. 랭킹 조회 (CP, 레벨, 골드, 루비)
app.get('/api/rankings', (req, res) => {
    const { type = 'cp' } = req.query; // cp, level, gold, ruby

    db.all(`SELECT username, nickname, game_data FROM users WHERE game_data IS NOT NULL`, [], (err, users) => {
        if (err) return res.status(500).json({ error: 'DB Error' });

        const rankings = users.map(user => {
            try {
                const data = JSON.parse(user.game_data);
                if (!data || !data.swords) return null;

                // Calculate stats
                const cp = data.swords.reduce((sum, s) => sum + (s.attack || 0), 0);
                const maxLevel = data.swords.reduce((max, s) => Math.max(max, s.level || 0), 0);
                const maxTranscendence = data.swords.reduce((max, s) => Math.max(max, s.transcendence || 0), 0);
                const gold = data.player?.gold || 0;
                const ruby = data.player?.ruby || 0;
                const swordCount = data.swords.length;

                return {
                    nickname: user.nickname,
                    cp,
                    maxLevel,
                    maxTranscendence,
                    gold,
                    ruby,
                    swordCount
                };
            } catch (e) {
                return null;
            }
        }).filter(u => u !== null);

        // Sort based on type
        rankings.sort((a, b) => {
            if (type === 'cp') return b.cp - a.cp;
            if (type === 'level') {
                if (b.maxLevel !== a.maxLevel) return b.maxLevel - a.maxLevel;
                return b.maxTranscendence - a.maxTranscendence;
            }
            if (type === 'gold') return b.gold - a.gold;
            if (type === 'ruby') return b.ruby - a.ruby;
            return 0;
        });

        // Return top 100
        res.json(rankings.slice(0, 100));
    });
});

// 관리자 권한 검증 미들웨어
const verifyAdmin = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ error: 'No token' });

    const token = authHeader.split(' ')[1];
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });

        db.get(`SELECT * FROM users WHERE id = ?`, [decoded.id], (dbErr, user) => {
            if (dbErr) return res.status(500).json({ error: 'DB Error' });
            const nickname = user && user.nickname ? user.nickname.toLowerCase() : '';
            const username = user && user.username ? user.username : '';
            const isAdmin = username === '365850' || nickname === 'admin' || nickname === 'gm';
            if (!isAdmin) {
                return res.status(403).json({ error: 'Admin only' });
            }
            req.userId = decoded.id;
            req.adminUser = user;
            next();
        });
    });
};

// 6. 관리자: 채팅 메시지 삭제
app.delete('/api/chat/message/:id', verifyAdmin, (req, res) => {
    const messageId = req.params.id;

    db.run(`DELETE FROM chat_messages WHERE id = ?`, [messageId], function(err) {
        if (err) return res.status(500).json({ error: 'DB Error' });

        // Broadcast deletion to all users
        io.emit('chat_message_deleted', { messageId: parseInt(messageId) });

        res.json({ success: true });
    });
});

// 6-1. 관리자: 모든 유저에게 루비 일괄 지급
app.post('/api/admin/give-all-ruby', verifyAdmin, (req, res) => {
    const { rubyAmount } = req.body;
    if (!rubyAmount || rubyAmount <= 0) {
        return res.status(400).json({ error: 'Invalid amount' });
    }

    db.all(`SELECT id, username, nickname, game_data FROM users`, [], (err, users) => {
        if (err) return res.status(500).json({ error: 'DB Error' });

        let updatedCount = 0;
        const errors = [];

        users.forEach(user => {
            try {
                let gameData = user.game_data ? JSON.parse(user.game_data) : null;

                // game_data가 없는 유저는 스킵
                if (!gameData) return;

                if (!gameData.player) gameData.player = { gold: 0, ruby: 0, protectionScrolls: 0 };

                gameData.player.ruby = (gameData.player.ruby || 0) + rubyAmount;

                db.run(`UPDATE users SET game_data = ? WHERE id = ?`, [JSON.stringify(gameData), user.id], (updateErr) => {
                    if (updateErr) {
                        errors.push(user.username);
                    } else {
                        updatedCount++;

                        // 온라인 유저에게 실시간 알림
                        const targetSocketId = userSockets.get(user.nickname);
                        if (targetSocketId) {
                            io.to(targetSocketId).emit('admin_currency_update', {
                                ruby: rubyAmount,
                                message: `관리자가 모든 유저에게 루비 ${rubyAmount}개를 지급했습니다!`
                            });
                        }
                    }
                });
            } catch (e) {
                console.error('Failed to process user:', user.username, e);
            }
        });

        // 전체 공지
        setTimeout(() => {
            io.emit('global_ticker', {
                type: 'NOTICE',
                message: `관리자가 모든 유저에게 루비 ${rubyAmount}개를 지급했습니다!`,
                from: 'SYSTEM',
                timestamp: Date.now()
            });

            res.json({
                success: true,
                totalUsers: users.length,
                updatedCount: updatedCount
            });
        }, 1000);
    });
});

// 7. 관리자: 유저에게 아이템 보내기
app.post('/api/admin/send-sword', verifyAdmin, (req, res) => {
    const { targetUsername, swordData } = req.body;
    if (!targetUsername || !swordData) {
        return res.status(400).json({ error: 'Missing data' });
    }

    // 대상 유저 찾기
    db.get(`SELECT * FROM users WHERE username = ?`, [targetUsername], (err, user) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        if (!user) return res.status(404).json({ error: 'User not found' });

        let gameData = user.game_data ? JSON.parse(user.game_data) : { swords: [] };
        if (!gameData.swords) gameData.swords = [];

        // 검 추가
        gameData.swords.push(swordData);

        // DB 업데이트
        db.run(`UPDATE users SET game_data = ? WHERE id = ?`,
            [JSON.stringify(gameData), user.id],
            (updateErr) => {
                if (updateErr) return res.status(500).json({ error: 'Update failed' });

                // 실시간 업데이트: 해당 유저가 온라인이면 소켓으로 전송
                let targetSocketId = userSockets.get(user.username);
                if (!targetSocketId) {
                    targetSocketId = userSockets.get(user.nickname);
                }

                console.log('[Server] Sending sword to:', user.username, 'or', user.nickname, 'socket:', targetSocketId);

                if (targetSocketId) {
                    io.to(targetSocketId).emit('receive_item', {
                        swordData: swordData
                    });
                    console.log('[Server] Sword sent!');
                }

                res.json({ success: true });
            }
        );
    });
});

// 7. 관리자: 유저 목록 조회
app.get('/api/admin/users', verifyAdmin, (req, res) => {
    db.all(`SELECT id, username, nickname, created_at, last_login FROM users ORDER BY last_login DESC`, [], (err, users) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        res.json(users);
    });
});

// 8. 관리자: 특정 유저 상세 조회
app.get('/api/admin/users/:username', verifyAdmin, (req, res) => {
    db.get(`SELECT * FROM users WHERE username = ?`, [req.params.username], (err, user) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        if (!user) return res.status(404).json({ error: 'User not found' });

        const gameData = user.game_data ? JSON.parse(user.game_data) : {};
        res.json({
            id: user.id,
            username: user.username,
            nickname: user.nickname,
            created_at: user.created_at,
            last_login: user.last_login,
            gameData
        });
    });
});

// 9. 관리자: 골드/루비/주문서 지급
app.post('/api/admin/users/:username/currency', verifyAdmin, (req, res) => {
    const { gold, ruby, protectionScrolls } = req.body;

    db.get(`SELECT * FROM users WHERE username = ?`, [req.params.username], (err, user) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        if (!user) return res.status(404).json({ error: 'User not found' });

        let gameData = user.game_data ? JSON.parse(user.game_data) : {};
        if (!gameData.player) gameData.player = { gold: 0, ruby: 0, protectionScrolls: 0 };

        if (gold !== undefined) gameData.player.gold = Math.max(0, (gameData.player.gold || 0) + gold);
        if (ruby !== undefined) gameData.player.ruby = Math.max(0, (gameData.player.ruby || 0) + ruby);
        if (protectionScrolls !== undefined) gameData.player.protectionScrolls = Math.max(0, (gameData.player.protectionScrolls || 0) + protectionScrolls);

        db.run(`UPDATE users SET game_data = ? WHERE id = ?`,
            [JSON.stringify(gameData), user.id],
            (updateErr) => {
                if (updateErr) return res.status(500).json({ error: 'Update failed' });

                // 실시간 업데이트: 해당 유저가 온라인이면 소켓으로 전송
                // username이 아니라 nickname으로 저장되어 있을 수 있음
                let targetSocketId = userSockets.get(user.username);
                if (!targetSocketId) {
                    // nickname으로도 찾아보기
                    targetSocketId = userSockets.get(user.nickname);
                }

                console.log('[Server] Sending currency update to:', user.username, 'or', user.nickname, 'socket:', targetSocketId);

                if (targetSocketId) {
                    io.to(targetSocketId).emit('admin_currency_update', {
                        gold: gameData.player.gold,
                        ruby: gameData.player.ruby,
                        protectionScrolls: gameData.player.protectionScrolls
                    });
                    console.log('[Server] Currency update sent!');
                } else {
                    console.log('[Server] User is offline, update saved to DB only');
                }

                res.json({
                    success: true,
                    newGold: gameData.player.gold,
                    newRuby: gameData.player.ruby,
                    newScrolls: gameData.player.protectionScrolls
                });
            }
        );
    });
});

// 10. 관리자: 금지어 목록 조회
app.get('/api/admin/banned-words', verifyAdmin, (req, res) => {
    db.all(`SELECT * FROM banned_words ORDER BY created_at DESC`, [], (err, words) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        res.json(words || []);
    });
});

// 11. 관리자: 금지어 추가
app.post('/api/admin/banned-words', verifyAdmin, (req, res) => {
    const { word } = req.body;
    if (!word || !word.trim()) {
        return res.status(400).json({ error: 'Invalid word' });
    }

    db.run(`INSERT INTO banned_words (word) VALUES (?)`, [word.trim()], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE')) {
                return res.status(409).json({ error: '이미 등록된 금지어입니다.' });
            }
            return res.status(500).json({ error: 'DB Error' });
        }
        res.json({ success: true, id: this.lastID });
    });
});

// 12. 관리자: 금지어 삭제
app.delete('/api/admin/banned-words/:id', verifyAdmin, (req, res) => {
    const wordId = req.params.id;

    db.run(`DELETE FROM banned_words WHERE id = ?`, [wordId], function(err) {
        if (err) return res.status(500).json({ error: 'DB Error' });
        res.json({ success: true });
    });
});

// 12-1. 관리자: 유저 닉네임 변경
app.post('/api/admin/users/:username/nickname', verifyAdmin, (req, res) => {
    const { newNickname } = req.body;
    if (!newNickname || !newNickname.trim()) {
        return res.status(400).json({ error: 'Invalid nickname' });
    }

    // 닉네임 중복 체크
    db.get(`SELECT nickname FROM users WHERE nickname = ? AND username != ?`, [newNickname, req.params.username], (err, existing) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        if (existing) {
            return res.status(409).json({ error: '이미 사용 중인 닉네임입니다.' });
        }

        // 금지어 체크
        db.all(`SELECT word FROM banned_words`, [], (bannedErr, bannedWords) => {
            if (!bannedErr && bannedWords) {
                const lowerNickname = newNickname.toLowerCase();
                for (const banned of bannedWords) {
                    if (lowerNickname.includes(banned.word.toLowerCase())) {
                        return res.status(400).json({ error: '금지어가 포함된 닉네임입니다.' });
                    }
                }
            }

            // 기존 닉네임 조회
            db.get(`SELECT nickname FROM users WHERE username = ?`, [req.params.username], (nickErr, userInfo) => {
                if (nickErr || !userInfo) return res.status(404).json({ error: 'User not found' });

                const oldNickname = userInfo.nickname;

                // 닉네임 변경
                db.run(`UPDATE users SET nickname = ? WHERE username = ?`, [newNickname, req.params.username], function(updateErr) {
                    if (updateErr) return res.status(500).json({ error: 'DB Error' });

                    // 모든 로그의 닉네임도 함께 업데이트
                    db.run(`UPDATE chat_messages SET nickname = ? WHERE username = ?`, [newNickname, req.params.username]);
                    db.run(`UPDATE announcements SET from_user = ? WHERE from_user = ?`, [newNickname, oldNickname]);

                    // 온라인 유저에게 즉시 반영 (강제 로그아웃)
                    const targetSocketId = userSockets.get(oldNickname);
                    if (targetSocketId) {
                        // 닉네임 매핑 업데이트
                        userSockets.delete(oldNickname);
                        userSockets.set(newNickname, targetSocketId);

                        // 해당 유저에게 알림
                        io.to(targetSocketId).emit('nickname_changed', {
                            newNickname: newNickname,
                            message: '관리자가 닉네임을 변경했습니다. 새로고침해주세요.'
                        });
                    }

                    res.json({ success: true, newNickname });
                });
            });
        });
    });
});

// 13. 관리자: 게임 통계
app.get('/api/admin/statistics', verifyAdmin, (req, res) => {
    db.get(`SELECT COUNT(*) as totalUsers FROM users`, [], (err, count) => {
        if (err) return res.status(500).json({ error: 'DB Error' });

        db.all(`SELECT game_data FROM users WHERE game_data IS NOT NULL`, [], (err, users) => {
            if (err) return res.status(500).json({ error: 'DB Error' });

            let totalGold = 0, totalRuby = 0, totalSwords = 0, totalLevel = 0, swordCount = 0;

            users.forEach(u => {
                try {
                    const data = JSON.parse(u.game_data);
                    if (data.player) {
                        totalGold += data.player.gold || 0;
                        totalRuby += data.player.ruby || 0;
                    }
                    if (data.swords) {
                        totalSwords += data.swords.length;
                        data.swords.forEach(s => {
                            totalLevel += s.level || 0;
                            swordCount++;
                        });
                    }
                } catch (e) {}
            });

            res.json({
                totalUsers: count.totalUsers,
                onlineUsers: userSockets.size,
                totalGold,
                totalRuby,
                totalSwords,
                avgLevel: swordCount > 0 ? Math.floor(totalLevel / swordCount) : 0
            });
        });
    });
});


// --- SERVE STATIC REACT BUILD (Production) ---
// Serve static files
const buildPath = path.resolve(__dirname, '../build');
const imgPath = path.resolve(__dirname, '../img');

// Serve monster images
app.use('/img', express.static(imgPath));

// Serve React build
app.use(express.static(buildPath));

// For any other request, send back index.html for React Router
app.get('*', (req, res) => {
    res.sendFile(path.resolve(buildPath, 'index.html'));
});


// --- SOCKET.IO (Real-time Ticker) ---
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

const userSockets = new Map(); // username -> socket.id 매핑
const guestSockets = new Set(); // guest socket.id 세트

io.on('connection', (socket) => {
  // 새 연결 시 즉시 현재 온라인 유저 수 전송
  socket.emit('online_count', userSockets.size);
  socket.emit('guest_count', guestSockets.size);

  // 온라인 유저 목록 요청
  socket.on('request_online_users', () => {
    const onlineUsersList = Array.from(userSockets.keys());
    socket.emit('online_users_list', onlineUsersList);
    socket.emit('online_count', userSockets.size); // 카운트도 함께 전송
  });

  // 유저 로그인 (username 등록)
  socket.on('user_login', (data) => {
    if (data?.username) {
      socket.username = data.username;
      userSockets.set(data.username, socket.id);

      // 온라인 유저 수와 목록 업데이트
      io.emit('online_count', userSockets.size);
      io.emit('online_users_list', Array.from(userSockets.keys()));
    }
  });

  socket.on('player_action', (data) => {
    if (data?.message && data?.username) {
      // 이미 같은 username으로 접속된 소켓이 있으면 중복 카운트 방지
      const wasAlreadyOnline = userSockets.has(data.username);

      // username을 소켓에 저장
      socket.username = data.username;
      userSockets.set(data.username, socket.id);

      // 온라인 유저 수와 목록 업데이트
      io.emit('online_count', userSockets.size);
      io.emit('online_users_list', Array.from(userSockets.keys()));

      const announcement = {
        type: data.type || 'ACTION', // Use provided type or default to ACTION
        message: data.message,
        from: data.username,
        timestamp: Date.now()
      };

      // Save to DB (only important actions, not all)
      db.run(`INSERT INTO announcements (type, message, from_user, timestamp) VALUES (?, ?, ?, ?)`,
        [announcement.type, announcement.message, announcement.from, announcement.timestamp]);

      io.emit('global_ticker', announcement);

      // Also broadcast as player_action for real-time activity feed
      io.emit('player_action', {
        username: data.username,
        message: data.message,
        type: data.type || 'ACTION'
      });
    }
  });

  socket.on('admin_announce', (data) => {
    if (data?.message && data?.type) {
      const announcement = {
        type: data.type, // 'NOTICE' or 'GUIDE'
        message: data.message,
        from: data.from,
        timestamp: Date.now()
      };

      // Save to DB
      db.run(`INSERT INTO announcements (type, message, from_user, timestamp) VALUES (?, ?, ?, ?)`,
        [announcement.type, announcement.message, announcement.from, announcement.timestamp]);

      io.emit('global_ticker', announcement);
    }
  });

  // 관리자가 아이템 전송 (실시간)
  socket.on('admin_send_item', (data) => {
    if (data?.targetUsername && data?.swordData) {
      // 대상 유저의 소켓 ID 찾기
      const targetSocketId = userSockets.get(data.targetUsername);
      if (targetSocketId) {
        // 해당 유저에게만 전송
        io.to(targetSocketId).emit('receive_item', { swordData: data.swordData });
        console.log(`[Admin] Sent item to ${data.targetUsername}`);
      }
    }
  });

  // Guest connected (login page visitors)
  socket.on('guest_connected', () => {
    socket.isGuest = true;
    guestSockets.add(socket.id);
    io.emit('guest_count', guestSockets.size);
    console.log(`[Guest] Connected. Total guests: ${guestSockets.size}`);
  });

  // Guest disconnected (logged in or left)
  socket.on('guest_disconnected', () => {
    if (socket.isGuest) {
      socket.isGuest = false;
      guestSockets.delete(socket.id);
      io.emit('guest_count', guestSockets.size);
      console.log(`[Guest] Disconnected. Total guests: ${guestSockets.size}`);
    }
  });

  // Chat message
  socket.on('send_chat_message', (data) => {
    if (data?.message && data?.username && data?.nickname) {
      // Get user's game data to extract combat power, max enhancement, and badge
      db.get(`SELECT game_data, selected_badge FROM users WHERE username = ?`, [data.username], (err, user) => {
        let combatPower = 0;
        let maxEnhancement = 0;

        if (!err && user && user.game_data) {
          try {
            const gameData = JSON.parse(user.game_data);
            const swords = gameData.swords || [];

            // Calculate combat power (total attack)
            combatPower = swords.reduce((sum, s) => sum + (s.attack || 0), 0);

            // Find max enhancement level
            maxEnhancement = swords.reduce((max, s) => Math.max(max, s.level || 0), 0);
          } catch (e) {
            console.error('Failed to parse game data:', e);
          }
        }

        const chatMessage = {
          username: data.username,
          nickname: data.nickname,
          message: data.message,
          timestamp: Date.now(),
          combatPower: combatPower,
          maxEnhancement: maxEnhancement,
          badge: user?.selected_badge || null
        };

        // Save to DB
        db.run(`INSERT INTO chat_messages (username, nickname, message, timestamp) VALUES (?, ?, ?, ?)`,
          [chatMessage.username, chatMessage.nickname, chatMessage.message, chatMessage.timestamp],
          function(err) {
            if (!err) {
              // Add DB id to message
              const messageWithId = { ...chatMessage, id: this.lastID };
              // Broadcast to all users
              io.emit('chat_message', messageWithId);
            }
          });
      });
    }
  });

  socket.on('disconnect', () => {
    // username 매핑 제거
    if (socket.username) {
      userSockets.delete(socket.username);
      // 온라인 유저 수와 목록 업데이트
      io.emit('online_count', userSockets.size);
      io.emit('online_users_list', Array.from(userSockets.keys()));
    }

    // Guest 제거
    if (socket.isGuest) {
      guestSockets.delete(socket.id);
      io.emit('guest_count', guestSockets.size);
    }
  });
});

server.listen(PORT, () => {
  console.log(`
  ==================================================
  ⚔️  Infinite Blade DB Server Running  ⚔️
  ==================================================
  - Port: ${PORT}
  - DB: SQLite (game.db)
  `);
});