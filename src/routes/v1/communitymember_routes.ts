import { Router } from "express";
import {
  handle_add_community_member,
  handle_get_community_member_by_id,
  handle_get_community_members,
  handle_update_community_member,
  handle_remove_community_member,
} from "../../controllers/communitymember_controller";

const router = Router();

router.post("/", handle_add_community_member);
router.get("/", handle_get_community_members);
router.get("/:id", handle_get_community_member_by_id);
router.put("/:id", handle_update_community_member);
router.delete("/:id", handle_remove_community_member);

export default router;
