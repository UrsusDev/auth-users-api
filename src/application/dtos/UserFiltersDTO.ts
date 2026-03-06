/**
 * @interface UserFiltersDTO
 * Define los filtros disponibles para buscar usuarios.
 * Todos los campos son opcionales.
 */
export interface UserFiltersDTO {
    /** Filtra por ID */
    id?: number
    /** Filtra por nombre de usuario (búsqueda parcial LIKE) */
    user_name?: string
    /** Filtra por email (búsqueda parcial LIKE) */
    email?: string
    /** Filtra por estado activo/inactivo */
    is_active?: boolean
    /** Número de página. Por defecto: 1 */
    page?: number
    /** Cantidad de registros por página. Por defecto: 10 */
    limit?: number
    /** Campo por el cual ordenar */
    orderBy?: 'id' | 'user_name' | 'email' | 'registered_at' | 'updated_at'
    /** Dirección del ordenamiento. Por defecto: DESC */
    orderDir?: 'ASC' | 'DESC'
}