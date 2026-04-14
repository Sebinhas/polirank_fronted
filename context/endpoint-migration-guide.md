# Guia de Migracion de Endpoints - Backend Polirank

**Fecha**: 2026-03-31
**Motivo**: Los endpoints del backend se renombraron de espanol a ingles como parte de la reestructuracion del proyecto.

> **IMPORTANTE**: Los campos del body (request/response) NO cambiaron. Solo cambiaron las URLs.

---

## Tabla de Migracion

| Metodo | Endpoint Anterior | Endpoint Nuevo | Auth |
|--------|-------------------|----------------|------|
| POST | `/api/auth/register` | `/api/auth/register` | No |
| POST | `/api/auth/login` | `/api/auth/login` | No |
| GET | `/api/auth/me` | `/api/auth/me` | Si |
| PUT | `/api/auth/perfil` | `/api/auth/profile` | Si |
| GET | `/api/profesores/top` | `/api/professors/top` | No |
| GET | `/api/profesores` | `/api/professors` | No |
| GET | `/api/profesores/{id}` | `/api/professors/{id}` | No |
| POST | `/api/profesores` | `/api/professors` | Admin |
| GET | `/api/resenas/profesor/{id}` | `/api/reviews/professor/{id}` | No |
| POST | `/api/resenas` | `/api/reviews` | Si |
| PUT | `/api/resenas/{id}/reportar` | `/api/reviews/{id}/report` | Si |
| GET | `/api/admin/usuarios` | `/api/admin/users` | Admin |
| GET | `/api/admin/resenas-reportadas` | `/api/admin/reported-reviews` | Admin |
| DELETE | `/api/admin/resenas/{id}` | `/api/admin/reviews/{id}` | Admin |
| PUT | `/api/admin/usuarios/{id}/rol` | `/api/admin/users/{id}/role` | Admin |

---

## Detalle por Grupo

### Auth (`/api/auth`)

**Sin cambios:**
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

**Cambio:**
```
ANTES:  PUT /api/auth/perfil
AHORA:  PUT /api/auth/profile
```

---

### Profesores → Professors (`/api/professors`)

```
ANTES:  GET /api/profesores/top
AHORA:  GET /api/professors/top

ANTES:  GET /api/profesores
AHORA:  GET /api/professors

ANTES:  GET /api/profesores/{id}
AHORA:  GET /api/professors/{id}

ANTES:  POST /api/profesores
AHORA:  POST /api/professors
```

**Query params sin cambios:** `?busqueda=texto` sigue igual en `GET /api/professors`.

---

### Resenas → Reviews (`/api/reviews`)

```
ANTES:  GET /api/resenas/profesor/{id}
AHORA:  GET /api/reviews/professor/{id}

ANTES:  POST /api/resenas
AHORA:  POST /api/reviews

ANTES:  PUT /api/resenas/{id}/reportar
AHORA:  PUT /api/reviews/{id}/report
```

---

### Admin (`/api/admin`)

```
ANTES:  GET /api/admin/usuarios
AHORA:  GET /api/admin/users

ANTES:  GET /api/admin/resenas-reportadas
AHORA:  GET /api/admin/reported-reviews

ANTES:  DELETE /api/admin/resenas/{id}
AHORA:  DELETE /api/admin/reviews/{id}

ANTES:  PUT /api/admin/usuarios/{id}/rol
AHORA:  PUT /api/admin/users/{id}/role
```

**Cambio adicional en `/role`:** Antes recibia `nuevo_rol` como query parameter. Ahora lo recibe en el body:
```json
// ANTES: PUT /api/admin/usuarios/{id}/rol?nuevo_rol=admin

// AHORA: PUT /api/admin/users/{id}/role
// Body:
{
  "nuevo_rol": "admin"
}
```

---

## Buscar y Reemplazar en Frontend

Si el frontend usa una constante o archivo de configuracion de API, estos son los reemplazos directos:

```
/auth/perfil            →  /auth/profile
/profesores/top         →  /professors/top
/profesores             →  /professors
/resenas/profesor/      →  /reviews/professor/
/resenas                →  /reviews
/resenas/               →  /reviews/
/reportar               →  /report
/admin/usuarios         →  /admin/users
/admin/resenas-reportadas  →  /admin/reported-reviews
/admin/resenas/         →  /admin/reviews/
/admin/usuarios/        →  /admin/users/
/rol                    →  /role
```

---

## Campos del Body (sin cambios)

Los nombres de los campos en request y response siguen en espanol. No se requieren cambios en el manejo de datos:

- `nombre`, `email`, `password`, `semestre`, `carrera`, `foto_url`
- `materia_principal`, `facultad`, `promedio_calificacion`, `total_resenas`
- `calificacion`, `comentario`, `tags`, `reportado`, `profesor_id`, `usuario_id`
- `nuevo_rol` (ahora en body en vez de query param para `/role`)
