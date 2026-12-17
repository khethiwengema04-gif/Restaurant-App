
export interface FoodItemIngredient {
    id: number
    food_item_id: number
    ingredient_name: string
    created_at: Date
}

export interface CreateIngredientInput {
    food_item_id: number
    ingredient_name: string
}

export interface RemoveIngredientInput {
    ingredient_name: string
}
