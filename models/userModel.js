import db from "../db/database.js";

export function getAllUsers() {
  return db.prepare("SELECT * FROM users").all();
}

export function getUserById(id) {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
}

export function createUser(name, email) {
  const stmt = db.prepare("INSERT INTO users (name, email) VALUES (?, ?)");
  const info = stmt.run(name, email);
  return { id: info.lastInsertRowid, name, email };
}

export function updateUser(id, name, email) {
  const stmt = db.prepare("UPDATE users SET name = ?, email = ? WHERE id = ?");
  stmt.run(name, email, id);
  return getUserById(id);
}

export function deleteUser(id) {
  const stmt = db.prepare("DELETE FROM users WHERE id = ?");
  stmt.run(id);
  return { message: "User deleted" };
}
