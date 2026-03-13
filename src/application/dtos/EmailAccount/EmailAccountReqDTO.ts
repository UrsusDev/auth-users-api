/** Datos de entrada para crear o actualizar una cuenta de email */
export interface EmailAccountReqDTO {
    id?: number | null;
    user_id?: number | null;
    email?: string | null;
    provider?: string | null;
    password?: string | null;
    port?: number | null;
    is_primary?: boolean | null;
    is_active?: boolean | null;
}
