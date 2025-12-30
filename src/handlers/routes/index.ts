import auth_route from './auth';
import { Router } from 'express';
import department_route from './department';
import members_routes from './members';
const router = Router();

router.use('/auth', auth_route);
router.use('/department', department_route);
router.use('/members', members_routes)

export default router;
