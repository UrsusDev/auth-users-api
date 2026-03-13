/**
 * @file Session.ts
 * Entidad que representa una sesión de usuario.
 * Una sesión es válida cuando no ha vencido.
 */

export interface ISessionProps {
    id?: number
    user_id: number
    token: string
    expires_at?: Date | null
    user_is_active?: boolean
}

export class Session {
    readonly id?: number
    user_id: number
    token: string
    expires_at: Date | null
    user_is_active: boolean

    constructor(props: ISessionProps) {
        this.id = props.id
        this.user_id = props.user_id
        this.token = props.token
        this.expires_at = props.expires_at ?? null
        this.user_is_active = props.user_is_active ?? false
    }

    /**
     * Verifica si la sesión es válida.
     * Una sesión es válida cuando:
     * - No tiene fecha de vencimiento o no ha vencido
     */
    isValid(): boolean {
        if (this.expires_at && new Date() > this.expires_at) return false
        return true
    }

    /**
     * Verifica si el usuario está activo
     */
    isUserActive(): boolean {
        return this.user_is_active
    }
}