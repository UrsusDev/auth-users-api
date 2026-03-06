/**
 * @file session.queries.ts
 * Consultas SQL de lectura (SELECT) para la tabla auth_user_sessions.
 */

/**
 * Busca una sesión por su token
 */
export const findSessionByTokenQuery = `
  select Sessions.id 
	, Sessions.fk_user_id AS user_id
	, Sessions.expires_at
	, User.is_active AS user_is_active
from emailhub_prod.auth_user_sessions AS Sessions
	INNER JOIN emailhub_prod.auth_users AS User ON User.id = Sessions.fk_user_id 
  WHERE Sessions.token = ? 
  LIMIT 1
`