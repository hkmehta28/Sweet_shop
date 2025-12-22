import { Router } from 'express';
import { register, login, setupAdmin } from '../controllers/auth.controller';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/setup-admin', setupAdmin);

export default router;
