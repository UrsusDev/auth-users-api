/**
 * @interface UserProps
 * Define la forma de los datos para crear o reconstruir un User.
 * Todos los campos son opcionales para permitir actualizaciones parciales.
 */
export interface IUserProps {
    /** Identificador único autoincremental de la base de datos */
    id?: number | null
    /** Nombre de usuario */
    user_name?: string | null
    /** Correo electrónico único del usuario */
    email?: string | null
    /** Contraseña hasheada del usuario */
    password?: string | null
    /** Indica si el usuario está activo. Por defecto: true */
    is_active?: boolean | null
    /** Fecha de registro. Por defecto: fecha actual */
    registered_at?: Date | null
    /** ID del usuario que registró este usuario */
    registered_by?: number | null
    /** Fecha de última actualización */
    updated_at?: Date | null
    /** ID del usuario que realizó la última actualización */
    updated_by?: number | null
}

/**
 * @class User
 * Entidad principal del dominio.
 */
export class User {
    /** Identificador único. Solo lectura, asignado por la base de datos */
    readonly id?: number | null
    /** Nombre de usuario */
    user_name?: string | null
    /** Correo electrónico */
    email?: string | null
    /** Contraseña hasheada */
    password?: string | null
    /** Estado del usuario */
    is_active?: boolean | null
    /** Fecha de registro. Solo lectura */
    readonly registered_at?: Date | null
    /** ID del creador. Solo lectura */
    readonly registered_by?: number | null
    /** Fecha de última actualización */
    updated_at?: Date | null
    /** ID del último editor */
    updated_by?: number | null

    constructor(props: IUserProps) {
        this.id = props.id
        this.user_name = props.user_name
        this.email = props.email
        this.password = props.password
        this.is_active = props.is_active ?? true
        this.registered_at = props.registered_at ?? new Date()
        this.registered_by = props.registered_by ?? null
        this.updated_at = props.updated_at ?? null
        this.updated_by = props.updated_by ?? null
    }
}