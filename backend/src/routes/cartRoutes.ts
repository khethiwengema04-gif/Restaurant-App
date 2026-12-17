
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

// View customer's cart
router.get('/', getCart)

// Add food item to cart
router.post('/add', addItemToCart)

// Update cart item quantity
router.put('/:id', editCartItem)

// Remove a cart item
router.delete('/:id', deleteCartItem)

// Clear entire cart
router.delete('/clear', emptyCart)

export default router
