import { Router } from "express";
import userRoutes from "./user_routes";
import communityRoutes from "./community_routes";
import memberRoutes from "./communitymember_routes";

const router = Router();

router.use("/users", userRoutes);
router.use("/communities", communityRoutes);
router.use("/members", memberRoutes);

export default router;
