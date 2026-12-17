
import { Response } from 'express'
import type { AuthRequest } from '../types/userTypes'
import type { Order } from '../types/orderTypes'

import {
    createOrder,
    getCustomerOrders,
    getOrderById,
    getOrderItems,
    getAllOrders,
    updateOrderStatus
} from '../service/orderService'

// Place an order
export const placeOrder = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id
        const { delivery_address } = req.body

        if (!delivery_address || !delivery_address.trim()) {
            return res.status(400).json({
                message: 'Delivery address is required'
            })
        }

        const order = await createOrder(userId, delivery_address)

        return res.status(201).json({
            message: 'Order placed successfully',
            order
        })
    } catch (error) {
        console.error('Place order error:', error)

        if (error instanceof Error &&
            (error.message === 'Your shopping cart is empty' ||
                error.message.includes('is currently unavailable'))) {
            return res.status(400).json({ message: error.message })
        }

        return res.status(500).json({
            message: 'Unable to place order'
        })
    }
}

// Get customer's orders
export const getMyOrders = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id

        const orders = await getCustomerOrders(userId)

        return res.status(200).json({ orders })
    } catch (error) {
        console.error('Get customer orders error:', error)
        return res.status(500).json({
            message: 'Unable to fetch your orders'
        })
    }
}

// Get one order and its items
export const getMyOrder = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user!.id
        const orderId = Number(req.params.id)

        if (!Number.isInteger(orderId) || orderId <= 0) {
            return res.status(400).json({ message: 'Invalid order ID' })
        }

        const order = await getOrderById(orderId, userId)

        if (!order) {
            return res.status(404).json({ message: 'Order not found' })
        }

        const items = await getOrderItems(orderId)

        return res.status(200).json({ order, items })
    } catch (error) {
        console.error('Get order error:', error)
        return res.status(500).json({
            message: 'Unable to fetch order'
        })
    }
}

// Admin: Get all orders
export const getOrdersForAdmin = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (req.user!.role !== 'Admin') {
            return res.status(403).json({
                message: 'Access denied. Admin only.'
            })
        }

        const orders = await getAllOrders()

        return res.status(200).json({ orders })
    } catch (error) {
        console.error('Get all orders error:', error)
        return res.status(500).json({
            message: 'Unable to fetch orders'
        })
    }
}

// Admin: Update order status
export const editOrderStatus = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        if (req.user!.role !== 'Admin') {
            return res.status(403).json({
                message: 'Access denied. Admin only.'
            })
        }

        const orderId = Number(req.params.id)
        const { order_status } = req.body

        const allowedStatuses: Order['order_status'][] = [
            'Pending',
            'Confirmed',
            'Preparing',
            'Out for Delivery',
            'Delivered',
            'Cancelled'
        ]

        if (!Number.isInteger(orderId) || orderId <= 0) {
            return res.status(400).json({ message: 'Invalid order ID' })
        }

        if (!allowedStatuses.includes(order_status)) {
            return res.status(400).json({
                message: 'Invalid order status'
            })
        }

        const order = await updateOrderStatus(orderId, order_status)

        if (!order) {
            return res.status(404).json({ message: 'Order not found' })
        }

        return res.status(200).json({
            message: 'Order status updated successfully',
            order
        })
    } catch (error) {
        console.error('Update order status error:', error)
        return res.status(500).json({
            message: 'Unable to update order status'
        })
    }
}
