import { Router } from "express";
import authRoutes from "./auth_routes";
import userRoutes from "./user_routes";
import communityRoutes from "./community_routes";
import memberRoutes from "./communitymember_routes";
import userFollowersRoutes from './user_following_followers'
import userBlocksRoutes from "./user_blocks_route"
const v1Router = Router();

v1Router.use("/auth", authRoutes);
v1Router.use("/users", userRoutes);
v1Router.use("/communities", communityRoutes);
v1Router.use("/members", memberRoutes);
v1Router.use("/", userFollowersRoutes);
v1Router.use("/",userBlocksRoutes);

export default v1Router;
