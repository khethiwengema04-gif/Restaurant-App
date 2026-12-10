
import { Request, Response } from 'express'
import {
    getAllFoodItems,
    getFoodItemById,
    getFoodItemsByCategory,
    createFoodItem,
    updateFoodItem,
    deleteFoodItem
} from '../service/foodService'

// Get all food items
export const getFoodItems = async (req: Request, res: Response) => {
    try {
        const foodItems = await getAllFoodItems()

        return res.status(200).json({ foodItems })
    } catch (error) {
        console.error('Get food items error:', error)
        return res.status(500).json({ message: 'Unable to fetch food items' })
    }
}

// Get food item by ID
export const getFoodItem = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid food item ID' })
        }

        const foodItem = await getFoodItemById(id)

        if (!foodItem) {
            return res.status(404).json({ message: 'Food item not found' })
        }

        return res.status(200).json({ foodItem })
    } catch (error) {
        console.error('Get food item error:', error)
        return res.status(500).json({ message: 'Unable to fetch food item' })
    }
}

// Get food items by category
export const getFoodByCategory = async (req: Request, res: Response) => {
    try {
        const categoryId = Number(req.params.categoryId)

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({ message: 'Invalid category ID' })
        }

        const foodItems = await getFoodItemsByCategory(categoryId)

        return res.status(200).json({ foodItems })
    } catch (error) {
        console.error('Get food by category error:', error)
        return res.status(500).json({ message: 'Unable to fetch food items' })
    }
}

// Create a food item
export const addFoodItem = async (req: Request, res: Response) => {
    try {
        const {
            category_id,
            name,
            description,
            price,
            image_url,
            is_available
        } = req.body

        if (
            !category_id ||
            !name ||
            !description ||
            price === undefined ||
            !image_url
        ) {
            return res.status(400).json({ message: 'All required fields must be provided' })
        }

        if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
            return res.status(400).json({ message: 'Price must be greater than zero' })
        }

        const foodItem = await createFoodItem({
            category_id: Number(category_id),
            name,
            description,
            price: Number(price),
            image_url,
            is_available
        })

        return res.status(201).json({
            message: 'Food item created successfully',
            foodItem
        })
    } catch (error) {
        console.error('Create food item error:', error)
        return res.status(500).json({ message: 'Unable to create food item' })
    }
}

// Update a food item
export const editFoodItem = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)

        const {
            category_id,
            name,
            description,
            price,
            image_url,
            is_available
        } = req.body

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid food item ID' })
        }

        if (
            !category_id ||
            !name ||
            !description ||
            price === undefined ||
            !image_url ||
            typeof is_available !== 'boolean'
        ) {
            return res.status(400).json({ message: 'All fields are required' })
        }

        if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
            return res.status(400).json({ message: 'Price must be greater than zero' })
        }

        const foodItem = await updateFoodItem(id, {
            category_id: Number(category_id),
            name,
            description,
            price: Number(price),
            image_url,
            is_available
        })

        if (!foodItem) {
            return res.status(404).json({ message: 'Food item not found' })
        }

        return res.status(200).json({
            message: 'Food item updated successfully',
            foodItem
        })
    } catch (error) {
        console.error('Update food item error:', error)
        return res.status(500).json({ message: 'Unable to update food item' })
    }
}

// Delete a food item
export const removeFoodItem = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid food item ID' })
        }

        const foodItem = await deleteFoodItem(id)

        if (!foodItem) {
            return res.status(404).json({ message: 'Food item not found' })
        }

        return res.status(200).json({
            message: 'Food item deleted successfully',
            foodItem
        })
    } catch (error) {
        console.error('Delete food item error:', error)
        return res.status(500).json({ message: 'Unable to delete food item' })
    }
}
