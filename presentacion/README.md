# Capa de Presentación — Prueba Parcial 2

## 1. Descripción

Aplicación web desarrollada con **Angular 22** y **Angular Material**, que consume la API REST de la capa de negocio (`http://localhost:9000/api`). Implementa la gestión de los recursos **Administrador** (rol 0) y **Socio** (rol 4), con autenticación basada en tokens JWT y control de acceso por rol.

## 2. Alcance funcional

- **Autenticación:** inicio de sesión (`PATCH /api/auth/login`), renovación del token ante una respuesta `401` (`PATCH /api/auth/refresh`) y cierre de sesión (`PATCH /api/auth/logout/{idUsuario}`).
- **Interceptores:** incorporación del encabezado `Authorization: Bearer <token>` en las peticiones a la API, con excepción de las rutas `/api/auth`, y reintento de la petición original tras renovar el token.
- **Guardas de ruta:** control de acceso mediante `canActivate` según el campo `rol` del token. El Administrador accede a todos los recursos; los demás roles, únicamente al propio.
- **Gestión de registros (Administrador y Socio):** listado, filtrado por dos campos, creación, modificación y eliminación. Cada operación solicita confirmación previa y muestra un mensaje según el código de estado HTTP recibido.
- **Navegación:** menú con acceso a los seis recursos (Administrador, Persona, Alumno, Profesor, Socio y Doctor) y opción de cierre de sesión.

## 3. Estructura del proyecto

```text
presentacion/
├── Dockerfile                  # Construcción multi-stage (Node 24 con pnpm y nginx)
├── nginx.conf                  # Configuración de nginx con soporte para rutas de Angular
├── src/environments/
│   └── environment.ts          # URL base de la API
└── src/app/
    ├── components/             # login, admin, socio, persona, alumno, profesor, doctor y forms/
    └── shared/
        ├── helpers/            # auth.interceptor, refresh.interceptor, auth.guard y mensajes
        ├── models/             # interfaces.ts y roles.ts
        └── services/           # auth, token, base-crud, admin y socio
```

## 4. Despliegue con Docker

Desde la raíz del proyecto, donde se ubica el archivo `docker-compose.yml`, ejecute:

```bash
docker compose up -d --build
```

| Servicio | Dirección |
|---|---|
| Aplicación web | `http://localhost` |
| API de negocio | `http://localhost:9000/api` |

## 5. Acceso inicial

Para el primer ingreso se debe utilizar el usuario administrador predefinido:

- **Usuario:** `12345`
- **Contraseña:** `12345`