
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

const router = Router()

// View food items (public)
router.get('/', getFoodItems)
router.get('/:id', getFoodItem)
router.get('/category/:categoryId', getFoodByCategory)

// Manage food items (protected)
router.post('/', protect, addFoodItem)
router.put('/:id', protect, editFoodItem)
router.delete('/:id', protect, removeFoodItem)

export default router
