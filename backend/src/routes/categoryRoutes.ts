
import { Router } from 'express'

import {
    getCategories,
    getCategory,
    addCategory,
    editCategory,
    removeCategory
} from '../controller/categoryController'

import { protect } from '../middleware/authMiddleware'
import { adminOnly } from '../middleware/adminMiddleware'

const router = Router()

// Public routes
router.get('/', getCategories)
router.get('/:id', getCategory)

// Admin routes
router.post('/', protect, adminOnly, addCategory)
router.put('/:id', protect, adminOnly, editCategory)
router.delete('/:id', protect, adminOnly, removeCategory)

export default router
