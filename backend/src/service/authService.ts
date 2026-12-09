
import { pool } from '../config/database'
import type {
    User,
    RegisterInput,
    UpdateProfileInput
} from '../types/userTypes'

// Find user using email
export const findUserByEmail = async (email: string) => {
    const result = await pool.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
    )

    return result.rows[0]
}

// Register a new user
export const createUser = async (
    data: RegisterInput,
    hashedPassword: string
): Promise<User> => {
    const result = await pool.query(
        `INSERT INTO users
        (name, surname, email, password, contact_number, address)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, name, surname, email,
        contact_number, address, role, created_at, updated_at`,
        [
            data.name,
            data.surname,
            data.email,
            hashedPassword,
            data.contact_number,
            data.address
        ]
    )

    return result.rows[0]
}

// Find user using ID
export const findUserById = async (
    id: number
): Promise<User | null> => {
    const result = await pool.query(
        `SELECT id, name, surname, email,
        contact_number, address, role, created_at, updated_at
        FROM users WHERE id = $1`,
        [id]
    )

    return result.rows[0] || null
}

// Update user profile
export const updateUser = async (
    id: number,
    data: UpdateProfileInput
): Promise<User | null> => {
    const result = await pool.query(
        `UPDATE users
        SET name = $1,
            surname = $2,
            email = $3,
            contact_number = $4,
            address = $5,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = $6
        RETURNING id, name, surname, email,
        contact_number, address, role, created_at, updated_at`,
        [
            data.name,
            data.surname,
            data.email,
            data.contact_number,
            data.address,
            id
        ]
    )

    return result.rows[0] || null
}
