const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'sensor_data.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS readings (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    distance  REAL    NOT NULL,
    status    TEXT    NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;