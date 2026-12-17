
import { pool } from '../config/database'
import type {
    Cart,
    CartItem,
    AddToCartInput,
    UpdateCartItemInput
} from '../types/cartTypes'

// Get or create a customer's cart
export const getOrCreateCart = async (
    userId: number
): Promise<Cart> => {
    const result = await pool.query(
        `INSERT INTO carts (user_id)
         VALUES ($1)
         ON CONFLICT (user_id)
         DO UPDATE SET updated_at = CURRENT_TIMESTAMP
         RETURNING *`,
        [userId]
    )

    return result.rows[0]
}

// Get cart items
export const getCartItems = async (userId: number) => {
    const result = await pool.query(
        `SELECT
            cart_items.id,
            cart_items.cart_id,
            cart_items.food_item_id,
            cart_items.quantity,
            cart_items.customizations,
            cart_items.created_at,
            cart_items.updated_at,
            food_items.name,
            food_items.description,
            food_items.price,
            food_items.image_url
         FROM cart_items
         JOIN carts ON cart_items.cart_id = carts.id
         JOIN food_items ON cart_items.food_item_id = food_items.id
         WHERE carts.user_id = $1
         ORDER BY cart_items.id ASC`,
        [userId]
    )

    return result.rows
}

// Add food item to cart
export const addToCart = async (
    userId: number,
    data: AddToCartInput
): Promise<CartItem> => {
    const cart = await getOrCreateCart(userId)

    const customizations = data.customizations ?? {
        options: [],
        removed_ingredients: []
    }

    const result = await pool.query(
        `INSERT INTO cart_items
         (cart_id, food_item_id, quantity, customizations)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (cart_id, food_item_id, customizations)
         DO UPDATE SET
            quantity = cart_items.quantity + EXCLUDED.quantity,
            updated_at = CURRENT_TIMESTAMP
         RETURNING *`,
        [
            cart.id,
            data.food_item_id,
            data.quantity,
            JSON.stringify(customizations)
        ]
    )

    return result.rows[0]
}

// Update cart item quantity and customizations
export const updateCartItem = async (
    userId: number,
    itemId: number,
    data: UpdateCartItemInput
): Promise<CartItem | null> => {
    const result = await pool.query(
        `UPDATE cart_items
         SET quantity = $1,
             customizations = COALESCE($2::jsonb, customizations),
             updated_at = CURRENT_TIMESTAMP
         FROM carts
         WHERE cart_items.cart_id = carts.id
         AND carts.user_id = $3
         AND cart_items.id = $4
         RETURNING cart_items.*`,
        [
            data.quantity,
            data.customizations ? JSON.stringify(data.customizations) : null,
            userId,
            itemId
        ]
    )

    return result.rows[0] || null
}

// Remove item from cart
export const removeCartItem = async (
    userId: number,
    itemId: number
): Promise<CartItem | null> => {
    const result = await pool.query(
        `DELETE FROM cart_items
         USING carts
         WHERE cart_items.cart_id = carts.id
         AND carts.user_id = $1
         AND cart_items.id = $2
         RETURNING cart_items.*`,
        [userId, itemId]
    )

    return result.rows[0] || null
}

// Clear customer's cart
export const clearCart = async (
    userId: number
): Promise<void> => {
    await pool.query(
        `DELETE FROM cart_items
         USING carts
         WHERE cart_items.cart_id = carts.id
         AND carts.user_id = $1`,
        [userId]
    )
}
