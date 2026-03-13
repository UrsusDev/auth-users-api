/**
 * @file MysqlSessionRepository.ts
 * Implementación de ISessionRepository usando MySQL.
 * Verifica si un token es válido contra la base de datos.
 */

import { getDb } from './mysql/mysqlConnection'
import { findSessionByTokenQuery } from './mysql/session/session.queries'
import { Session } from '@domain/entities/session'
import { ISessionRepository } from '@domain/repositories/ISessionRepository'

export class MysqlSessionRepository implements ISessionRepository {

    /**
     * Busca una sesión por su token
     * @param token - Token de la sesión
     * @returns La sesión encontrada o null si no existe o no está activa
     */
    async findByToken(token: string): Promise<Session | null> {
        try {
            const [rows]: any = await getDb().execute(findSessionByTokenQuery, [token])
            if (rows.length === 0) return null
            return new Session(rows[0])
        } catch (error) {
            console.log(error)
            throw error
        }
    }
}