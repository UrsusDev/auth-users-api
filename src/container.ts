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

import { MysqlUserRepository } from '@infrastructure/mysqlUserRepository'
import { MysqlEmailAccountRepository } from '@infrastructure/mysqlEmailAccountRepository'
import { BcryptPasswordHasher } from '@infrastructure/adapters/bcryptPasswordHasher'
// User
import { CreateUser } from '@application/User/commands/createUser'
import { UpdateUser } from '@application/User/commands/updateUser'
import { DeleteUser } from '@application/User/commands/deleteUser'
import { GetUser } from '@application/User/queries/getUser'
import { GetAllUsers } from '@application/User/queries/getAllUsers'
import { UserController } from '@presentation/controllers/UserController'
// EmailAccount
import { CreateEmailAccount } from '@application/EmailAccount/commands/createEmailAccount'
import { UpdateEmailAccount } from '@application/EmailAccount/commands/updateEmailAccount'
import { DeleteEmailAccount } from '@application/EmailAccount/commands/deleteEmailAccount'
import { GetEmailAccountById } from '@application/EmailAccount/queries/getEmailAccountById'
import { GetEmailAccountFiltered } from '@application/EmailAccount/queries/getEmailAccountFiltered'
import { EmailAccountController } from '@presentation/controllers/EmailAccountController'

// ─── Infrastructure ───────────────────────────────────────────────────────────
const userRepository = new MysqlUserRepository()
const emailAccountRepository = new MysqlEmailAccountRepository()
const passwordHasher = new BcryptPasswordHasher()

// ─── User Use Cases ────────────────────────────────────────────────────────────────
const createUser = new CreateUser(userRepository, passwordHasher)
const updateUser = new UpdateUser(userRepository, passwordHasher)
const deleteUser = new DeleteUser(userRepository)
const getUser = new GetUser(userRepository)
const getAllUsers = new GetAllUsers(userRepository)

// ─── EmailAccount Use Cases ────────────────────────────────────────────────────────────────
const createEmailAccount = new CreateEmailAccount(emailAccountRepository)
const updateEmailAccount = new UpdateEmailAccount(emailAccountRepository, userRepository)
const deleteEmailAccount = new DeleteEmailAccount(emailAccountRepository)
const getEmailAccountById = new GetEmailAccountById(emailAccountRepository)
const getEmailAccountFiltered = new GetEmailAccountFiltered(emailAccountRepository)

// ─── Controllers ──────────────────────────────────────────────────────────────
export const userController = new UserController(
    createUser,
    updateUser,
    deleteUser,
    getUser,
    getAllUsers
)
export const emailAccountController = new EmailAccountController(
    createEmailAccount,
    updateEmailAccount,
    deleteEmailAccount,
    getEmailAccountById,
    getEmailAccountFiltered
)