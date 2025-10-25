import * as User from "../models/userModel.js";

export function getUsers(req, res) {
  try {
    const users = User.getAllUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function getUser(req, res) {
  try {
    const user = User.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function createUser(req, res) {
  try {
    const { name, email } = req.body;
    if (!name || !email)
      return res.status(400).json({ message: "Name and email required" });
    const user = User.createUser(name, email);
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function updateUser(req, res) {
  try {
    const { name, email } = req.body;
    const { id } = req.params;
    const user = User.getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    const updated = User.updateUser(id, name, email);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export function deleteUser(req, res) {
  try {
    const { id } = req.params;
    const user = User.getUserById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    const result = User.deleteUser(id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
