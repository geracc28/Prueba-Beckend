import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import {
  createTruck,
  listTrucks,
  getTruck,
  updateTruck,
  deleteTruck
} from '../controllers/trucks.controller';

const router = Router();

// Todas las rutas protegidas
router.use(requireAuth);

router.post('/', createTruck);
router.get('/', listTrucks);
router.get('/:id', getTruck);
router.put('/:id', updateTruck);
router.delete('/:id', deleteTruck);

export default router;
