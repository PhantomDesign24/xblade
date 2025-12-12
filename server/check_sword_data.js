const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'game.db');
const db = new sqlite3.Database(dbPath);

// 대상 유저명을 인자로 받기
const targetUser = process.argv[2] || 'admin';

db.get(`SELECT username, nickname, game_data FROM users WHERE username = ? OR nickname = ?`, [targetUser, targetUser], (err, user) => {
    if (err) {
        console.error('Error:', err);
        process.exit(1);
    }

    if (!user) {
        console.log(`User '${targetUser}' not found`);
        process.exit(1);
    }

    console.log(`\n=== User: ${user.nickname} (${user.username}) ===\n`);

    if (!user.game_data || user.game_data === 'null') {
        console.log('No game data found');
    } else {
        const gameData = JSON.parse(user.game_data);
        console.log(`Total swords: ${gameData.swords ? gameData.swords.length : 0}`);

        if (gameData.swords && gameData.swords.length > 0) {
            console.log('\nSwords in inventory:');
            gameData.swords.forEach((sword, idx) => {
                console.log(`  ${idx + 1}. +${sword.level} (초월: ${sword.transcendence}★) - ${sword.name} - Attack: ${sword.attack}`);
            });
        } else {
            console.log('No swords in inventory');
        }
    }

    db.close();
    process.exit(0);
});
