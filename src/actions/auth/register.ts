'use server'

import bcrypt from "bcryptjs"
import prisma from "../../lib/prisma"

export const registerUser = async (name: string, email: string, password: string) => {
    try {
        const user = await prisma.user.create({
            data: {
                name: name,
                email: email.toLowerCase(),
                password: bcrypt.hashSync(password)
            },
            select: {
                id: true,
                name: true,
                email: true,
            }
        })

        return {
            ok: true,
            user: user,
            message: 'Usuario creado'
        }
    } catch (error) {
        
    }
}