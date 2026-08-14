import {Router} from 'express'
import { get_user_blocks, create_user_blocks, remove_user_blocks } from '../../controllers'
const router=Router();
router.get("/get-user-blocks/:userid",get_user_blocks);
router.post("/create-user-blocks",create_user_blocks);
router.delete("/remove-user-blocks/:id",remove_user_blocks);
export default router;