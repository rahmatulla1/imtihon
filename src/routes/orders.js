import { Router } from 'express'
import ordersController from '../controllers/orders.controllers.js'
const router = Router()

router.get('/orders', ordersController.GET)
router.post('/orders', ordersController.POST)
router.delete('/orders/:id', ordersController.DELETE)

export default router;