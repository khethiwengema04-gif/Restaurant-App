
import { pool } from '../config/database'
import type { Order, OrderItem } from '../types/orderTypes'

// Place a new order using the customer's cart
export const createOrder = async (
    userId: number,
    deliveryAddress: string
): Promise<Order> => {
    const client = await pool.connect()

    try {
        await client.query('BEGIN')

        // Get the customer's cart items
        const cartResult = await client.query(
            `SELECT
                ci.food_item_id,
                ci.quantity,
                fi.name,
                fi.price,
                fi.is_available
             FROM carts c
             JOIN cart_items ci ON c.id = ci.cart_id
             JOIN food_items fi ON ci.food_item_id = fi.id
             WHERE c.user_id = $1
             FOR UPDATE OF ci`,
            [userId]
        )

        const cartItems = cartResult.rows

        if (cartItems.length === 0) {
            throw new Error('Your shopping cart is empty')
        }

        // Check food availability
        for (const item of cartItems) {
            if (!item.is_available) {
                throw new Error(`${item.name} is currently unavailable`)
            }
        }

        // Calculate the order total
        const totalAmount = cartItems.reduce(
            (total, item) =>
                total + Number(item.price) * Number(item.quantity),
            0
        )

        // Create the order
        const orderResult = await client.query(
            `INSERT INTO orders (user_id, total_amount, delivery_address)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [userId, totalAmount, deliveryAddress]
        )

        const order = orderResult.rows[0]

        // Save each food item in the order
        for (const item of cartItems) {
            const subtotal = Number(item.price) * Number(item.quantity)

            await client.query(
                `INSERT INTO order_items
                (order_id, food_item_id, food_name, quantity, unit_price, subtotal)
                VALUES ($1, $2, $3, $4, $5, $6)`,
                [
                    order.id,
                    item.food_item_id,
                    item.name,
                    item.quantity,
                    item.price,
                    subtotal
                ]
            )
        }

        // Clear the customer's cart
        await client.query(
            `DELETE FROM cart_items
             WHERE cart_id = (
                SELECT id FROM carts WHERE user_id = $1
             )`,
            [userId]
        )

        await client.query('COMMIT')

        return order
    } catch (error) {
        await client.query('ROLLBACK')
        throw error
    } finally {
        client.release()
    }
}

// Get all orders belonging to a customer
export const getCustomerOrders = async (
    userId: number
): Promise<Order[]> => {
    const result = await pool.query(
        `SELECT * FROM orders
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [userId]
    )

    return result.rows
}

// Get one order belonging to a customer
export const getOrderById = async (
    orderId: number,
    userId: number
): Promise<Order | null> => {
    const result = await pool.query(
        `SELECT * FROM orders
         WHERE id = $1 AND user_id = $2`,
        [orderId, userId]
    )

    return result.rows[0] || null
}

// Get items belonging to an order
export const getOrderItems = async (
    orderId: number
): Promise<OrderItem[]> => {
    const result = await pool.query(
        `SELECT * FROM order_items
         WHERE order_id = $1
         ORDER BY id ASC`,
        [orderId]
    )

    return result.rows
}

// Admin: Get all orders
export const getAllOrders = async (): Promise<Order[]> => {
    const result = await pool.query(
        `SELECT orders.*, users.name, users.surname, users.email
         FROM orders
         JOIN users ON orders.user_id = users.id
         ORDER BY orders.created_at DESC`
    )

    return result.rows
}

// Admin: Update order status
export const updateOrderStatus = async (
    orderId: number,
    status: Order['order_status']
): Promise<Order | null> => {
    const result = await pool.query(
        `UPDATE orders
         SET order_status = $1,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2
         RETURNING *`,
        [status, orderId]
    )

    return result.rows[0] || null
}
