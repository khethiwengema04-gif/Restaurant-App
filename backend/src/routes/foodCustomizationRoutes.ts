
import { Router } from 'express'

import {
    getFoodGroups,
    addFoodGroup,
    removeFoodGroup
} from '../controller/foodCustomizationController'

import { protect } from '../middleware/authMiddleware'
import { adminOnly } from '../middleware/adminMiddleware'

const router = Router()

// Public route
router.get('/:foodItemId/groups', getFoodGroups)

// Admin routes
router.post('/groups', protect, adminOnly, addFoodGroup)
router.delete('/:foodItemId/groups/:groupId', protect, adminOnly, removeFoodGroup)

export default router
