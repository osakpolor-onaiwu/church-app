import auth_route from './auth/index';
import { Router } from 'express';
const router = Router();


router.use('/auth', auth_route);

export default router;
