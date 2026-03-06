/**
 * @file container.ts
 * Contenedor de inyección de dependencias.
 * Crea las instancias de cada capa y las conecta entre sí.
 *
 * Flujo de dependencias:
 * Infrastructure → Application → Presentation
 *
 * Infrastructure:
 * - MysqlUserRepository  implementa IUserRepository
 * - BcryptPasswordHasher implementa IPasswordHasher
 *
 * Application (casos de uso):
 * - Reciben las implementaciones de infraestructura
 *
 * Presentation:
 * - UserController recibe los casos de uso
 */

import { MysqlUserRepository } from '@infrastructure/MysqlUserRepository'
import { BcryptPasswordHasher } from '@infrastructure/BcryptPasswordHasher'
import { CreateUser } from '@application/user/commands/CreateUser'
import { UpdateUser } from '@application/user/commands/UpdateUser'
import { DeleteUser } from '@application/user/commands/DeleteUser'
import { GetUser } from '@application/user/queries/GetUser'
import { GetAllUsers } from '@application/user/queries/GetAllUsers'
import { UserController } from '@presentation/controllers/UserController'

// ─── Infrastructure ───────────────────────────────────────────────────────────
const userRepository = new MysqlUserRepository()
const passwordHasher = new BcryptPasswordHasher()

// ─── Use Cases ────────────────────────────────────────────────────────────────
const createUser = new CreateUser(userRepository, passwordHasher)
const updateUser = new UpdateUser(userRepository, passwordHasher)
const deleteUser = new DeleteUser(userRepository)
const getUser = new GetUser(userRepository)
const getAllUsers = new GetAllUsers(userRepository)

// ─── Controllers ──────────────────────────────────────────────────────────────
export const userController = new UserController(
    createUser,
    updateUser,
    deleteUser,
    getUser,
    getAllUsers
)