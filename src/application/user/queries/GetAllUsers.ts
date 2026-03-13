/**
 * @file GetAllUsers.ts
 * Caso de uso para obtener usuarios con filtros, paginación y ordenamiento.
 */

import { User } from '@domain/entities/user'
import { IUserRepository } from '@domain/repositories/IUserRepository'
import { UserFiltersDTO } from '@application/dtos/User/UserFiltersDTO'

export class GetAllUsers {
    constructor(private readonly userRepository: IUserRepository) { }

    async execute(filters: UserFiltersDTO): Promise<{ records: User[], total_records: number }> {
        return await this.userRepository.findFiltered(filters)
    }
}