import { PaginationDTO } from "../PaginationDTO";

/**
 * @interface EmailAccountFiltersDTO
 * Define los filtros disponibles para buscar cuentas de email.
 * Todos los campos son opcionales. Hereda paginación y ordenamiento de PaginationDTO.
 */
export interface EmailAccountFiltersDTO extends PaginationDTO {
    /** Filtra por ID de la cuenta de email */
    id?: number | null;
    /** Filtra por ID del usuario propietario */
    user_id?: number | null;
    /** Filtra por nombre del usuario (búsqueda parcial LIKE) */
    user_name?: string | null;
    /** Filtra por dirección de email (búsqueda parcial LIKE) */
    email?: string | null;
    /** Filtra por proveedor de email (ej: Gmail, Outlook) */
    provider?: string | null;
    /** Filtra por cuenta principal */
    is_primary?: boolean | null;
    /** Filtra por estado activo/inactivo */
    is_active?: boolean | null;
}
