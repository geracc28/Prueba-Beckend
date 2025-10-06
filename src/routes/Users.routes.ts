import { Router } from 'express';
import { register, login } from '../controllers/users.controller';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
//Prueba de ruta protegida
router.get('/profile', requireAuth, (req, res) => {
  res.json({ message: 'Ruta protegida accedida' });
});

export default router;
