import { db } from "../db/database.js";

export interface IUser {
  id?: number | bigint | string | null;
  name: string;
  email: string;
}

export function getAllUsers(): IUser[] {
  const rows = db.prepare("SELECT * FROM users").all() as any[];
  return rows.map((r) => ({ id: Number(r.id), name: r.name, email: r.email }));
}

export function getUserById(id: number): IUser | null {
  const row = db.prepare("SELECT * FROM users WHERE id = ?").get(id) as
    | IUser
    | undefined;
  return row ?? null;
}

export function createUser(user: { name: string; email: string }): IUser {
  const info = db
    .prepare("INSERT INTO users (name, email) VALUES (?, ?)")
    .run(user.name, user.email);
  return { id: info.lastInsertRowid, ...user };
}

export function updateUser(
  id: number,
  user: { name: string; email: string }
): IUser | null {
  const exists = getUserById(id);
  if (!exists) return null;
  db.prepare("UPDATE users SET name = ?, email = ? WHERE id = ?").run(
    user.name,
    user.email,
    id
  );
  return { id, ...user };
}

export function deleteUser(id: number): boolean {
  const exists = getUserById(id);
  if (!exists) return false;
  db.prepare("DELETE FROM users WHERE id = ?").run(id);
  return true;
}
