
import { pool } from '../config/database'

// Get ingredients for a food item
export const getIngredients = async (foodItemId: number) => {
    const result = await pool.query(
        'SELECT * FROM food_item_ingredients WHERE food_item_id = $1',
        [foodItemId]
    )

    return result.rows
}

// Add an ingredient to a food item
export const addIngredient = async (
    foodItemId: number,
    ingredientName: string
) => {
    const result = await pool.query(
        `INSERT INTO food_item_ingredients (food_item_id, ingredient_name)
         VALUES ($1, $2)
         RETURNING *`,
        [foodItemId, ingredientName]
    )

    return result.rows[0]
}

// Remove an ingredient from a food item
export const deleteIngredient = async (
    foodItemId: number,
    ingredientName: string
) => {
    const result = await pool.query(
        `DELETE FROM food_item_ingredients
         WHERE food_item_id = $1 AND ingredient_name = $2
         RETURNING *`,
        [foodItemId, ingredientName]
    )

    return result.rows[0]
}
