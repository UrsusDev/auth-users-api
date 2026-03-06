/**
 * @file GetAllUsers.ts
 * Caso de uso para obtener usuarios con filtros, paginación y ordenamiento.
 */

import { User } from '@domain/entities/User'
import { IUserRepository } from '@domain/repositories/UserRepository'
import { UserFiltersDTO } from '@application/dtos/UserFiltersDTO'

export class GetAllUsers {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(filters: UserFiltersDTO): Promise<{ records: User[], total_records: number }> {
        return await this.userRepository.findFiltered(filters)
    }
}