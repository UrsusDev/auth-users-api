/**
 * @file CreateUser.ts
 * Caso de uso para crear un nuevo usuario.
 *
 * Flujo:
 * 1. Valida los campos de entrada
 * 2. Verifica que el email no esté registrado
 * 3. Hashea la contraseña
 * 4. Crea el usuario en la base de datos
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
    validateRequired,
    validateText,
    collectErrors
} from '@shared/validators'

/**
 * Valida los campos requeridos para crear un usuario.
 * @param input - Datos del usuario a validar
 * @returns Lista de errores encontrados, vacía si todo es válido
 */
const validate = (input: User): IApiError[] => {
    return collectErrors([
        // user_name: requerido, entre 2 y 100 caracteres, sin inyección SQL
        validateRequired(input.user_name, 'user_name'),
        input.user_name && validateMinLength(input.user_name, 'user_name', 2),
        input.user_name && validateMaxLength(input.user_name, 'user_name', 100),
        input.user_name && validateText(input.user_name, 'user_name'),
        // email: requerido, formato válido, máximo 280 caracteres
        validateRequired(input.email, 'email'),
        input.email && validateEmail(input.email),
        input.email && validateMaxLength(input.email, 'email', 280),
        // password: requerido, mínimo 8 caracteres, mayúscula, minúscula, número y carácter especial
        validateRequired(input.password, 'password'),
        input.password && validatePassword(input.password),
    ])
}

export class CreateUser {
    constructor(
        private readonly userRepository: IUserRepository,
        private readonly passwordHasher: IPasswordHasher
    ) { }

    /**
     * Ejecuta el caso de uso para crear un usuario.
     * @param input - Datos del usuario a crear
     * @returns El usuario creado con su ID asignado
     * @throws AppError 422 si los datos son inválidos
     * @throws AppError 409 si el email ya está registrado
     */
    async execute(input: User, userId: number): Promise<User> {
        // 1. Validar campos
        const errors = validate(input)
        if (errors.length > 0) throw new AppError('Error de validación', 422, errors)

        // 2. Verificar email duplicado
        const exists = await this.userRepository.findByEmail(input.email!)
        if (exists) throw new AppError('El correo electrónico ya existe', 409)

        // 3. Hashear contraseña
        const hashedPassword = await this.passwordHasher.hash(input.password!)

        // 4. Crear usuario
        const user = new User({
            user_name: input.user_name,
            email: input.email,
            password: hashedPassword,
            registered_by: userId
        })

        return await this.userRepository.create(user)
    }
}