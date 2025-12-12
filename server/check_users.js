const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'game.db');
const db = new sqlite3.Database(dbPath);

db.all(`SELECT id, username, nickname FROM users`, [], (err, rows) => {
    if (err) {
        console.error('Error:', err);
        process.exit(1);
    }

    console.log('All users in database:');
    console.log(JSON.stringify(rows, null, 2));

    db.close();
    process.exit(0);
});
