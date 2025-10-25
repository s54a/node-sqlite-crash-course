import sqlite3 from "node:sqlite";
import { open } from "node:sqlite";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = new URL(".", import.meta.url).pathname;

// Open a SQLite database file
const db = await open({
  filename: join(__dirname, "data.db"),
  driver: sqlite3.Database,
});

// Create table if not exists
await db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL
  )
`);

export default db;
