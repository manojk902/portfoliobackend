import Router from 'express'
import { searchUsersController } from '../controller/searchUser.controller'

const router = Router();

// search user by name or email
router.get("/search-user", searchUsersController)

export default router;