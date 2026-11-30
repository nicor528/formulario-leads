# Riquitech — Landing Page B2B & Panel de Leads (IA + n8n)

Landing Page corporativa de alta conversión y panel ejecutivo de consulta de leads desarrollados para una consultora de **Inteligencia Artificial Generativa y Automatización de Procesos B2B**, integrados en tiempo real con **n8n**.

## Stack Tecnológico

- **Frontend:** React 19 + TypeScript + Vite
- **Estilos:** Tailwind CSS v4 (`@import "tailwindcss";` + `@theme`)
- **Validación:** React Hook Form + Zod
- **Iconografía:** Lucide React
- **Integración Backend:** Webhooks REST (`POST` y `GET`) en n8n Cloud

## Vistas Principales

1. **Landing Page B2B (`/`)**:
   - Hero orientado a ROI y escalabilidad operativa.
   - Comparativa de dolores operativos vs. arquitecturas autónomas.
   - Metodología en 3 etapas y casos de uso ejecutivos.
   - Formulario de captura de leads de 8 campos obligatorios con validación en tiempo real.
2. **Panel de Leads y Métricas (`/#/leads`)**:
   - KPIs comerciales (`Total Leads`, `Leads Hot`, `Score Promedio IA`, `Pipeline Accionable`).
   - Gráficos de distribución por calificación (`status`) e industrias principales.
   - Buscador instantáneo, filtros combinados y vista detallada de cada prospecto.

## Configuración de Entorno

En `src/services/leadService.ts` la constante `USE_PRODUCTION_WEBHOOK` alterna entre los endpoints `webhook-test` y `webhook` de n8n (actualmente en `true` para producción). También se pueden sobrescribir mediante variables de entorno (`.env.example`):

- `VITE_LEAD_WEBHOOK_URL` (`POST` alta de leads)
- `VITE_GET_LEADS_WEBHOOK_URL` (`GET` listado administrativo de leads)

## Scripts

```bash
npm install
npm run dev
npm run build
```
