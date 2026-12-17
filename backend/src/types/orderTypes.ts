
export interface Order {
    id: number
    user_id: number
    total_amount: number
    delivery_address: string
    order_status: 'Pending' | 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled'
    payment_status: 'Pending' | 'Paid' | 'Failed' | 'Refunded'
    created_at: Date
    updated_at: Date
}

export interface OrderItem {
    id: number
    order_id: number
    food_item_id: number | null
    food_name: string
    quantity: number
    unit_price: number
    subtotal: number
    created_at: Date
    customizations: {
        options: number[]
        removed_ingredients: string[]
    }
}

export interface CreateOrderInput {
    delivery_address: string
}

export interface UpdateOrderStatusInput {
    order_status: Order['order_status']
}

export interface UpdatePaymentStatusInput {
    payment_status: Order['payment_status']
}
