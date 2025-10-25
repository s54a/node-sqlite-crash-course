import * as User from "../models/userModel.js";

export async function getUsers(req, res) {
  const users = await User.getAllUsers();
  res.json(users);
}

export async function getUser(req, res) {
  const user = await User.getUserById(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
}

export async function createUser(req, res) {
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ message: "Name and email required" });
  const user = await User.createUser(name, email);
  res.status(201).json(user);
}

export async function updateUser(req, res) {
  const { name, email } = req.body;
  const { id } = req.params;
  const user = await User.getUserById(id);
  if (!user) return res.status(404).json({ message: "User not found" });
  const updated = await User.updateUser(id, name, email);
  res.json(updated);
}

export async function deleteUser(req, res) {
  const { id } = req.params;
  const user = await User.getUserById(id);
  if (!user) return res.status(404).json({ message: "User not found" });
  await User.deleteUser(id);
  res.json({ message: "User deleted" });
}
