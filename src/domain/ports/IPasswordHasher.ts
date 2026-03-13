/**
 * @file IPasswordHasher.ts
 * Contrato para el servicio de hasheo de contraseñas.
 * Permite desacoplar la lógica de negocio de la implementación concreta.
 * La implementación concreta es BcryptPasswordHasher en infrastructure.
 */
export interface IPasswordHasher {
    /**
     * Hashea una contraseña en texto plano
     * @param password - Contraseña en texto plano
     * @returns Contraseña hasheada
     */
    hash(password: string): Promise<string>

    /**
     * Compara una contraseña en texto plano con un hash
     * @param password - Contraseña en texto plano
     * @param hash - Hash almacenado en la base de datos
     * @returns true si coinciden, false si no
     */
    compare(password: string, hash: string): Promise<boolean>
}