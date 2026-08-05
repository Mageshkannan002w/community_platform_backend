import { Router } from "express";
import {
  handle_create_community,
  handle_get_community_by_id,
  handle_get_all_communities,
  handle_update_community_by_id,
  handle_delete_community_by_id,
} from "../../controllers/community_controller";

const router = Router();

router.post("/", handle_create_community);
router.get("/", handle_get_all_communities);
router.get("/:id", handle_get_community_by_id);
router.put("/:id", handle_update_community_by_id);
router.delete("/:id", handle_delete_community_by_id);

export default router;
