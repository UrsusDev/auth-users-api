/**
 * @file BcryptPasswordHasher.ts
 * Implementación de IPasswordHasher usando bcryptjs.
 * Se encarga de hashear y comparar contraseñas de forma segura.
 *
 * @example
 * const hasher = new BcryptPasswordHasher()
 * const hash = await hasher.hash('mi_password')
 * const isValid = await hasher.compare('mi_password', hash) // true
 */

import bcrypt from 'bcryptjs'
import { IPasswordHasher } from '@application/ports/IPasswordHasher'

export class BcryptPasswordHasher implements IPasswordHasher {
    /**
     * @param saltRounds - Número de rondas de encriptación. Por defecto: 10
     * Mayor número = más seguro pero más lento
     */
    constructor(private readonly saltRounds: number = 10) { }

    /**
     * Hashea una contraseña en texto plano
     * @param password - Contraseña en texto plano
     * @returns Contraseña hasheada
     */
    async hash(password: string): Promise<string> {
        return bcrypt.hash(password, this.saltRounds)
    }

    /**
     * Compara una contraseña en texto plano con un hash
     * @param password - Contraseña en texto plano
     * @param hash - Hash almacenado en la base de datos
     * @returns true si coinciden, false si no
     */
    async compare(password: string, hash: string): Promise<boolean> {
        return bcrypt.compare(password, hash)
    }
}