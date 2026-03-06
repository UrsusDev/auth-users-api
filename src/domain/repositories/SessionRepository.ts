/**
 * @file SessionRepository.ts
 * Contrato que define las operaciones disponibles para el repositorio de sesiones.
 */

import { Session } from '@domain/entities/Session'

export interface ISessionRepository {
    /**
     * Busca una sesión por su token
     * @param token - Token de la sesión
     * @returns La sesión encontrada o null si no existe
     */
    findByToken(token: string): Promise<Session | null>
}