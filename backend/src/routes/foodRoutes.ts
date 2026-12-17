
import { Router } from 'express'

import {
    getFoodItems,
    getFoodItem,
    getFoodByCategory,
    addFoodItem,
    editFoodItem,
    removeFoodItem
} from '../controller/foodController'

import { protect } from '../middleware/authMiddleware'
import { adminOnly } from '../middleware/adminMiddleware'

const router = Router()

// Public routes
router.get('/', getFoodItems)
router.get('/category/:categoryId', getFoodByCategory)
router.get('/:id', getFoodItem)

// Admin routes
router.post('/', protect, adminOnly, addFoodItem)
router.put('/:id', protect, adminOnly, editFoodItem)
router.delete('/:id', protect, adminOnly, removeFoodItem)

export default router
