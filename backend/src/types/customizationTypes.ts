
export interface CustomizationGroup {
    id: number
    name: string
    description: string
    selection_type: 'single' | 'multiple'
    is_required: boolean
    min_selections: number
    max_selections: number
    created_at: Date
    updated_at: Date
}

export interface CreateCustomizationGroupInput {
    name: string
    description: string
    selection_type: 'single' | 'multiple'
    is_required: boolean
    min_selections: number
    max_selections: number
}

export interface CustomizationOption {
    id: number
    group_id: number
    name: string
    description: string
    additional_price: number
    is_available: boolean
    created_at: Date
    updated_at: Date
}

export interface CreateCustomizationOptionInput {
    group_id: number
    name: string
    description: string
    additional_price: number
    is_available?: boolean
}
