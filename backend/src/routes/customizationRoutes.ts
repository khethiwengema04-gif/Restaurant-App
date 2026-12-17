
import { Router } from 'express'

import {
    getGroups,
    getGroup,
    addGroup,
    editGroup,
    removeGroup,
    getGroupOptions,
    addOption,
    editOption,
    removeOption
} from '../controller/customizationController'

import { protect } from '../middleware/authMiddleware'
import { adminOnly } from '../middleware/adminMiddleware'

const router = Router()

// Public routes
router.get('/groups', getGroups)
router.get('/groups/:id', getGroup)
router.get('/groups/:groupId/options', getGroupOptions)

// Admin routes - customization groups
router.post('/groups', protect, adminOnly, addGroup)
router.put('/groups/:id', protect, adminOnly, editGroup)
router.delete('/groups/:id', protect, adminOnly, removeGroup)

// Admin routes - customization options
router.post('/options', protect, adminOnly, addOption)
router.put('/options/:id', protect, adminOnly, editOption)
router.delete('/options/:id', protect, adminOnly, removeOption)

export default router
