import { Router } from "express";
import { createUser, getUsers, updateUser, deleteUser ,bulkCreate} from "../controller/user";
const router = Router();

router.post("/create", createUser);
router.post("/bulkcreate", bulkCreate);
router.get("/get", getUsers);
router.put('/update', updateUser)
router.delete('/delete', deleteUser)
export default router;