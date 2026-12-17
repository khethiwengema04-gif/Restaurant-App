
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
                ci.customizations,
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

        let totalAmount = 0
        const orderItems = []

        for (const item of cartItems) {
            if (!item.is_available) {
                throw new Error(`${item.name} is currently unavailable`)
            }

            const customizations = item.customizations ?? {
                options: [],
                removed_ingredients: []
            }

            const optionIds: number[] = customizations.options ?? []
            const removedIngredients: string[] =
                customizations.removed_ingredients ?? []

            // Get selected options and their prices
            let extraPrice = 0

            if (optionIds.length > 0) {
                const optionsResult = await client.query(
                    `SELECT co.id, co.additional_price
                     FROM customization_options co
                     JOIN food_item_customization_groups fcg
                        ON co.group_id = fcg.group_id
                     WHERE fcg.food_item_id = $1
                     AND co.id = ANY($2::integer[])
                     AND co.is_available = TRUE`,
                    [item.food_item_id, optionIds]
                )

                if (optionsResult.rows.length !== optionIds.length) {
                    throw new Error('One or more selected options are invalid or unavailable')
                }

                extraPrice = optionsResult.rows.reduce(
                    (total: number, option: any) =>
                        total + Number(option.additional_price),
                    0
                )
            }

            // Check removed ingredients belong to this food item
            if (removedIngredients.length > 0) {
                const ingredientsResult = await client.query(
                    `SELECT ingredient_name
                     FROM food_item_ingredients
                     WHERE food_item_id = $1
                     AND ingredient_name = ANY($2::text[])`,
                    [item.food_item_id, removedIngredients]
                )

                if (ingredientsResult.rows.length !== removedIngredients.length) {
                    throw new Error('One or more removed ingredients are invalid')
                }
            }

            const unitPrice = Number(item.price) + extraPrice
            const subtotal = unitPrice * Number(item.quantity)

            totalAmount += subtotal

            orderItems.push({
                food_item_id: item.food_item_id,
                name: item.name,
                quantity: item.quantity,
                unitPrice,
                subtotal,
                customizations
            })
        }

        // Create the order
        const orderResult = await client.query(
            `INSERT INTO orders (user_id, total_amount, delivery_address)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [userId, totalAmount, deliveryAddress]
        )

        const order = orderResult.rows[0]

        // Save food items and their customizations
        for (const item of orderItems) {
            await client.query(
                `INSERT INTO order_items
                (order_id, food_item_id, food_name, quantity,
                 unit_price, subtotal, customizations)
                VALUES ($1, $2, $3, $4, $5, $6, $7)`,
                [
                    order.id,
                    item.food_item_id,
                    item.name,
                    item.quantity,
                    item.unitPrice,
                    item.subtotal,
                    JSON.stringify(item.customizations)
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
