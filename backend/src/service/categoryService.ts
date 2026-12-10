
import { pool } from '../config/database'
import type {
    Category,
    CreateCategoryInput,
    UpdateCategoryInput
} from '../types/categoryTypes'

// Get all categories
export const getAllCategories = async (): Promise<Category[]> => {
    const result = await pool.query(
        'SELECT * FROM categories ORDER BY id ASC'
    )

    return result.rows
}

// Get category by ID
export const getCategoryById = async (
    id: number
): Promise<Category | null> => {
    const result = await pool.query(
        'SELECT * FROM categories WHERE id = $1',
        [id]
    )

    return result.rows[0] || null
}

// Create a category
export const createCategory = async (
    data: CreateCategoryInput
): Promise<Category> => {
    const result = await pool.query(
        `INSERT INTO categories (name, description, image_url)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [data.name, data.description, data.image_url]
    )

    return result.rows[0]
}

