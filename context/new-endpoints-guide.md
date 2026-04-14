# Guia de Nuevos Endpoints - Modulo de Resenas v2

**Fecha**: 2026-04-01

Esta guia documenta los endpoints nuevos y modificados del modulo de resenas. Incluye exactamente que enviar, que esperar de respuesta y las reglas de negocio de cada uno.

**Base URL**: `{API_URL}/api`
**Autenticacion**: Header `Authorization: Bearer {token}` (donde se indique)

---

## Indice

1. [Editar resena propia](#1-editar-resena-propia)
2. [Eliminar resena propia](#2-eliminar-resena-propia)
3. [Reportar resena (modificado)](#3-reportar-resena-modificado)
4. [Admin: Listar resenas reportadas (modificado)](#4-admin-listar-resenas-reportadas-modificado)
5. [Admin: Aprobar reporte](#5-admin-aprobar-reporte)
6. [Admin: Descartar reporte](#6-admin-descartar-reporte)

---

## 1. Editar resena propia

Permite al autor de una resena modificar su calificacion, comentario o tags. Solo el usuario que escribio la resena puede editarla.

**Endpoint**: `PUT /api/reviews/{review_id}`
**Auth**: Requerida (usuario autenticado)

### Request

```
PUT /api/reviews/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json
```

**Body** (todos los campos son opcionales, enviar solo los que se quieren cambiar):

```json
{
  "calificacion": 4,
  "comentario": "Actualice mi opinion: muy buen profesor",
  "tags": ["Explica Claro", "Puntual"]
}
```

| Campo | Tipo | Requerido | Validacion |
|-------|------|-----------|------------|
| `calificacion` | int | No | Entre 1 y 5 |
| `comentario` | string | No | Maximo 2000 caracteres |
| `tags` | string[] | No | Maximo 10 tags |

### Response exitosa (200)

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "profesor_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
  "usuario_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "calificacion": 4,
  "comentario": "Actualice mi opinion: muy buen profesor",
  "tags": ["Explica Claro", "Puntual"],
  "reportado": false,
  "created_at": "2026-03-15T10:30:00",
  "usuario_nombre": "Juan Perez"
}
```

### Errores posibles

| Codigo | Cuando |
|--------|--------|
| 401 | No se envio token o token invalido |
| 403 | El usuario no es el autor de la resena |
| 404 | La resena no existe |

### Notas de implementacion para frontend

- Si solo se cambia el comentario, enviar solo `{"comentario": "nuevo texto"}`. No es necesario enviar todos los campos.
- Si se cambia la calificacion, el promedio del profesor se recalcula automaticamente.
- La fecha `created_at` NO cambia al editar.

---

## 2. Eliminar resena propia

Permite al autor eliminar su propia resena. No genera strike ni penalizacion (a diferencia de cuando un admin elimina por reporte).

**Endpoint**: `DELETE /api/reviews/{review_id}`
**Auth**: Requerida (usuario autenticado)

### Request

```
DELETE /api/reviews/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Body**: No se envia body.

### Response exitosa (200)

```json
{
  "mensaje": "Resena eliminada correctamente"
}
```

### Errores posibles

| Codigo | Cuando |
|--------|--------|
| 401 | No se envio token o token invalido |
| 403 | El usuario no es el autor de la resena |
| 404 | La resena no existe |

### Notas de implementacion para frontend

- El promedio del profesor se recalcula automaticamente al eliminar.
- Despues de eliminar, el usuario puede volver a crear una resena para ese mismo profesor.
- Agregar un dialogo de confirmacion antes de llamar este endpoint.

---

## 3. Reportar resena (modificado)

Ahora se requiere un motivo obligatorio para reportar. Se impide reportar la propia resena y reportar la misma resena dos veces.

**Endpoint**: `POST /api/reviews/{review_id}/report`
**Auth**: Requerida (usuario autenticado)

> **CAMBIO**: Antes era `PUT /api/reviews/{review_id}/report` sin body. Ahora es `POST` con body obligatorio.

### Request

```
POST /api/reviews/550e8400-e29b-41d4-a716-446655440000/report
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json
```

**Body** (obligatorio):

```json
{
  "motivo": "Esta resena contiene lenguaje ofensivo hacia el profesor"
}
```

| Campo | Tipo | Requerido | Validacion |
|-------|------|-----------|------------|
| `motivo` | string | Si | Minimo 10 caracteres, maximo 500 |

### Response exitosa (200)

```json
{
  "id": "d290f1ee-6c54-4b01-90e6-d701748f0851",
  "resena_id": "550e8400-e29b-41d4-a716-446655440000",
  "usuario_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "motivo": "Esta resena contiene lenguaje ofensivo hacia el profesor",
  "created_at": "2026-04-01T14:30:00",
  "usuario_nombre": "Maria Lopez"
}
```

### Errores posibles

| Codigo | Mensaje | Cuando |
|--------|---------|--------|
| 400 | "No puedes reportar tu propia resena" | El usuario intenta reportar su propia resena |
| 400 | "Ya has reportado esta resena" | El usuario ya reporto esta resena antes |
| 401 | "No autenticado" | Sin token |
| 404 | "Resena no encontrada" | ID invalido |
| 422 | Validation error | Motivo muy corto (< 10 chars) o muy largo (> 500 chars) |

### Notas de implementacion para frontend

- Mostrar un formulario/modal pidiendo el motivo del reporte (minimo 10 caracteres).
- No mostrar el boton de reportar en las resenas propias del usuario.
- Si el usuario ya reporto esa resena, mostrar estado "Ya reportada" o deshabilitar el boton.
- Sugerencia de motivos predefinidos (opcional): "Contenido ofensivo", "Informacion falsa", "Spam", "Otro" (con campo libre).

---

## 4. Admin: Listar resenas reportadas (modificado)

Ahora incluye la cantidad de reportes y los detalles de cada reporte (quien reporto y por que motivo).

**Endpoint**: `GET /api/admin/reported-reviews`
**Auth**: Requerida (solo admin)

### Request

```
GET /api/admin/reported-reviews
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

### Response exitosa (200)

```json
[
  {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "profesor_id": "7c9e6679-7425-40de-944b-e07fc1f90ae7",
    "usuario_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "calificacion": 1,
    "comentario": "Texto de la resena reportada",
    "tags": ["Duro con las Notas"],
    "reportado": true,
    "created_at": "2026-03-15T10:30:00",
    "usuario_nombre": "Juan Perez",
    "total_reportes": 3,
    "reportes": [
      {
        "id": "d290f1ee-6c54-4b01-90e6-d701748f0851",
        "resena_id": "550e8400-e29b-41d4-a716-446655440000",
        "usuario_id": "b2c3d4e5-f6a7-8901-bcde-f12345678901",
        "motivo": "Contenido ofensivo hacia el profesor",
        "created_at": "2026-03-20T08:15:00",
        "usuario_nombre": "Maria Lopez"
      },
      {
        "id": "e3f4a5b6-c7d8-9012-efab-234567890123",
        "resena_id": "550e8400-e29b-41d4-a716-446655440000",
        "usuario_id": "c3d4e5f6-a7b8-0123-cdef-345678901234",
        "motivo": "Informacion falsa sobre el profesor",
        "created_at": "2026-03-21T16:45:00",
        "usuario_nombre": "Carlos Rodriguez"
      },
      {
        "id": "f4a5b6c7-d8e9-0123-abcd-456789012345",
        "resena_id": "550e8400-e29b-41d4-a716-446655440000",
        "usuario_id": "d4e5f6a7-b8c9-1234-defa-567890123456",
        "motivo": "Spam repetitivo",
        "created_at": "2026-03-22T11:00:00",
        "usuario_nombre": "Ana Martinez"
      }
    ]
  }
]
```

### Campos nuevos en la respuesta

| Campo | Tipo | Descripcion |
|-------|------|-------------|
| `total_reportes` | int | Cantidad de usuarios distintos que reportaron esta resena |
| `reportes` | array | Lista detallada de cada reporte con motivo y quien lo hizo |

### Notas de implementacion para frontend (panel admin)

- Mostrar `total_reportes` como badge o contador junto a cada resena reportada.
- Expandir/colapsar la lista de motivos para que el admin lea por que se reporto.
- Cada resena reportada debe tener 2 botones de accion: "Aprobar" y "Descartar" (ver endpoints 5 y 6).
- Ordenar por `total_reportes` descendente puede ayudar a priorizar las mas reportadas.

---

## 5. Admin: Aprobar reporte

El admin determina que la resena viola las reglas. La resena se elimina, el autor recibe un strike, y todos los reportes asociados se limpian. Con 3 strikes el usuario se banea automaticamente.

**Endpoint**: `POST /api/admin/reviews/{review_id}/approve`
**Auth**: Requerida (solo admin)

> **REEMPLAZA**: El anterior `DELETE /api/admin/reviews/{review_id}` ya no existe.

### Request

```
POST /api/admin/reviews/550e8400-e29b-41d4-a716-446655440000/approve
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Body**: No se envia body.

### Response exitosa (200)

```json
{
  "mensaje": "Reporte aprobado: resena eliminada y strike aplicado al autor"
}
```

### Errores posibles

| Codigo | Cuando |
|--------|--------|
| 401 | Sin token |
| 403 | No es admin |
| 404 | La resena no existe |

### Que pasa internamente

1. Se incrementa `strikes` del autor de la resena en +1
2. Si `strikes >= 3`, el campo `baneado` del autor pasa a `true`
3. Se eliminan todos los reportes asociados a esa resena
4. Se elimina la resena
5. Se recalcula el promedio y total de resenas del profesor

### Notas de implementacion para frontend

- Agregar dialogo de confirmacion: "Esto eliminara la resena y dara un strike al autor. Continuar?"
- Despues de aprobar, quitar la resena de la lista de reportadas.
- Opcionalmente mostrar un toast/notificacion con el resultado.

---

## 6. Admin: Descartar reporte

El admin determina que la resena es legitima y los reportes no tienen fundamento. La resena permanece publicada, se quita la marca de "reportada" y se eliminan los reportes. No hay penalizacion para nadie.

**Endpoint**: `POST /api/admin/reviews/{review_id}/dismiss`
**Auth**: Requerida (solo admin)

### Request

```
POST /api/admin/reviews/550e8400-e29b-41d4-a716-446655440000/dismiss
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Body**: No se envia body.

### Response exitosa (200)

```json
{
  "mensaje": "Reportes descartados: la resena permanece sin penalizacion"
}
```

### Errores posibles

| Codigo | Cuando |
|--------|--------|
| 401 | Sin token |
| 403 | No es admin |
| 404 | La resena no existe |

### Que pasa internamente

1. Se eliminan todos los reportes asociados a esa resena
2. El campo `reportado` de la resena vuelve a `false`
3. No hay strikes ni penalizaciones
4. La resena sigue visible normalmente

### Notas de implementacion para frontend

- Despues de descartar, quitar la resena de la lista de reportadas.
- Opcionalmente mostrar confirmacion: "La resena permanecera publicada. Descartar reportes?"

---

## Resumen rapido de cambios para buscar y reemplazar

### Endpoints que cambiaron

```
ANTES:  PUT  /api/reviews/{id}/report          (sin body)
AHORA:  POST /api/reviews/{id}/report          (body: {"motivo": "..."})

ANTES:  DELETE /api/admin/reviews/{id}          (eliminar resena)
AHORA:  POST   /api/admin/reviews/{id}/approve  (aprobar reporte)
NUEVO:  POST   /api/admin/reviews/{id}/dismiss  (descartar reporte)
```

### Endpoints nuevos

```
PUT    /api/reviews/{id}           (editar resena propia)
DELETE /api/reviews/{id}           (eliminar resena propia)
```

### Campos nuevos en respuestas

- `GET /api/admin/reported-reviews` ahora incluye `total_reportes` (int) y `reportes` (array de objetos con `id`, `resena_id`, `usuario_id`, `motivo`, `created_at`, `usuario_nombre`)
