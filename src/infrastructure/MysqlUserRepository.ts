/**
 * @file MysqlUserRepository.ts
 * Implementación de IUserRepository usando MySQL.
 * Conecta los casos de uso con la base de datos.
 * Cada operación abre y cierra su propia conexión automáticamente.
 */

import { getDb } from './mysql/mysqlConnection'
import {
    findUserByIdQuery,
    findUserByEmailQuery,
    buildFindUsersFilteredQuery,
    buildCountUsersFilteredQuery
} from './mysql/user/user.queries'
import {
    insertUserCommand,
    buildUpdateUserCommand,
    deleteUserCommand
} from './mysql/user/user.commands'
import { User } from '@domain/entities/user'
import { IUserRepository } from '@domain/repositories/IUserRepository'
import { UserFiltersDTO } from '@application/dtos/User/UserFiltersDTO'
import { UserReqDTO } from '@application/dtos/User/UserReqDTO'

export class MysqlUserRepository implements IUserRepository {

    /**
     * Crea un nuevo usuario en la base de datos
     * @param user - Entidad User con los datos a insertar
     * @returns El usuario creado con su ID asignado
     */
    async create(user: UserReqDTO, sessionUserId: number): Promise<User> {
        const [result]: any = await getDb().execute(insertUserCommand, [
            user.user_name, user.email, user.password, user.is_active, sessionUserId
        ] as any[])
        return new User({ ...user, id: result.insertId })
    }

    /**
     * Busca un usuario por su ID
     * @param id - ID del usuario
     * @returns El usuario encontrado o null si no existe
     */
    async findById(id: number): Promise<User | null> {
        const [rows]: any = await getDb().execute(findUserByIdQuery, [id] as any[])
        if (rows.length === 0) return null
        return new User(rows[0])
    }

    /**
     * Busca un usuario por su email
     * @param email - Email del usuario
     * @returns El usuario encontrado o null si no existe
     */
    async findByEmail(email: string): Promise<User | null> {
        const [rows]: any = await getDb().execute(findUserByEmailQuery, [email] as any[])
        if (rows.length === 0) return null
        return new User(rows[0])
    }

    /**
     * Busca usuarios aplicando filtros, paginación y ordenamiento.
     * Ejecuta dos queries en la misma conexión:
     * 1. Obtiene los registros de la página actual
     * 2. Obtiene el total de registros que coinciden con los filtros
     * @param filters - Filtros, paginación y orden
     * @returns Lista de usuarios y total de registros
     */
    async findFiltered(filters: UserFiltersDTO): Promise<{ records: User[], total_records: number }> {
        const { query, params } = buildFindUsersFilteredQuery(filters)
        const { query: countQuery, params: countParams } = buildCountUsersFilteredQuery(filters)

        const [rows]: any = await getDb().execute(query, params as any[])
        const [countResult]: any = await getDb().execute(countQuery, countParams as any[])

        return {
            records: rows.map((row: any) => new User(row)),
            total_records: countResult[0].total_records
        }
    }

    /**
     * Actualiza un usuario existente.
     * Solo actualiza los campos que se enviaron desde el caso de uso.
     * @param user - Entidad User con los datos actualizados
     * @returns El usuario actualizado
     */
    async update(user: UserReqDTO, sessionUserId: number): Promise<User> {
        const { query, params } = buildUpdateUserCommand(user, sessionUserId)
        await getDb().execute(query, params)
        return await this.findById(user.id!) || user
    }

    /**
     * Soft delete: desactiva el usuario en lugar de eliminarlo físicamente.
     * Actualiza is_active = 0 en la base de datos.
     * @param id - ID del usuario a eliminar
     */
    async delete(id: number): Promise<void> {
        await getDb().execute(deleteUserCommand, [id])
    }
}