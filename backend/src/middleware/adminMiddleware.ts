
import type { Response, NextFunction } from 'express'
import type { AuthRequest } from '../types/userTypes'

export const adminOnly = (
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    if (!req.user) {
        return res.status(401).json({
            message: 'Authentication required'
        })
    }

    if (req.user.role !== 'Admin') {
        return res.status(403).json({
            message: 'Access denied. Admin only.'
        })
    }

    next()
}
