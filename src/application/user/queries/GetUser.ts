/**
 * @file GetUser.ts
 * Caso de uso para obtener un usuario por su ID.
 */

import { User } from '@domain/entities/User'
import { IUserRepository } from '@domain/repositories/UserRepository'
import { AppError } from '@shared/AppError'

export class GetUser {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(id: number): Promise<User> {
        const user = await this.userRepository.findById(id)
        if (!user) throw new AppError('User not found', 404)
        return user
    }
}