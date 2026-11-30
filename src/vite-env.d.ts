/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_USE_PRODUCTION_WEBHOOK?: string;
  readonly VITE_LEAD_WEBHOOK_URL?: string;
  readonly VITE_LEAD_WEBHOOK_TEST_URL?: string;
  readonly VITE_LEAD_WEBHOOK_PROD_URL?: string;
  readonly VITE_GET_LEADS_WEBHOOK_URL?: string;
  readonly VITE_GET_LEADS_WEBHOOK_TEST_URL?: string;
  readonly VITE_GET_LEADS_WEBHOOK_PROD_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
