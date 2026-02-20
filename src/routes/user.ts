import { Router } from "express";
import { createUser, getUsers, updateUser, deleteUser } from "../controller/user";
const router = Router();

router.post("/create", createUser);
router.get("/get", getUsers);
router.put('/update', updateUser)
router.delete('/delete', deleteUser)
export default router;