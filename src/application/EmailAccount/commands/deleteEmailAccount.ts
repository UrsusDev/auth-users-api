import { IEmailAccountRepository } from "@domain/repositories/IEmailAccountRepository";
import { AppError } from "@shared/AppError";

/**
 * Caso de uso para eliminar una cuenta de email.
 * Valida que el ID sea válido y que la cuenta exista antes de eliminarla.
 */
export class DeleteEmailAccount {
    constructor(
        private readonly emailAccountRepository: IEmailAccountRepository
    ) { }

    /**
     * Elimina una cuenta de email por su ID.
     * @param id - ID de la cuenta a eliminar.
     * @throws AppError 400 si el ID no es válido.
     * @throws AppError 404 si la cuenta no existe.
     */
    async execute(id: number): Promise<void> {
        if (!id || id <= 0) throw new AppError('El ID de la cuenta de email no es válido', 400)

        const exists = await this.emailAccountRepository.findById(id)
        if (!exists) throw new AppError('La cuenta de email no existe', 404)

        await this.emailAccountRepository.delete(id)
    }
}