import type { LeadFormValues } from '../schemas/leadSchema';

/**
 * Bandera única de entorno para los Webhooks de n8n (POST alta y GET vista admin).
 * - `false`: Utiliza las URLs de TEST (`webhook-test`) para validación y desarrollo.
 * - `true`: Utiliza las URLs de PRODUCCIÓN (`webhook`) cuando se despliegue la aplicación.
 */
export const USE_PRODUCTION_WEBHOOK = true;

export const IS_PRODUCTION_WEBHOOK_ACTIVE =
  USE_PRODUCTION_WEBHOOK || import.meta.env.VITE_USE_PRODUCTION_WEBHOOK === 'true';

export const WEBHOOK_TEST_URL =
  import.meta.env.VITE_LEAD_WEBHOOK_TEST_URL ||
  'https://nicoriquelme97.app.n8n.cloud/webhook-test/formulario-leads';

export const WEBHOOK_PROD_URL =
  import.meta.env.VITE_LEAD_WEBHOOK_PROD_URL ||
  'https://matrix-hostel-troubleshooting-heroes.trycloudflare.com/webhook/formulario-leads';

export const WEBHOOK_URL: string =
  import.meta.env.VITE_LEAD_WEBHOOK_URL ||
  (IS_PRODUCTION_WEBHOOK_ACTIVE ? WEBHOOK_PROD_URL : WEBHOOK_TEST_URL);

export const GET_LEADS_WEBHOOK_TEST_URL =
  import.meta.env.VITE_GET_LEADS_WEBHOOK_TEST_URL ||
  'https://nicoriquelme97.app.n8n.cloud/webhook-test/leads-vista-admin';

export const GET_LEADS_WEBHOOK_PROD_URL =
  import.meta.env.VITE_GET_LEADS_WEBHOOK_PROD_URL ||
  'https://matrix-hostel-troubleshooting-heroes.trycloudflare.com/webhook/leads-vista-admin';

export const GET_LEADS_WEBHOOK_URL: string =
  import.meta.env.VITE_GET_LEADS_WEBHOOK_URL ||
  (IS_PRODUCTION_WEBHOOK_ACTIVE ? GET_LEADS_WEBHOOK_PROD_URL : GET_LEADS_WEBHOOK_TEST_URL);

export interface Lead {
  id: number;
  created_at: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company_name: string;
  company_size: string;
  industry: string;
  message: string;
  source: string;
  status: 'hot' | 'warm' | 'cold' | 'unqualified' | string;
  score: number;
}

export interface LeadWebhookPayload extends LeadFormValues {
  timestamp: string;
  source: 'landing-consultoria-ia';
}

export interface LeadSubmissionResult {
  simulated: boolean;
}

export async function submitLead(data: LeadFormValues): Promise<LeadSubmissionResult> {
  const payload: LeadWebhookPayload = {
    ...data,
    timestamp: new Date().toISOString(),
    source: 'landing-consultoria-ia',
  };

  if (!WEBHOOK_URL) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return { simulated: true };
  }

  let response: Response;
  try {
    response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(
      'No pudimos conectar con el servidor de recepción. Verifica tu conexión a internet e intenta nuevamente.'
    );
  }

  if (!response.ok) {
    if (response.status === 404 && !IS_PRODUCTION_WEBHOOK_ACTIVE) {
      throw new Error(
        'El webhook de prueba en n8n no está escuchando actualmente (HTTP 404). Activa "Listen for test event" / "Execute workflow" en n8n e intenta de nuevo.'
      );
    }

    throw new Error(
      `No se pudo registrar tu solicitud en este momento (código ${response.status}). Por favor intenta nuevamente en unos segundos.`
    );
  }

  return { simulated: false };
}

function normalizeLeadRecord(raw: Record<string, unknown>, fallbackIndex: number): Lead {
  const parsedScore = Number(raw.score ?? 0);

  return {
    id: typeof raw.id === 'number' ? raw.id : Number(raw.id) || fallbackIndex + 1,
    created_at: typeof raw.created_at === 'string' ? raw.created_at : '',
    first_name: typeof raw.first_name === 'string' ? raw.first_name : '',
    last_name: typeof raw.last_name === 'string' ? raw.last_name : '',
    email: typeof raw.email === 'string' ? raw.email : '',
    phone: typeof raw.phone === 'string' ? raw.phone : '',
    company_name: typeof raw.company_name === 'string' ? raw.company_name : '',
    company_size: typeof raw.company_size === 'string' ? raw.company_size : '',
    industry: typeof raw.industry === 'string' ? raw.industry : '',
    message: typeof raw.message === 'string' ? raw.message : '',
    source: typeof raw.source === 'string' ? raw.source : '',
    status:
      typeof raw.status === 'string' && raw.status.trim().length > 0
        ? raw.status.trim().toLowerCase()
        : 'unqualified',
    score: Number.isFinite(parsedScore) ? parsedScore : 0,
  };
}

export async function fetchLeads(): Promise<Lead[]> {
  let response: Response;
  try {
    response = await fetch(GET_LEADS_WEBHOOK_URL, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });
  } catch {
    throw new Error(
      'No se pudo conectar con el webhook de consulta de leads. Verifica tu conexión a internet o la disponibilidad de n8n.'
    );
  }

  if (!response.ok) {
    if (response.status === 404 && !IS_PRODUCTION_WEBHOOK_ACTIVE) {
      throw new Error(
        'El webhook GET de prueba (leads-vista-admin) no está escuchando en n8n (HTTP 404). Haz clic en "Execute workflow" / "Listen for test event" en n8n y presiona Actualizar.'
      );
    }

    throw new Error(
      `Error al consultar el listado de leads en n8n (código HTTP ${response.status}).`
    );
  }

  const rawText = await response.text();
  if (!rawText.trim()) {
    return [];
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    throw new Error('La respuesta recibida del webhook no tiene un formato JSON válido.');
  }

  const rawItems: unknown[] = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object'
      ? [parsed]
      : [];

  return rawItems
    .map((entry) => {
      if (entry && typeof entry === 'object' && 'json' in entry && typeof entry.json === 'object' && entry.json !== null) {
        return entry.json as Record<string, unknown>;
      }
      return entry as Record<string, unknown>;
    })
    .filter(
      (item) =>
        Boolean(item) &&
        typeof item === 'object' &&
        (item.id !== undefined || Boolean(item.email) || Boolean(item.first_name))
    )
    .map((item, idx) => normalizeLeadRecord(item, idx));
}
