# Entornos

| Entorno | Para qué | Datos | Google OAuth | SRH |
|---|---|---|---|---|
| **Desarrollo** | Local | Sembrado determinista | Simulado (`AUTH_DEV_PROVIDER`) | Doble de prueba |
| **Prueba (CI)** | Pruebas automatizadas | Efímeros, recreados en cada ejecución | Simulado | Doble de prueba |
| **Preproducción** | Validación antes de publicar | Copia anonimizada de producción | Credenciales propias | Entorno de prueba de SRH |
| **Producción** | Uso real | Reales | Credenciales de producción | SRH real |

## Reglas

- El proveedor de identidad simulado **no arranca** si `NODE_ENV=production`. Es una comprobación en el arranque, no una convención.
- Preproducción nunca envía correo a direcciones reales: el correo saliente se captura.
- Los datos copiados a preproducción se anonimizan: nombres, correos y archivos subidos.
- Las credenciales de cada entorno son distintas y no se comparten jamás.
