/**
 * @file UpdateUser.ts
 * Caso de uso para actualizar un usuario existente.
 *
 * Flujo:
 * 1. Valida que el ID sea válido
 * 2. Verifica que el usuario exista
 * 3. Valida los campos opcionales que se enviaron
 * 4. Verifica que el email no esté en uso por otro usuario
 * 5. Hashea la contraseña si se envió una nueva
 * 6. Actualiza solo los campos que se enviaron
 */

import { User } from '@domain/entities/User'
import { IUserRepository } from '@domain/repositories/UserRepository'
import { IPasswordHasher } from '@application/ports/IPasswordHasher'
import { AppError } from '@shared/AppError'
import { IApiError } from '@application/dtos/ResponseDTO'
import {
    validateEmail,
    validateMaxLength,
    validateMinLength,
    validatePassword,
    validateText,
    collectErrors
} from '@shared/validators'

/**
 * Valida solo los campos que se enviaron.
 * @param input - Datos del usuario a validar
 * @returns Lista de errores encontrados, vacía si todo es válido
 */
const validate = (input: User): IApiError[] => {
    return collectErrors([
        // user_name: solo valida si se envió
        input.user_name && validateMinLength(input.user_name, 'user_name', 2),
        input.user_name && validateMaxLength(input.user_name, 'user_name', 100),
        input.user_name && validateText(input.user_name, 'user_name'),
        // email: solo valida si se envió
        input.email && validateEmail(input.email),
        input.email && validateMaxLength(input.email, 'email', 280),
        // password: solo valida si se envió
        input.password && validatePassword(input.password),
    ])
}

export class UpdateUser {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly passwordHasher: IPasswordHasher
    ) { }

    /**
     * Ejecuta el caso de uso para actualizar un usuario.
     * Solo actualiza los campos que se enviaron.
     * @param input - Datos del usuario a actualizar (solo id es requerido)
     * @returns El usuario actualizado
     * @throws AppError 400 si el ID no es válido
     * @throws AppError 404 si el usuario no existe
     * @throws AppError 422 si los datos enviados son inválidos
     * @throws AppError 409 si el email ya está en uso por otro usuario
     */
    async execute(input: User, userId: number): Promise<User> {
        // 1. Validar que el ID sea válido
        if (!input.id) throw new AppError('El ID del usuario es requerido', 400)

        // 2. Verificar que el usuario existe
        const user = await this.userRepository.findById(input.id)
        if (!user) throw new AppError('Usuario no encontrado', 404)

        // 3. Validar campos enviados
        const errors = validate(input)
        if (errors.length > 0) throw new AppError('Error de validación', 422, errors)

        // 4. Verificar email duplicado solo si se envió un email diferente al actual
        if (input.email && input.email !== user.email) {
            const exists = await this.userRepository.findByEmail(input.email)
            if (exists && exists.id !== input.id) {
                throw new AppError('El correo electrónico ya está en uso por otro usuario', 409)
            }
            user.email = input.email
        }

        // 5. Actualizar solo los campos que se enviaron
        if (input.user_name) user.user_name = input.user_name
        if (input.is_active !== undefined) user.is_active = input.is_active

        user.updated_by = userId

        // 6. Hashear nueva contraseña si se envió
        if (input.password) {
            user.password = await this.passwordHasher.hash(input.password)
        }

        return await this.userRepository.update(user)
    }
}