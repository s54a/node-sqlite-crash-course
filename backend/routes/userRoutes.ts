import express, { type Router } from "express";
import {
  getUsers,
  getUser,
  addUser,
  editUser,
  removeUser,
} from "../controllers/userController.js";

const router: Router = express.Router();

router.route("/").get(getUsers).post(addUser);
router.route("/:id").get(getUser).put(editUser).delete(removeUser);

export default router;
