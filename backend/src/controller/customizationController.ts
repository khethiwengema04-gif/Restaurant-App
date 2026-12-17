
import type { Response } from 'express'
import type { AuthRequest } from '../types/userTypes'

import {
    getAllCustomizationGroups,
    getCustomizationGroupById,
    createCustomizationGroup,
    updateCustomizationGroup,
    deleteCustomizationGroup,
    getOptionsByGroup,
    createCustomizationOption,
    updateCustomizationOption,
    deleteCustomizationOption
} from '../service/customizationService'

// Get all customization groups
export const getGroups = async (req: AuthRequest, res: Response) => {
    try {
        const groups = await getAllCustomizationGroups()
        res.status(200).json(groups)
    } catch (error) {
        res.status(500).json({ message: 'Failed to get customization groups' })
    }
}

// Get one customization group
export const getGroup = async (req: AuthRequest, res: Response) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid group ID' })
        }

        const group = await getCustomizationGroupById(id)

        if (!group) {
            return res.status(404).json({ message: 'Customization group not found' })
        }

        res.status(200).json(group)
    } catch (error) {
        res.status(500).json({ message: 'Failed to get customization group' })
    }
}

// Create a customization group
export const addGroup = async (req: AuthRequest, res: Response) => {
    try {
        const {
            name,
            description,
            selection_type,
            is_required,
            min_selections,
            max_selections
        } = req.body

        if (!name || !selection_type) {
            return res.status(400).json({ message: 'Name and selection type are required' })
        }

        if (!['single', 'multiple'].includes(selection_type)) {
            return res.status(400).json({ message: 'Invalid selection type' })
        }

        if (
            !Number.isInteger(min_selections) ||
            !Number.isInteger(max_selections) ||
            min_selections < 0 ||
            max_selections < 1 ||
            min_selections > max_selections ||
            (selection_type === 'single' && max_selections !== 1)
        ) {
            return res.status(400).json({ message: 'Invalid selection limits' })
        }

        const group = await createCustomizationGroup({
            name,
            description: description || '',
            selection_type,
            is_required: Boolean(is_required),
            min_selections,
            max_selections
        })

        res.status(201).json({
            message: 'Customization group created successfully',
            group
        })
    } catch (error) {
        res.status(500).json({ message: 'Failed to create customization group' })
    }
}

// Update a customization group
export const editGroup = async (req: AuthRequest, res: Response) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid group ID' })
        }

        const {
            name,
            description,
            selection_type,
            is_required,
            min_selections,
            max_selections
        } = req.body

        if (!name || !selection_type ||
            !['single', 'multiple'].includes(selection_type)) {
            return res.status(400).json({ message: 'Invalid group details' })
        }

        if (
            !Number.isInteger(min_selections) ||
            !Number.isInteger(max_selections) ||
            min_selections < 0 ||
            max_selections < 1 ||
            min_selections > max_selections ||
            (selection_type === 'single' && max_selections !== 1)
        ) {
            return res.status(400).json({ message: 'Invalid selection limits' })
        }

        const group = await updateCustomizationGroup(id, {
            name,
            description: description || '',
            selection_type,
            is_required: Boolean(is_required),
            min_selections,
            max_selections
        })

        if (!group) {
            return res.status(404).json({ message: 'Customization group not found' })
        }

        res.status(200).json({
            message: 'Customization group updated successfully',
            group
        })
    } catch (error) {
        res.status(500).json({ message: 'Failed to update customization group' })
    }
}

// Delete a customization group
export const removeGroup = async (req: AuthRequest, res: Response) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid group ID' })
        }

        const group = await deleteCustomizationGroup(id)

        if (!group) {
            return res.status(404).json({ message: 'Customization group not found' })
        }

        res.status(200).json({ message: 'Customization group deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete customization group' })
    }
}

// Get options for a group
export const getGroupOptions = async (req: AuthRequest, res: Response) => {
    try {
        const groupId = Number(req.params.groupId)

        if (!Number.isInteger(groupId) || groupId <= 0) {
            return res.status(400).json({ message: 'Invalid group ID' })
        }

        const options = await getOptionsByGroup(groupId)

        res.status(200).json(options)
    } catch (error) {
        res.status(500).json({ message: 'Failed to get customization options' })
    }
}

// Create a customization option
export const addOption = async (req: AuthRequest, res: Response) => {
    try {
        const { group_id, name, description, additional_price, is_available } = req.body

        if (
            !Number.isInteger(group_id) ||
            group_id <= 0 ||
            !name ||
            additional_price === undefined ||
            Number(additional_price) < 0 ||
            !Number.isFinite(Number(additional_price))
        ) {
            return res.status(400).json({ message: 'Invalid customization option details' })
        }

        const option = await createCustomizationOption({
            group_id,
            name,
            description: description || '',
            additional_price: Number(additional_price),
            is_available
        })

        res.status(201).json({
            message: 'Customization option created successfully',
            option
        })
    } catch (error) {
        res.status(500).json({ message: 'Failed to create customization option' })
    }
}

// Update a customization option
export const editOption = async (req: AuthRequest, res: Response) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid option ID' })
        }

        const { group_id, name, description, additional_price, is_available } = req.body

        if (
            !Number.isInteger(group_id) ||
            group_id <= 0 ||
            !name ||
            additional_price === undefined ||
            Number(additional_price) < 0 ||
            !Number.isFinite(Number(additional_price))
        ) {
            return res.status(400).json({ message: 'Invalid customization option details' })
        }

        const option = await updateCustomizationOption(id, {
            group_id,
            name,
            description: description || '',
            additional_price: Number(additional_price),
            is_available: is_available ?? true
        })

        if (!option) {
            return res.status(404).json({ message: 'Customization option not found' })
        }

        res.status(200).json({
            message: 'Customization option updated successfully',
            option
        })
    } catch (error) {
        res.status(500).json({ message: 'Failed to update customization option' })
    }
}

// Delete a customization option
export const removeOption = async (req: AuthRequest, res: Response) => {
    try {
        const id = Number(req.params.id)

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ message: 'Invalid option ID' })
        }

        const option = await deleteCustomizationOption(id)

        if (!option) {
            return res.status(404).json({ message: 'Customization option not found' })
        }

        res.status(200).json({ message: 'Customization option deleted successfully' })
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete customization option' })
    }
}
