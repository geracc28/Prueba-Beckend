import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import {
    createOrder,
    listOrders,
    getOrder,
    updateOrder,
    deleteOrder,
    changeStatus
} from '../controllers/orders.controller';

const router = Router();
router.use(requireAuth);

router.post('/', createOrder);
router.get('/', listOrders);
router.get('/:id', getOrder);
router.put('/:id', updateOrder);
router.delete('/:id', deleteOrder);

router.patch('/:id/status', changeStatus);

export default router;