import { Router } from "express";
import { getTasks, createTask, updateTask,deleTask} from "../controllers/task.controller.js";

const router = Router()

router.get("/", getTasks)
router.post("/", createTask)
router.put("/:id", updateTask)
router.delete("/:id", deleTask)

export default router