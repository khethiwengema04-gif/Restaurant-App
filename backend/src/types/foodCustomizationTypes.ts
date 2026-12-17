
export interface FoodItemCustomizationGroup {
    id: number
    food_item_id: number
    group_id: number
    display_order: number
    created_at: Date
}

export interface LinkCustomizationGroupInput {
    food_item_id: number
    group_id: number
    display_order?: number
}
