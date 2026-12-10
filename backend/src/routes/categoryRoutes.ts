
import { Router } from 'express'

import {
    getCategories,
    getCategory,
    addCategory,
    editCategory,
    removeCategory
} from '../controller/categoryController'

import { protect } from '../middleware/authMiddleware'

const router = Router()

// View categories (public)
router.get('/', getCategories)
router.get('/:id', getCategory)

// Manage categories (protected)
router.post('/', protect, addCategory)
router.put('/:id', protect, editCategory)
router.delete('/:id', protect, removeCategory)

export default router
