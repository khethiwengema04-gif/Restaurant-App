
import { Response } from 'express'
import type { AuthRequest } from '../types/userTypes'
import {
    getCartItems,
    addToCart,
    updateCartItem,
    removeCartItem,
    clearCart
} from '../service/cartService'

// Get customer's cart
export const getCart = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id

        const cartItems = await getCartItems(userId)

        return res.status(200).json({ cartItems })
    } catch (error) {
        console.error('Get cart error:', error)
        return res.status(500).json({ message: 'Unable to fetch cart' })
    }
}

// Add food item to cart
export const addItemToCart = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id
        const { food_item_id, quantity } = req.body

        if (!food_item_id || !Number.isInteger(Number(food_item_id))) {
            return res.status(400).json({ message: 'Valid food item ID is required' })
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
            return res.status(400).json({ message: 'Quantity must be greater than zero' })
        }

        const cartItem = await addToCart(userId, {
            food_item_id: Number(food_item_id),
            quantity: Number(quantity)
        })

        return res.status(201).json({
            message: 'Food item added to cart successfully',
            cartItem
        })
    } catch (error) {
        console.error('Add to cart error:', error)
        return res.status(500).json({ message: 'Unable to add item to cart' })
    }
}

// Update cart item quantity
export const editCartItem = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id
        const itemId = Number(req.params.id)
        const { quantity } = req.body

        if (!Number.isInteger(itemId) || itemId <= 0) {
            return res.status(400).json({ message: 'Invalid cart item ID' })
        }

        if (!Number.isInteger(Number(quantity)) || Number(quantity) <= 0) {
            return res.status(400).json({ message: 'Quantity must be greater than zero' })
        }

        const cartItem = await updateCartItem(userId, itemId, {
            quantity: Number(quantity)
        })

        if (!cartItem) {
            return res.status(404).json({ message: 'Cart item not found' })
        }

        return res.status(200).json({
            message: 'Cart item updated successfully',
            cartItem
        })
    } catch (error) {
        console.error('Update cart item error:', error)
        return res.status(500).json({ message: 'Unable to update cart item' })
    }
}

// Remove cart item
export const deleteCartItem = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id
        const itemId = Number(req.params.id)

        if (!Number.isInteger(itemId) || itemId <= 0) {
            return res.status(400).json({ message: 'Invalid cart item ID' })
        }

        const cartItem = await removeCartItem(userId, itemId)

        if (!cartItem) {
            return res.status(404).json({ message: 'Cart item not found' })
        }

        return res.status(200).json({
            message: 'Cart item removed successfully',
            cartItem
        })
    } catch (error) {
        console.error('Remove cart item error:', error)
        return res.status(500).json({ message: 'Unable to remove cart item' })
    }
}

// Clear customer's cart
export const emptyCart = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id

        await clearCart(userId)

        return res.status(200).json({
            message: 'Cart cleared successfully'
        })
    } catch (error) {
        console.error('Clear cart error:', error)
        return res.status(500).json({ message: 'Unable to clear cart' })
    }
}
