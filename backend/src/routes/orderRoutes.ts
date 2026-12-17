
import { Router } from 'express'
import {
    placeOrder,
    getMyOrders,
    getMyOrder,
    getOrdersForAdmin,
    editOrderStatus
} from '../controller/orderController'

import { protect } from '../middleware/authMiddleware'

const router = Router()

// All order routes require login
router.use(protect)

// Customer routes
router.post('/', placeOrder)
router.get('/my-orders', getMyOrders)
router.get('/my-orders/:id', getMyOrder)

// Admin routes
router.get('/admin/all', getOrdersForAdmin)
router.patch('/admin/:id/status', editOrderStatus)

export default router
