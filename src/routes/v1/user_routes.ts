import { Router } from "express";
import {
  handle_create_user,
  handle_get_user_by_id,
  handle_get_all_users,
  handle_update_user_by_id,
  handle_delete_user_by_id,
} from "../../controllers/user_controller";

const router = Router();

router.post("/", handle_create_user);
router.get("/", handle_get_all_users);
router.get("/:id", handle_get_user_by_id);
router.put("/:id", handle_update_user_by_id);
router.delete("/:id", handle_delete_user_by_id);

export default router;
