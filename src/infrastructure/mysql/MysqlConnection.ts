/**
 * @file MysqlConnection.ts
 * Pool de conexiones MySQL optimizado para producción (AWS RDS)
 */

import mysql, { Pool } from 'mysql2/promise'

let pool: Pool | null = null

const validateEnv = () => {
    const requiredVars = ['DB_HOST', 'DB_PORT', 'DB_USER', 'DB_NAME']

    requiredVars.forEach((key) => {
        if (!process.env[key]) {
            throw new Error(`❌ Variable de entorno faltante: ${key}`)
        }
    })

    // DB_PASSWORD obligatorio solo en dev/prod, opcional en local
    const isLocal = process.env.NODE_ENV === 'local'
    if (!isLocal && process.env.DB_PASSWORD === undefined) {
        throw new Error(`❌ Variable de entorno faltante: DB_PASSWORD`)
    }
}

export const getDb = (): Pool => {
    if (!pool) {

        validateEnv()

        pool = mysql.createPool({
            host: process.env.DB_HOST!,
            port: Number(process.env.DB_PORT!),
            user: process.env.DB_USER!,
            password: process.env.DB_PASSWORD!,
            database: process.env.DB_NAME!,

            waitForConnections: true,
            connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 10),
            queueLimit: Number(process.env.DB_QUEUE_LIMIT ?? 0),

            // 🔥 IMPORTANTE PARA AWS RDS
            ssl: process.env.DB_SSL === 'true'
                ? { rejectUnauthorized: true }
                : undefined,

            enableKeepAlive: true,
            keepAliveInitialDelay: 30000
        })
    }

    return pool
}

export const closeDb = async (): Promise<void> => {
    if (pool) {
        await pool.end()
        pool = null
    }
}