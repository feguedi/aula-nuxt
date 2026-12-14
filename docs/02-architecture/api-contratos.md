# Diseño de la API

La interfaz consume **la misma API** que se publicará a terceros. No hay endpoints privilegiados para la interfaz propia: si una pantalla puede hacer algo, se puede hacer por API con los mismos permisos.

## Forma

- REST sobre HTTP, JSON. Base: `/api/v1`.
- Recursos en plural y en inglés: `/api/v1/courses/{courseId}/sections`.
- Rutas de módulo bajo su espacio: `/api/v1/mod/assign/...`.
- Verbos HTTP con su semántica habitual; `PATCH` para actualización parcial.
- Especificación **OpenAPI generada desde los esquemas de validación**, nunca escrita a mano.

## Autorización

Cada ruta declara, junto a su esquema de entrada, qué capacidad exige y sobre qué contexto. El esqueleto comprueba que **toda** ruta lo declara: una ruta sin declaración no arranca. Esto convierte el olvido de una comprobación en un fallo de arranque, no en un agujero.

```ts
export default defineApiRoute({
  method: 'POST',
  path: '/courses/:courseId/sections',
  input: z.object({ name: z.string().min(1).max(255) }),
  context: ({ params }) => courseContext(params.courseId),
  capability: 'moodle/course:update',
  handler: async ({ input, context, user }) => { /* … */ },
})
```

La comprobación real vive en el servicio; la declaración de la ruta es una segunda barrera y, sobre todo, documentación ejecutable.

## Errores

Respuesta uniforme:

```json
{
  "error": {
    "code": "capability_required",
    "message": "No tienes permiso para editar este curso.",
    "details": { "capability": "moodle/course:update", "contextId": 2211 },
    "requestId": "01JF…"
  }
}
```

| Código HTTP | Cuándo |
|---|---|
| 400 | Entrada inválida según el esquema |
| 401 | Sin sesión |
| 403 | Con sesión, sin capacidad |
| 404 | No existe, o existe y no se puede revelar |
| 409 | Conflicto de estado (nombre corto duplicado, entrega ya calificada) |
| 422 | Entrada válida pero regla de negocio incumplida |
| 429 | Límite de frecuencia |
| 500 | Error no previsto; se registra con `requestId` y no se expone el detalle |

**Regla:** nunca se distingue “no existe” de “no tienes permiso” cuando revelar la diferencia filtra información.

## Paginación

Por cursor, no por desplazamiento, en toda colección que pueda crecer:

```
GET /api/v1/courses?limit=50&cursor=eyJpZCI6MTIzfQ
→ { "data": [...], "nextCursor": "…", "hasMore": true }
```

## Otras reglas

- **Idempotencia:** las operaciones de creación sensibles admiten `Idempotency-Key`.
- **Concurrencia:** las actualizaciones que pueden colisionar usan `If-Match` con `ETag`.
- **CSRF:** toda mutación desde la sesión de navegador exige token anti-CSRF; las llamadas con token de API no lo necesitan.
- **Límite de frecuencia:** por persona y por dirección, más estricto en acceso, subida y autoinscripción.
- **Versionado:** `/v1` cambia solo ante rupturas; lo demás es aditivo.
