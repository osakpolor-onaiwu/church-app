import auth_route from './auth';
import { Router } from 'express';
import department_route from './department';
const router = Router();


router.use('/auth', auth_route);
router.use('/department', department_route);

export default router;
