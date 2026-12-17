
import { pool } from '../config/database'
import type {
    CreateCustomizationGroupInput,
    CreateCustomizationOptionInput
} from '../types/customizationTypes'

// Get all customization groups
export const getAllCustomizationGroups = async () => {
    const result = await pool.query(
        'SELECT * FROM customization_groups ORDER BY id ASC'
    )
    return result.rows
}

// Get one customization group
export const getCustomizationGroupById = async (id: number) => {
    const result = await pool.query(
        'SELECT * FROM customization_groups WHERE id = $1',
        [id]
    )
    return result.rows[0]
}

// Create a customization group
export const createCustomizationGroup = async (
    data: CreateCustomizationGroupInput
) => {
    const result = await pool.query(
        `INSERT INTO customization_groups
        (name, description, selection_type, is_required, min_selections, max_selections)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [
            data.name,
            data.description,
            data.selection_type,
            data.is_required,
            data.min_selections,
            data.max_selections
        ]
    )
    return result.rows[0]
}

// Update a customization group
export const updateCustomizationGroup = async (
    id: number,
    data: CreateCustomizationGroupInput
) => {
    const result = await pool.query(
        `UPDATE customization_groups
        SET name = $1, description = $2, selection_type = $3,
            is_required = $4, min_selections = $5, max_selections = $6,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $7
        RETURNING *`,
        [
            data.name,
            data.description,
            data.selection_type,
            data.is_required,
            data.min_selections,
            data.max_selections,
            id
        ]
    )
    return result.rows[0]
}

// Delete a customization group
export const deleteCustomizationGroup = async (id: number) => {
    const result = await pool.query(
        'DELETE FROM customization_groups WHERE id = $1 RETURNING *',
        [id]
    )
    return result.rows[0]
}

// Get options belonging to a group
export const getOptionsByGroup = async (groupId: number) => {
    const result = await pool.query(
        'SELECT * FROM customization_options WHERE group_id = $1 ORDER BY id ASC',
        [groupId]
    )
    return result.rows
}

// Create a customization option
export const createCustomizationOption = async (
    data: CreateCustomizationOptionInput
) => {
    const result = await pool.query(
        `INSERT INTO customization_options
        (group_id, name, description, additional_price, is_available)
        VALUES ($1, $2, $3, $4, COALESCE($5, TRUE))
        RETURNING *`,
        [
            data.group_id,
            data.name,
            data.description,
            data.additional_price,
            data.is_available
        ]
    )
    return result.rows[0]
}

// Update a customization option
export const updateCustomizationOption = async (
    id: number,
    data: CreateCustomizationOptionInput
) => {
    const result = await pool.query(
        `UPDATE customization_options
        SET group_id = $1, name = $2, description = $3,
            additional_price = $4, is_available = $5,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $6
        RETURNING *`,
        [
            data.group_id,
            data.name,
            data.description,
            data.additional_price,
            data.is_available ?? true,
            id
        ]
    )
    return result.rows[0]
}

// Delete a customization option
export const deleteCustomizationOption = async (id: number) => {
    const result = await pool.query(
        'DELETE FROM customization_options WHERE id = $1 RETURNING *',
        [id]
    )
    return result.rows[0]
}

