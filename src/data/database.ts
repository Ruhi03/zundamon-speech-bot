import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

let db: Database.Database;

export function initDatabase() {
  const dataDir = path.join(process.cwd(), 'src', 'data');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const dbPath = path.join(dataDir, 'settings.db');

  // 1. DB 연결
  db = new Database(dbPath);

  // 2. 초기 테이블 설정 (필수!)
  db.exec(`
      CREATE TABLE IF NOT EXISTS guild_settings (
        guild_id TEXT PRIMARY KEY,
        channel_id TEXT NOT NULL
      )
    `);

  console.info(`[DB] SQLite 가 성공적으로 장전되었다몬! (위치: ${dbPath}) 🟢`);
  return db;
}

export { db };