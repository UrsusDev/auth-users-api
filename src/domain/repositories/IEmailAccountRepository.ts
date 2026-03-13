import { EmailAccount } from "@domain/entities/emailAccount";
import { EmailAccountFiltersDTO } from "@application/dtos/EmailAccount/EmailAccountFiltersDTO";
import { EmailAccountReqDTO } from "@application/dtos/EmailAccount/EmailAccountReqDTO";

/**
 * @interface IEmailAccountRepository
 * Contrato que define las operaciones disponibles para el repositorio de cuentas de email.
 * Cualquier implementación (MySQL, MongoDB, InMemory) debe cumplir este contrato.
 */
export interface IEmailAccountRepository {
    // commands

    /**
     * Crea una nueva cuenta de email en la base de datos.
     * @param emailAccount - Entidad EmailAccount con los datos a insertar
     * @returns La cuenta de email creada con su ID asignado
     */
    create(emailAccount: EmailAccountReqDTO, sessionUserId: number): Promise<EmailAccount>;

    /**
     * Actualiza una cuenta de email existente.
     * @param emailAccount - Entidad EmailAccount con los datos actualizados
     * @returns La cuenta de email actualizada
     */
    update(emailAccount: EmailAccountReqDTO, sessionUserId: number): Promise<EmailAccount>;

    /**
     * Actualiza el campo is_primary de una cuenta de email.
     * @param userId - ID del usuario
     * @param isPrimary - Valor de is_primary
     * @param sessionUserId - ID del usuario que realiza la operación
     * @returns True si la operación fue exitosa, false en caso contrario
     */
    updateIsPrimaryForUser(userId: number, isPrimary: boolean, sessionUserId: number): Promise<boolean>;

    /**
     * Elimina una cuenta de email.
     * @param id - ID de la cuenta de email
     * @returns True si la operación fue exitosa, false en caso contrario
     */
    delete(id: number): Promise<boolean>;

    // queries

    /**
     * Busca una cuenta de email por su ID.
     * @param id - ID de la cuenta de email
     * @returns La cuenta encontrada o null si no existe
     */
    findById(id: number): Promise<EmailAccount | null>;

    /**
     * Busca una cuenta de email por su dirección de email.
     * @param email - Dirección de email
     * @returns La cuenta encontrada o null si no existe
     */
    findByEmail(email: string): Promise<EmailAccount | null>;

    /**
     * Busca cuentas de email aplicando filtros, paginación y ordenamiento.
     * @param filters - Filtros, paginación y orden
     * @returns Lista de cuentas de email y total de registros
     */
    findFiltered(filters: EmailAccountFiltersDTO): Promise<{ records: EmailAccount[], total_records: number }>;
}