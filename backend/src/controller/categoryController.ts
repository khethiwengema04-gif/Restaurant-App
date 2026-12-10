
import { Request, Response } from 'express'

import {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory
} from '../service/categoryService'

// Get all categories
export const getCategories = async (
    req: Request,
    res: Response
) => {
    try {
        const categories = await getAllCategories()

        return res.status(200).json({ categories })

    } catch (error) {
        console.error('Get categories error:', error)

        return res.status(500).json({
            message: 'Unable to fetch categories'
        })
    }
}

// Get category by ID
export const getCategory = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid category ID'
            })
        }

        const category = await getCategoryById(id)

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            })
        }

        return res.status(200).json({ category })

    } catch (error) {
        console.error('Get category error:', error)

        return res.status(500).json({
            message: 'Unable to fetch category'
        })
    }
}

// Create category
export const addCategory = async (
    req: Request,
    res: Response
) => {
    try {
        const { name, description, image_url } = req.body

        if (!name || !description || !image_url) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }

        const category = await createCategory({
            name,
            description,
            image_url
        })

        return res.status(201).json({
            message: 'Category created successfully',
            category
        })

    } catch (error) {
        console.error('Create category error:', error)

        return res.status(500).json({
            message: 'Unable to create category'
        })
    }
}

// Update category
export const editCategory = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id)
        const { name, description, image_url } = req.body

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid category ID'
            })
        }

        if (!name || !description || !image_url) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }

        const category = await updateCategory(id, {
            name,
            description,
            image_url
        })

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            })
        }

        return res.status(200).json({
            message: 'Category updated successfully',
            category
        })

    } catch (error) {
        console.error('Update category error:', error)

        return res.status(500).json({
            message: 'Unable to update category'
        })
    }
}

// Delete category
export const removeCategory = async (
    req: Request,
    res: Response
) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: 'Invalid category ID'
            })
        }

        const category = await deleteCategory(id)

        if (!category) {
            return res.status(404).json({
                message: 'Category not found'
            })
        }

        return res.status(200).json({
            message: 'Category deleted successfully',
            category
        })

    } catch (error) {
        console.error('Delete category error:', error)

        return res.status(500).json({
            message: 'Unable to delete category'
        })
    }
}
