
import type { Response } from 'express'
import type { AuthRequest } from '../types/userTypes'

import {
    getFoodCustomizationGroups,
    linkCustomizationGroup,
    unlinkCustomizationGroup
} from '../service/foodCustomizationService'

// Get customization groups for a food item
export const getFoodGroups = async (req: AuthRequest, res: Response) => {
    try {
        const foodItemId = Number(req.params.foodItemId)

        if (!Number.isInteger(foodItemId) || foodItemId <= 0) {
            return res.status(400).json({ message: 'Invalid food item ID' })
        }

        const groups = await getFoodCustomizationGroups(foodItemId)

        res.status(200).json(groups)
    } catch (error) {
        res.status(500).json({ message: 'Failed to get food customization groups' })
    }
}

// Link a customization group to a food item
export const addFoodGroup = async (req: AuthRequest, res: Response) => {
    try {
        const { food_item_id, group_id, display_order } = req.body

        if (
            !Number.isInteger(food_item_id) ||
            food_item_id <= 0 ||
            !Number.isInteger(group_id) ||
            group_id <= 0 ||
            (display_order !== undefined &&
                (!Number.isInteger(display_order) || display_order < 0))
        ) {
            return res.status(400).json({ message: 'Invalid food item or group details' })
        }

        const result = await linkCustomizationGroup({
            food_item_id,
            group_id,
            display_order
        })

        res.status(201).json({
            message: 'Customization group linked to food item successfully',
            result
        })
    } catch (error) {
        res.status(500).json({ message: 'Failed to link customization group' })
    }
}

// Remove a customization group from a food item
export const removeFoodGroup = async (req: AuthRequest, res: Response) => {
    try {
        const foodItemId = Number(req.params.foodItemId)
        const groupId = Number(req.params.groupId)

        if (
            !Number.isInteger(foodItemId) || foodItemId <= 0 ||
            !Number.isInteger(groupId) || groupId <= 0
        ) {
            return res.status(400).json({ message: 'Invalid food item or group ID' })
        }

        const result = await unlinkCustomizationGroup(foodItemId, groupId)

        if (!result) {
            return res.status(404).json({ message: 'Customization group link not found' })
        }

        res.status(200).json({
            message: 'Customization group removed from food item successfully'
        })
    } catch (error) {
        res.status(500).json({ message: 'Failed to remove customization group' })
    }
}
