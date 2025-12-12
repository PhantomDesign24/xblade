const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'game.db');
const db = new sqlite3.Database(dbPath);

db.all('SELECT id, type, message, from_user, timestamp FROM announcements ORDER BY timestamp DESC LIMIT 10', [], (err, rows) => {
    if (err) {
        console.error('Error:', err);
        process.exit(1);
    }
    console.log('Recent announcements:');
    console.table(rows);
    db.close();
    process.exit(0);
});
