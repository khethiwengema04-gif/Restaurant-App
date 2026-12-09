import type { Request } from 'express'

export interface AuthRequest extends Request {
    user?: AuthenticatedUser
}
export interface User {
    id: number
    name: string
    surname: string
    email: string
    contact_number: string
    address: string
    role: 'Customer' | 'Admin'
    created_at: Date
    updated_at: Date
}

export interface RegisterInput {
    name: string
    surname: string
    email: string
    password: string
    contact_number: string
    address: string
}

export interface LoginInput {
    email: string
    password: string
}

export interface UpdateProfileInput {
    name: string
    surname: string
    email: string
    contact_number: string
    address: string
}

export interface AuthenticatedUser {
    id: number
    email: string
    role: 'Customer' | 'Admin'
}
