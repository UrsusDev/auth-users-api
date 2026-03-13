import { User } from '@domain/entities/User'
import { UserFiltersDTO } from '@application/dtos/User/UserFiltersDTO'
import { UserReqDTO } from '@application/dtos/User/UserReqDTO'

/**
 * @interface IUserRepository
 * Contrato que define las operaciones disponibles para el repositorio de usuarios.
 * Cualquier implementación (MySQL, MongoDB, InMemory) debe cumplir este contrato.
 */
export interface IUserRepository {
    // queries
    /**
     * Busca un usuario por su ID.
     * @param id - ID del usuario
     * @returns El usuario encontrado o null si no existe
     */
    findById(id: number): Promise<User | null>

    /**
     * Busca usuarios aplicando filtros, paginación y ordenamiento.
     * @param filters - Filtros, paginación y orden
     * @returns Lista de usuarios y total de registros
     */
    findFiltered(filters: UserFiltersDTO): Promise<{ records: User[], total_records: number }>

    /**
     * Busca un usuario por su email.
     * @param email - Email del usuario
     * @returns El usuario encontrado o null si no existe
     */
    findByEmail(email: string): Promise<User | null>

    // commands
    /**
     * Crea un nuevo usuario en la base de datos.
     * @param user - Entidad User con los datos a insertar
     * @returns El usuario creado con su ID asignado
     */
    create(user: UserReqDTO, sessionUserId: number): Promise<User>

    /**
     * Actualiza un usuario existente.
     * @param user - Entidad User con los datos actualizados
     * @returns El usuario actualizado
     */
    update(user: User, sessionUserId: number): Promise<User>

    /**
     * Elimina un usuario (soft delete).
     * @param id - ID del usuario a eliminar
     */
    delete(id: number): Promise<void>
}