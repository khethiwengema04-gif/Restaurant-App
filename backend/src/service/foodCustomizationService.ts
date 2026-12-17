
import { pool } from '../config/database'
import type { LinkCustomizationGroupInput } from '../types/foodCustomizationTypes'

// Get customization groups linked to a food item
export const getFoodCustomizationGroups = async (foodItemId: number) => {
    const result = await pool.query(
        `SELECT 
            fcg.id,
            fcg.food_item_id,
            fcg.group_id,
            fcg.display_order,
            cg.name,
            cg.description,
            cg.selection_type,
            cg.is_required,
            cg.min_selections,
            cg.max_selections
        FROM food_item_customization_groups fcg
        JOIN customization_groups cg ON fcg.group_id = cg.id
        WHERE fcg.food_item_id = $1
        ORDER BY fcg.display_order ASC`,
        [foodItemId]
    )

    return result.rows
}

// Link a customization group to a food item
export const linkCustomizationGroup = async (
    data: LinkCustomizationGroupInput
) => {
    const result = await pool.query(
        `INSERT INTO food_item_customization_groups
        (food_item_id, group_id, display_order)
        VALUES ($1, $2, $3)
        ON CONFLICT (food_item_id, group_id) DO UPDATE
        SET display_order = EXCLUDED.display_order
        RETURNING *`,
        [
            data.food_item_id,
            data.group_id,
            data.display_order ?? 0
        ]
    )

    return result.rows[0]
}

// Remove a customization group from a food item
export const unlinkCustomizationGroup = async (
    foodItemId: number,
    groupId: number
) => {
    const result = await pool.query(
        `DELETE FROM food_item_customization_groups
        WHERE food_item_id = $1 AND group_id = $2
        RETURNING *`,
        [foodItemId, groupId]
    )

    return result.rows[0]
}
