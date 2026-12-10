
import { pool } from '../config/database'
import type {
    FoodItem,
    CreateFoodInput,
    UpdateFoodInput
} from '../types/foodTypes'

// Get all food items
export const getAllFoodItems = async (): Promise<FoodItem[]> => {
    const result = await pool.query(
        'SELECT * FROM food_items ORDER BY id ASC'
    )

    return result.rows
}

// Get food item by ID
export const getFoodItemById = async (
    id: number
): Promise<FoodItem | null> => {
    const result = await pool.query(
        'SELECT * FROM food_items WHERE id = $1',
        [id]
    )

    return result.rows[0] || null
}

// Get food items by category
export const getFoodItemsByCategory = async (
    categoryId: number
): Promise<FoodItem[]> => {
    const result = await pool.query(
        'SELECT * FROM food_items WHERE category_id = $1 ORDER BY id ASC',
        [categoryId]
    )

    return result.rows
}

// Create a food item
export const createFoodItem = async (
    data: CreateFoodInput
): Promise<FoodItem> => {
    const result = await pool.query(
        `INSERT INTO food_items
        (category_id, name, description, price, image_url, is_available)
        VALUES ($1, $2, $3, $4, $5, COALESCE($6, TRUE))
        RETURNING *`,
        [
            data.category_id,
            data.name,
            data.description,
            data.price,
            data.image_url,
            data.is_available
        ]
    )

    return result.rows[0]
}

// Update a food item
export const updateFoodItem = async (
    id: number,
    data: UpdateFoodInput
): Promise<FoodItem | null> => {
    const result = await pool.query(
        `UPDATE food_items
         SET category_id = $1,
             name = $2,
             description = $3,
             price = $4,
             image_url = $5,
             is_available = $6,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $7
         RETURNING *`,
        [
            data.category_id,
            data.name,
            data.description,
            data.price,
            data.image_url,
            data.is_available,
            id
        ]
    )

    return result.rows[0] || null
}

// Delete a food item
export const deleteFoodItem = async (
    id: number
): Promise<FoodItem | null> => {
    const result = await pool.query(
        'DELETE FROM food_items WHERE id = $1 RETURNING *',
        [id]
    )

    return result.rows[0] || null
}
