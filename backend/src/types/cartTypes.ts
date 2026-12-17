
export interface Cart {
    id: number
    user_id: number
    created_at: Date
    updated_at: Date
}

export interface CartItem {
    id: number
    cart_id: number
    food_item_id: number
    quantity: number
    customizations: {
        options: number[]
        removed_ingredients: string[]
    }
    created_at: Date
    updated_at: Date
}

export interface AddToCartInput {
    food_item_id: number
    quantity: number
    customizations?: {
        options: number[]
        removed_ingredients: string[]
    }
}

export interface UpdateCartItemInput {
    quantity: number
    customizations?: {
        options: number[]
        removed_ingredients: string[]
    }
}
