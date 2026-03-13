# Auth Users API

API REST para la gestión de usuarios y cuentas de email del sistema **EmailHub**.  
Construida con **Fastify 5**, **TypeScript** y **MySQL**, siguiendo los principios de **Clean Architecture**.

---

## Tech Stack

| Tecnología       | Uso                          |
|------------------|------------------------------|
| Fastify 5        | Servidor HTTP                |
| TypeScript 5     | Lenguaje                     |
| MySQL2           | Base de datos                |
| bcryptjs         | Hasheo de contraseñas        |
| @fastify/jwt     | Tokens de autenticación      |
| @fastify/cors    | Manejo de CORS               |
| tsx              | Ejecución en desarrollo      |
| tsc-alias        | Resolución de path aliases   |

---

## Arquitectura

El proyecto sigue **Clean Architecture** con 4 capas bien definidas. Las dependencias siempre apuntan hacia adentro: la capa exterior conoce a la interior, nunca al revés.

```
Presentation → Application → Domain ← Infrastructure
```

### Flujo de una petición

```
Request → Middleware (auth) → Controller → Use Case → Repository Interface → MySQL Implementation → Response
```

### Estructura de carpetas

```
src/
├── domain/                        # Capa de dominio (núcleo)
│   ├── entities/                  # Entidades del negocio
│   │   ├── user.ts                # Entidad User
│   │   ├── emailAccount.ts        # Entidad EmailAccount
│   │   └── session.ts             # Entidad Session
│   ├── repositories/              # Interfaces de repositorios
│   │   ├── IUserRepository.ts
│   │   ├── IEmailAccountRepository.ts
│   │   └── ISessionRepository.ts
│   └── ports/                     # Puertos (contratos de servicios externos)
│       └── IPasswordHasher.ts
│
├── application/                   # Capa de aplicación (casos de uso)
│   ├── User/
│   │   ├── commands/              # Escritura: Create, Update, Delete
│   │   └── queries/               # Lectura: GetUser, GetAllUsers
│   ├── EmailAccount/
│   │   ├── commands/              # Escritura: Create, Update, Delete
│   │   └── queries/               # Lectura: GetById, GetFiltered
│   └── dtos/                      # Data Transfer Objects
│       ├── ResponseDTO.ts         # Respuesta estandarizada de la API
│       ├── PaginationDTO.ts       # Paginación base
│       ├── User/                  # UserReqDTO, UserFiltersDTO
│       └── EmailAccount/          # EmailAccountReqDTO, EmailAccountFiltersDTO
│
├── infrastructure/                # Capa de infraestructura (implementaciones)
│   ├── mysqlUserRepository.ts     # Implementación de IUserRepository
│   ├── mysqlEmailAccountRepository.ts
│   ├── mysqlSessionRepository.ts
│   ├── adapters/
│   │   └── bcryptPasswordHasher.ts
│   └── mysql/
│       ├── mysqlConnection.ts     # Pool de conexiones MySQL
│       ├── user/                  # Queries SQL de usuarios
│       ├── emailAccount/          # Queries SQL de cuentas de email
│       └── session/               # Queries SQL de sesiones
│
├── presentation/                  # Capa de presentación (HTTP)
│   ├── controllers/
│   │   ├── UserController.ts
│   │   └── EmailAccountController.ts
│   ├── middlewares/
│   │   └── authMiddleware.ts      # Validación de Bearer token
│   ├── userRoutes.ts
│   └── EmailAccountRoutes.ts
│
├── shared/                        # Utilidades compartidas
│   ├── AppError.ts                # Error personalizado con statusCode
│   └── validators.ts              # Validaciones reutilizables
│
├── container.ts                   # Inyección de dependencias manual
└── main.ts                        # Punto de entrada
```

---

## Inyección de dependencias

Se usa inyección manual en `container.ts`. No hay framework de DI; las instancias se crean y conectan explícitamente:

```
Infrastructure (repos, adapters)
    ↓ se inyectan en
Application (use cases)
    ↓ se inyectan en
Presentation (controllers)
```

---

## Entidades

### User

| Campo           | Tipo      | Descripción                        |
|-----------------|-----------|------------------------------------|
| `id`            | number    | PK autoincremental                 |
| `user_name`     | string    | Nombre de usuario                  |
| `email`         | string    | Email único                        |
| `password`      | string    | Contraseña hasheada (bcrypt)       |
| `is_active`     | boolean   | Estado activo/inactivo             |
| `registered_at` | Date      | Fecha de creación                  |
| `registered_by` | number    | ID del usuario que lo creó         |
| `updated_at`    | Date      | Fecha de última actualización      |
| `updated_by`    | number    | ID del usuario que lo actualizó    |

### EmailAccount

| Campo           | Tipo      | Descripción                        |
|-----------------|-----------|------------------------------------|
| `id`            | number    | PK autoincremental                 |
| `user_id`       | number    | FK al usuario propietario          |
| `email`         | string    | Dirección de email                 |
| `provider`      | string    | Proveedor (Gmail, Outlook, etc.)   |
| `password`      | string    | Contraseña de la cuenta            |
| `port`          | number    | Puerto del servidor de correo      |
| `is_primary`    | boolean   | Si es la cuenta principal          |
| `is_active`     | boolean   | Estado activo/inactivo             |
| `registered_at` | Date      | Fecha de creación                  |
| `registered_by` | number    | ID del usuario que la registró     |
| `updated_at`    | Date      | Fecha de última actualización      |
| `updated_by`    | number    | ID del usuario que la actualizó    |

### Session

| Campo            | Tipo      | Descripción                       |
|------------------|-----------|-----------------------------------|
| `id`             | number    | PK autoincremental                |
| `user_id`        | number    | FK al usuario                     |
| `token`          | string    | Bearer token                      |
| `expires_at`     | Date      | Fecha de expiración               |
| `user_is_active` | boolean   | Si el usuario está activo         |

---

## Endpoints

Todas las rutas requieren autenticación via `Authorization: Bearer <token>`.

### Usuarios — `/api/v1/users`

| Método   | Ruta                    | Descripción                                  |
|----------|-------------------------|----------------------------------------------|
| `POST`   | `/api/v1/users`         | Crear usuario                                |
| `GET`    | `/api/v1/users/:id`     | Obtener usuario por ID                       |
| `POST`   | `/api/v1/users/filter`  | Listar usuarios con filtros y paginación     |
| `PUT`    | `/api/v1/users/:id`     | Actualizar usuario                           |
| `DELETE` | `/api/v1/users/:id`     | Eliminar usuario (soft delete)               |

### Cuentas de Email — `/api/v1/email-accounts`

| Método   | Ruta                              | Descripción                                    |
|----------|-----------------------------------|-------------------------------------------------|
| `POST`   | `/api/v1/email-accounts`          | Crear cuenta de email                           |
| `GET`    | `/api/v1/email-accounts/:id`      | Obtener cuenta por ID                           |
| `POST`   | `/api/v1/email-accounts/filter`   | Listar cuentas con filtros y paginación         |
| `PUT`    | `/api/v1/email-accounts/:id`      | Actualizar cuenta de email                      |
| `DELETE` | `/api/v1/email-accounts/:id`      | Eliminar cuenta de email                        |

### Health Check

| Método | Ruta      | Descripción                    |
|--------|-----------|--------------------------------|
| `GET`  | `/status` | Verificar que el servidor corre|

---

## Formato de respuesta

Todas las respuestas siguen el mismo formato estandarizado vía `ResponseDTO`:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Operación exitosa",
  "data": { },
  "errors": []
}
```

### Respuesta paginada

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Registros obtenidos",
  "data": {
    "total_records": 50,
    "records": [ ]
  },
  "errors": []
}
```

### Respuesta de error

```json
{
  "success": false,
  "statusCode": 422,
  "message": "Error de validación",
  "data": null,
  "errors": [
    { "field": "email", "code": "INVALID_EMAIL", "message": "Email inválido" }
  ]
}
```

---

## Autenticación

El `authMiddleware` protege todas las rutas:

1. Extrae el token del header `Authorization: Bearer <token>`
2. Busca la sesión en la tabla de sesiones (MySQL)
3. Verifica que la sesión no haya expirado
4. Verifica que el usuario esté activo
5. Inyecta `userId` y `sessionId` en `request.user`

---

## Manejo de errores

Se usa `AppError` para lanzar errores controlados desde cualquier capa.  
El error handler global en `main.ts` los captura y los formatea con `ResponseDTO`.

| Código | Uso                                |
|--------|------------------------------------|
| 400    | Datos inválidos                    |
| 401    | Token ausente, inválido o expirado |
| 404    | Recurso no encontrado              |
| 409    | Conflicto (email duplicado)        |
| 422    | Error de validación                |
| 500    | Error interno del servidor         |

---

## Path Aliases

Definidos en `tsconfig.json`, resueltos en build por `tsc-alias`:

| Alias              | Ruta real              |
|--------------------|------------------------|
| `@domain/*`        | `src/domain/*`         |
| `@application/*`   | `src/application/*`    |
| `@infrastructure/*`| `src/infrastructure/*` |
| `@presentation/*`  | `src/presentation/*`   |
| `@shared/*`        | `src/shared/*`         |

---

## Scripts

```bash
# Desarrollo (usa .env.dev)
npm run dev

# Desarrollo local (usa .env.local)
npm run local

# Build para producción
npm run build

# Iniciar en producción
npm run start
```

---

## Variables de entorno

Archivo `.env.dev` / `.env.local` / `.env`:

| Variable   | Descripción                        |
|------------|------------------------------------|
| `PORT`     | Puerto del servidor (default 3000) |
| `DB_HOST`  | Host de la base de datos MySQL     |
| `DB_USER`  | Usuario de MySQL                   |
| `DB_PASS`  | Contraseña de MySQL                |
| `DB_NAME`  | Nombre de la base de datos         |

---

## Graceful Shutdown

El servidor se cierra correctamente con `SIGINT` (Ctrl+C) y `SIGTERM` (deploy):

1. Cierra el servidor Fastify
2. Cierra el pool de conexiones MySQL
3. Sale con código 0
