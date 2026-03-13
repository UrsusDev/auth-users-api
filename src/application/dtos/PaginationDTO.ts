/**
 * @interface PaginationDTO
 * Define los parámetros de paginación y ordenamiento reutilizables.
 * Esta interfaz es extendida por los DTOs de filtros específicos (UserFiltersDTO, EmailAccountFiltersDTO, etc.).
 */
export interface PaginationDTO {
    /** Número de página. Por defecto: 1 */
    page?: number | null
    /** Cantidad de registros por página. Por defecto: 25 */
    limit?: number | null
    /** Campo por el cual ordenar los resultados */
    orderBy?: string | null
    /** Dirección del ordenamiento. Por defecto: DESC */
    orderDir?: 'ASC' | 'DESC' | null
}
