import db from "../db/database.js";

export async function getAllUsers() {
  return db.all("SELECT * FROM users");
}

export async function getUserById(id) {
  return db.get("SELECT * FROM users WHERE id = ?", id);
}

export async function createUser(name, email) {
  const result = await db.run(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    name,
    email
  );
  return { id: result.lastID, name, email };
}

export async function updateUser(id, name, email) {
  await db.run(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    name,
    email,
    id
  );
  return getUserById(id);
}

export async function deleteUser(id) {
  await db.run("DELETE FROM users WHERE id = ?", id);
  return { message: "User deleted" };
}
