
import type { Request, Response } from 'express'
import {
    getIngredients,
    addIngredient,
    deleteIngredient
} from '../service/ingredientService'

// Get ingredients
export const getFoodIngredients = async (req: Request, res: Response) => {
    try {
        const foodItemId = Number(req.params.foodItemId)

        if (!Number.isInteger(foodItemId) || foodItemId <= 0) {
            return res.status(400).json({ message: 'Invalid food item ID' })
        }

        const ingredients = await getIngredients(foodItemId)

        res.status(200).json(ingredients)
    } catch (error) {
        res.status(500).json({ message: 'Failed to get ingredients' })
    }
}

// Add ingredient
export const createIngredient = async (req: Request, res: Response) => {
    try {
        const foodItemId = Number(req.params.foodItemId)
        const { ingredient_name } = req.body

        if (!Number.isInteger(foodItemId) || foodItemId <= 0 || !ingredient_name?.trim()) {
            return res.status(400).json({ message: 'Food item ID and ingredient name are required' })
        }

        const ingredient = await addIngredient(foodItemId, ingredient_name.trim())

        res.status(201).json({
            message: 'Ingredient added successfully',
            ingredient
        })
    } catch (error) {
        res.status(500).json({ message: 'Failed to add ingredient. It may already exist.' })
    }
}

// Delete ingredient
export const removeIngredient = async (req: Request, res: Response) => {
    try {
        const foodItemId = Number(req.params.foodItemId)
        const { ingredient_name } = req.body

        if (!Number.isInteger(foodItemId) || foodItemId <= 0 || !ingredient_name?.trim()) {
            return res.status(400).json({ message: 'Food item ID and ingredient name are required' })
        }

        const ingredient = await deleteIngredient(foodItemId, ingredient_name.trim())

        if (!ingredient) {
            return res.status(404).json({ message: 'Ingredient not found' })
        }

        res.status(200).json({ message: 'Ingredient removed successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Failed to remove ingredient' })
    }
}
