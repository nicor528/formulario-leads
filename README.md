# Riquitech — Landing Page B2B & Panel de Leads (IA + n8n)

Aplicación web corporativa enfocada en conversión B2B (CRO) y monitoreo comercial para una consultora de **Inteligencia Artificial Generativa y Automatización de Procesos**, conectada de punta a punta con **n8n Cloud**.

---

## Resumen de Documentación Técnica

### 1. Herramienta usada para la UI
- **Desarrollo asistido:** Google Antigravity.
- **Stack Frontend:** React 19, TypeScript, Vite 6 y Tailwind CSS v4 (`@import "tailwindcss";` + `@theme`).
- **Librerías complementarias:** `react-hook-form` + `zod` (validación reactiva de esquemas) y `lucide-react` (iconografía).
- **Hosting y CI/CD:** GitHub + Vercel.

### 2. URL de la interfaz
- **Landing Page Pública (Formulario):** [https://formulario-leads-alpha.vercel.app](https://formulario-leads-alpha.vercel.app)
- **Panel de Consulta de Leads y Métricas:** [https://formulario-leads-alpha.vercel.app/#/leads](https://formulario-leads-alpha.vercel.app/#/leads)
- **Repositorio en GitHub:** [https://github.com/nicor528/formulario-leads](https://github.com/nicor528/formulario-leads)

### 3. Webhooks conectados (n8n Cloud)
Configurados en `src/services/leadService.ts` mediante la bandera `USE_PRODUCTION_WEBHOOK = true`:
- **Alta de Leads (`POST` — Producción):** `https://matrix-hostel-troubleshooting-heroes.trycloudflare.com/webhook/formulario-leads`
- **Consulta de Leads (`GET` — Producción):** `https://matrix-hostel-troubleshooting-heroes.trycloudflare.com/webhook/leads-vista-admin`
- *(Endpoints de prueba soportados: `/webhook-test/formulario-leads` y `/webhook-test/leads-vista-admin`).*

### 4. Tabla o base utilizada
- **Base de datos:** PostgreSQL / Supabase gestionada desde el flujo de n8n.
- **Tabla utilizada:** `leads`
- **Estructura de columnas almacenadas y consultadas:**
  `id`, `created_at`, `first_name`, `last_name`, `email`, `phone`, `company_name`, `company_size`, `industry`, `message`, `source`, `status` (`hot` | `warm` | `cold` | `unqualified`), `score` (`0–100`).

### 5. Campos enviados (Payload JSON `POST`)
El formulario valida y envía los siguientes campos obligatorios en formato JSON:

| Campo | Tipo | Regla de Validación |
| :--- | :--- | :--- |
| `nombre` | `string` | Obligatorio, mínimo 2 caracteres |
| `apellido` | `string` | Obligatorio, mínimo 2 caracteres |
| `email` | `string` | Obligatorio, formato de email corporativo válido |
| `telefono` | `string` | Obligatorio, teléfono con soporte de código de país (`+54...`) |
| `empresa` | `string` | Obligatorio, mínimo 2 caracteres |
| `industria` | `string` | Obligatorio, selección de vertical B2B |
| `tamanio_empresa` | `string` | Obligatorio, rango de cantidad de empleados |
| `mensaje` | `string` | Obligatorio, mínimo 15 caracteres describiendo la necesidad |
| `timestamp` | `string` | Generado automáticamente en formato ISO 8601 |
| `source` | `string` | Constante de trazabilidad: `"landing-consultoria-ia"` |

### 6. Pruebas realizadas
1. **Validación de interfaz en tiempo real:** Comprobación de reglas por campo (campos vacíos, formato de correo/teléfono y longitud mínima de mensaje) y mensajes descriptivos de error.
2. **Prueba de envío en entorno Test (`webhook-test`):** Envío `POST` desde entorno local hacia n8n verificando recepción del JSON, calificación con IA (`status` y `score`) e inserción en la tabla `leads`.
3. **Prueba de lectura en Panel de Leads (`GET`):** Consulta al endpoint administrativo validando renderizado de tabla/tarjetas, KPIs dinámicos, filtros por estado/industria y modal de detalle.
4. **Control de estados de red:** Verificación del estado de carga (`Enviando solicitud...`), confirmación personalizada con el nombre del usuario y alertas ante errores HTTP (ej. `404` cuando un webhook de test no está en escucha).
5. **Build y despliegue productivo:** Verificación estática con TypeScript (`tsc -b`), empaquetado con Vite (`vite build`) y validación online en Vercel apuntando a los webhooks productivos.

---

## Ejecución Local

```bash
npm install
npm run dev
npm run build
```
