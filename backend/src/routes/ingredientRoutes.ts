
import { Router } from 'express'
import {
    getFoodIngredients,
    createIngredient,
    removeIngredient
} from '../controller/ingredientController'

import { protect } from '../middleware/authMiddleware'
import { adminOnly } from '../middleware/adminMiddleware'

const router = Router()

// Public route
router.get('/:foodItemId', getFoodIngredients)

// Admin routes
router.post('/:foodItemId', protect, adminOnly, createIngredient)
router.delete('/:foodItemId', protect, adminOnly, removeIngredient)

export default router
