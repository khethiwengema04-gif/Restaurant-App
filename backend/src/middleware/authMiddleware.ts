
import { Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

import type { AuthRequest } from '../types/userTypes'

export const protect = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Access denied. Please login.'
            })
        }

        const token = authHeader.split(' ')[1]
        const secret = process.env.JWT_SECRET

        if (!secret || !token) {
            return res.status(401).json({
                message: 'Invalid authentication'
            })
        }

        const decoded = jwt.verify(token, secret)

        if (
            typeof decoded === 'string' ||
            typeof decoded.id !== 'number'
        ) {
            return res.status(401).json({
                message: 'Invalid token'
            })
        }

        req.user = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role
        }

        next()

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        })
    }
}
