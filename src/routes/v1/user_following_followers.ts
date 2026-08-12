import { Router } from "express";
import {
  get_user_followers_by_id,
  get_user_following_by_id,
  add_user_following,
  remove_user_following,
} from "../../controllers/user_following_followers_controller";

const router = Router();

router.get("/:userid/followers", get_user_followers_by_id);
router.get("/:userid/following", get_user_following_by_id);
router.post("/:userid/follow", add_user_following);
router.delete("/:userid/unfollow", remove_user_following);

export default router;