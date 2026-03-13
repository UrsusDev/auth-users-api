/**
 * @file user.commands.ts
 * Comandos SQL de escritura (INSERT, UPDATE, DELETE) para la tabla auth_users.
 */
import { UserReqDTO } from "@application/dtos/User/UserReqDTO"

/** Inserta un nuevo usuario */
export const insertUserCommand = `
  INSERT INTO auth_users (user_name, email, password, is_active, registered_by)
  VALUES (?, ?, ?, ?, ?)
`

/** Actualiza un usuario existente */
/**
 * Construye el comando UPDATE solo con los campos que se enviaron.
 * @param user - Campos a actualizar
 * @returns Query SQL y parámetros
 */
export const buildUpdateUserCommand = (user: UserReqDTO, sessionUserId: number) => {
  const setClause = Object.entries(user)
    .filter(([key]) => key !== 'id' && key !== 'updated_by')
    .map(([key, value]) => `${key} = ?`)
    .join(', ')

  return {
    query: `UPDATE auth_users SET ${setClause}, updated_at = NOW(), updated_by = ? WHERE id = ?`,
    params: [...Object.values(user), sessionUserId, user.id]
  }
}

/** Soft delete: desactiva el usuario en lugar de eliminarlo */
export const deleteUserCommand = `
  delete from auth_users WHERE id = ?
`