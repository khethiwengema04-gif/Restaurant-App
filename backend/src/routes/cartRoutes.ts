
import { Router } from 'express'
import {
    getCart,
    addItemToCart,
    editCartItem,
    deleteCartItem,
    emptyCart
} from '../controller/cartController'

import { protect } from '../middleware/authMiddleware'

const router = Router()

// All cart routes require authentication
router.use(protect)
router.get('/', getCart)
router.post('/add', addItemToCart)
router.delete('/clear', emptyCart)
router.put('/:id', editCartItem)
router.delete('/:id', deleteCartItem)
export default router
