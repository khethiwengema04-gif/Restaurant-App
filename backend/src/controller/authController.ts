
import { Request, Response } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import {
    findUserByEmail,
    createUser,
    findUserById,
    updateUser
} from '../services/authService'

import type {
    RegisterInput,
    LoginInput,
    UpdateProfileInput
} from '../types/userTypes'

import type { AuthRequest } from '../types/userTypes'

// Register
export const register = async (
    req: Request,
    res: Response
) => {
    try {
        const data: RegisterInput = req.body

        const {
            name,
            surname,
            email,
            password,
            contact_number,
            address
        } = data

        if (
            !name || !surname || !email ||
            !password || !contact_number || !address
        ) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }

        const existingUser = await findUserByEmail(email)

        if (existingUser) {
            return res.status(409).json({
                message: 'Email is already registered'
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await createUser(data, hashedPassword)

        const secret = process.env.JWT_SECRET

        if (!secret) {
            throw new Error('JWT_SECRET is not configured')
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            secret,
            { expiresIn: '1d' }
        )

        return res.status(201).json({
            message: 'Registration successful',
            token,
            user
        })

    } catch (error) {
        console.error('Registration error:', error)

        return res.status(500).json({
            message: 'Unable to register user'
        })
    }
}

// Login
export const login = async (
    req: Request,
    res: Response
) => {
    try {
        const data: LoginInput = req.body

        const { email, password } = data

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            })
        }

        const user = await findUserByEmail(email)

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        )

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            })
        }

        const secret = process.env.JWT_SECRET

        if (!secret) {
            throw new Error('JWT_SECRET is not configured')
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role
            },
            secret,
            { expiresIn: '1d' }
        )

        const { password: savedPassword, ...userDetails } = user

        return res.status(200).json({
            message: 'Login successful',
            token,
            user: userDetails
        })

    } catch (error) {
        console.error('Login error:', error)

        return res.status(500).json({
            message: 'Unable to login'
        })
    }
}

// Get logged-in user's profile
export const getProfile = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        const user = await findUserById(req.user!.id)

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        return res.status(200).json({ user })

    } catch (error) {
        console.error('Profile error:', error)

        return res.status(500).json({
            message: 'Unable to fetch profile'
        })
    }
}

// Update profile
export const editProfile = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        const data: UpdateProfileInput = req.body

        const {
            name,
            surname,
            email,
            contact_number,
            address
        } = data

        if (
            !name || !surname || !email ||
            !contact_number || !address
        ) {
            return res.status(400).json({
                message: 'All fields are required'
            })
        }

        const existingUser = await findUserByEmail(email)

        if (existingUser && existingUser.id !== req.user!.id) {
            return res.status(409).json({
                message: 'Email is already in use'
            })
        }

        const user = await updateUser(
            req.user!.id,
            data
        )

        return res.status(200).json({
            message: 'Profile updated successfully',
            user
        })

    } catch (error) {
        console.error('Update profile error:', error)

        return res.status(500).json({
            message: 'Unable to update profile'
        })
    }
}
