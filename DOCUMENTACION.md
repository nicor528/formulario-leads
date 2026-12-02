# Documentación de Integración UI + n8n — Captura y Gestión de Leads B2B

**Proyecto:** Riquitech — Consultoría en IA Generativa & Automatización B2B  
**Fecha:** Noviembre 2026  

---

## 1. Herramienta usada para la UI
Para la construcción de la interfaz gráfica se utilizó **Google Antigravity** sobre un stack moderno orientado a rendimiento y conversión B2B:
- **Framework y Lenguaje:** React 19 + TypeScript + Vite 6.
- **Diseño y Estilos:** Tailwind CSS v4 (paleta corporativa oscura `#11212F` / `#182C3E` con acento de alto contraste `#F7C35A` y diseño *Mobile-First*).
- **Gestión de Formularios e Iconos:** `react-hook-form`, `zod` y `lucide-react`.
- **Despliegue y Hosting:** GitHub integrado con **Vercel**.

---

## 2. URL de la interfaz
- **Landing Page y Formulario de Captura:** [https://formulario-leads-alpha.vercel.app](https://formulario-leads-alpha.vercel.app)
- **Panel Administrativo de Leads y Métricas:** [https://formulario-leads-alpha.vercel.app/#/leads](https://formulario-leads-alpha.vercel.app/#/leads)
- **Repositorio de Código (GitHub):** [https://github.com/nicor528/formulario-leads](https://github.com/nicor528/formulario-leads)

---

## 3. Webhook conectado
La aplicación se comunica con **n8n Cloud** mediante dos flujos independientes (controlados desde `src/services/leadService.ts` con la bandera `USE_PRODUCTION_WEBHOOK`):

- **Webhook de Captura de Leads (`POST`):**
  - **Producción:** `https://matrix-hostel-troubleshooting-heroes.trycloudflare.com/webhook/formulario-leads`
  - **Test:** `https://nicoriquelme97.app.n8n.cloud/webhook-test/formulario-leads`
- **Webhook de Consulta y Vista Admin (`GET`):**
  - **Producción:** `https://matrix-hostel-troubleshooting-heroes.trycloudflare.com/webhook/leads-vista-admin`
  - **Test:** `https://nicoriquelme97.app.n8n.cloud/webhook-test/leads-vista-admin`

---

## 4. Tabla o base utilizada
Los registros procesados y calificados por el flujo de n8n se almacenan en una base de datos relacional (**PostgreSQL / Supabase**) dentro de la tabla **`leads`**.

**Esquema de la tabla `leads` consumido por el Panel:**
- `id` (`number`): Identificador único del registro.
- `created_at` (`string`): Fecha y hora de creación del lead.
- `first_name` / `last_name` (`string`): Nombre y apellido del contacto.
- `email` / `phone` (`string`): Datos de contacto corporativo.
- `company_name` / `company_size` / `industry` (`string`): Perfil de la organización.
- `message` (`string`): Necesidad o proceso a automatizar detallado por el prospecto.
- `source` (`string`): Canal de origen (`landing-consultoria-ia`).
- `status` (`string`): Clasificación automática del lead (`hot`, `warm`, `cold`, `unqualified`).
- `score` (`number`): Puntaje de calificación asignado por IA (`0` a `100`).

---

## 5. Campos enviados
Al completar el formulario de diagnóstico en la Landing Page, el cliente envía una petición `POST` (`Content-Type: application/json`) con el siguiente payload estructurado:

```json
{
  "nombre": "Martín",
  "apellido": "Echeverría",
  "email": "martin@empresa.com",
  "telefono": "+54 9 11 2345-6789",
  "empresa": "Grupo Industrial Sur",
  "industria": "Manufactura / Logística",
  "tamanio_empresa": "51 - 200 empleados",
  "mensaje": "Necesitamos automatizar la carga de órdenes de compra al ERP y el seguimiento de clientes.",
  "timestamp": "2026-11-30T14:30:00.000Z",
  "source": "landing-consultoria-ia"
}
```

---

## 6. Pruebas realizadas
1. **Validaciones Frontend (UX/CRO):** Verificación en tiempo real de los 8 campos obligatorios, formatos de correo electrónico, prefijos telefónicos internacionales y mínimo de 15 caracteres en el mensaje.
2. **Integración End-to-End en Modo Test:** Envío de solicitudes reales al endpoint `webhook-test` de n8n, verificando la correcta recepción del JSON, la ejecución del agente clasificador y el guardado en la tabla `leads`.
3. **Consulta de Datos y Métricas (`GET`):** Verificación de la vista `#/leads` comprobando el cálculo automático de indicadores (`Total Leads`, `Leads Hot`, `Score Promedio IA`, `Pipeline Accionable`), filtros combinados, buscador instantáneo y modal de detalle.
4. **Resiliencia y Estados de Interfaz:** Prueba de indicadores de carga (`spinner`), vista de confirmación personalizada tras el envío exitoso y mensajes claros ante errores de red o webhooks inactivos (`HTTP 404`).
5. **Compilación y Puesta en Producción:** Validación sin errores de tipos (`tsc -b && vite build`), publicación en GitHub y verificación funcional sobre el dominio productivo en Vercel conectado a los endpoints productivos de n8n.
