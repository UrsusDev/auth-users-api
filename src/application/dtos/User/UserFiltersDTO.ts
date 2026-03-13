import { PaginationDTO } from "../PaginationDTO";

/**
 * @interface UserFiltersDTO
 * Define los filtros disponibles para buscar usuarios.
 * Todos los campos son opcionales.
 */
export interface UserFiltersDTO extends PaginationDTO {
    /** Filtra por ID */
    id?: number | null
    /** Filtra por nombre de usuario (búsqueda parcial LIKE) */
    user_name?: string | null
    /** Filtra por email (búsqueda parcial LIKE) */
    email?: string | null
    /** Filtra por estado activo/inactivo */
    is_active?: boolean | null
}