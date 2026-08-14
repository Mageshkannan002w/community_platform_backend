import { Router } from "express";
import {
  handle_register,
  handle_login,
  handle_generate_refresh_token,
  handle_reset_password,
} from "../../controllers/auth_controller";

const router = Router();

router.post("/register", handle_register);
router.post("/login", handle_login);
router.post("/refresh-token", handle_generate_refresh_token);
router.post("/reset-password", handle_reset_password);

export default router;
