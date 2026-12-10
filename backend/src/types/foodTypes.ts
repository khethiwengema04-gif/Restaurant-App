export interface FoodItem {
    id: number
    category_id: number
    name: string
    description: string
    price: number
    image_url: string
    is_available: boolean
    created_at: Date
    updated_at: Date
}

export interface CreateFoodInput {
    category_id: number
    name: string
    description: string
    price: number
    image_url: string
    is_available?: boolean
}

export interface UpdateFoodInput {
    category_id: number
    name: string
    description: string
    price: number
    image_url: string
    is_available: boolean
}