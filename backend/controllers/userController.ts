import type { Request, Response } from "express";
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../models/userModel.js";

export function getUsers(req: Request, res: Response) {
  res.json(getAllUsers());
}

export function getUser(req: Request, res: Response) {
  const id = Number(req.params.id);
  const user = getUserById(id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
}

export function addUser(req: Request, res: Response) {
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ message: "Name and email required" });
  const user = createUser({ name, email });
  res.status(201).json(user);
}

export function editUser(req: Request, res: Response) {
  const id = Number(req.params.id);
  const { name, email } = req.body;
  const user = updateUser(id, { name, email });
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
}

export function removeUser(req: Request, res: Response) {
  const id = Number(req.params.id);
  const success = deleteUser(id);
  if (!success) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User deleted" });
}
