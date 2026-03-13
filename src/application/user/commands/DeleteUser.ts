/**
 * @file DeleteUser.ts
 * Caso de uso para eliminar un usuario (soft delete).
 *
 * Flujo:
 * 1. Valida que el ID sea válido
 * 2. Verifica que el usuario exista
 * 3. elimina el usuario en la base de datos
 */

import { IUserRepository } from '@domain/repositories/IUserRepository'
import { AppError } from '@shared/AppError'

export class DeleteUser {
    constructor(private readonly userRepository: IUserRepository) { }

    /**
     * Ejecuta el caso de uso para eliminar un usuario.
     * Realiza un soft delete: actualiza is_active = 0.
     * @param id - ID del usuario a eliminar
     * @throws AppError 400 si el ID no es válido
     * @throws AppError 404 si el usuario no existe
     */
    async execute(id: number): Promise<void> {
        // 1. Validar que el ID sea válido
        if (!id || id <= 0) throw new AppError('El ID del usuario no es válido', 400)

        // 2. Verificar que el usuario existe
        const user = await this.userRepository.findById(id)
        if (!user) throw new AppError('Usuario no encontrado', 404)

        // 3. Soft delete
        await this.userRepository.delete(id)
    }
}