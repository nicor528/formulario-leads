import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Sparkles,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[460px] w-[900px] rounded-full bg-[#F7C35A]/[0.07] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F7C35A]/30 bg-[#182C3E] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#F7C35A] sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>{SITE_CONFIG.heroBadge}</span>
            </div>

            <h1 className="mt-6 text-3xl leading-[1.15] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              Reduce costos operativos y escala tu operación{' '}
              <span className="text-[#F7C35A]">sin aumentar tu plantilla</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              Diseñamos e integramos flujos autónomos end-to-end, agentes de IA entrenados con el
              conocimiento de tu negocio y orquestación en tiempo real entre tu CRM, ERP y canales
              comerciales para transformar cuellos de botella en rentabilidad directa.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={`#${SITE_CONFIG.contactSectionId}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F7C35A] px-7 py-4 text-base font-bold text-[#11212F] shadow-lg shadow-[#F7C35A]/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAD078] focus:ring-2 focus:ring-[#F7C35A]/50 focus:outline-none"
              >
                <span>Solicitar Diagnóstico Gratuito</span>
                <ArrowRight className="h-5 w-5 stroke-[2.25]" />
              </a>

              <a
                href="#soluciones"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#182C3E]/80 px-6 py-4 text-base font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-[#182C3E]"
              >
                Explorar Arquitecturas
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#CBD5E1]/90 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#F7C35A]" />
                Implementación sin frenar tu operación
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#F7C35A]" />
                Arquitectura sobre tus propias herramientas
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#182C3E] p-6 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#F7C35A] uppercase">
                    Pipeline Autónomo en Producción
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Orquestación Operativa B2B
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Activo 24/7
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#11212F]/70 p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7C35A]/15 text-[#F7C35A]">
                    <Workflow className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white">1. Captura &amp; Webhook API</p>
                      <span className="text-[11px] font-medium text-[#CBD5E1]/75">120 ms</span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#CBD5E1]">
                      Recepción unificada desde formularios, WhatsApp, email y ERP.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-[#F7C35A]/30 bg-[#11212F]/90 p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7C35A] text-[#11212F]">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white">
                        2. Agente IA Contextual (RAG)
                      </p>
                      <span className="rounded bg-[#F7C35A]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#F7C35A]">
                        LLM + Reglas
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#CBD5E1]">
                      Clasifica intención, valida reglas de negocio y extrae datos estructurados.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#11212F]/70 p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7C35A]/15 text-[#F7C35A]">
                    <Database className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-white">
                        3. Sincronización CRM &amp; Alertas
                      </p>
                      <span className="text-[11px] font-medium text-emerald-300">100% Trazable</span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#CBD5E1]">
                      Actualización automática de registros, asignación comercial y métricas en vivo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-[#11212F]/50 px-4 py-3">
                <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                  <TrendingUp className="h-4 w-4 text-[#F7C35A]" />
                  <span>Ahorro promedio documentado por área:</span>
                </div>
                <span className="text-sm font-bold text-[#F7C35A]">+120 hs / mes</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {SITE_CONFIG.heroMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-white/10 bg-[#182C3E] p-6 transition-colors duration-200 hover:border-[#F7C35A]/30"
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-[#F7C35A] sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 text-base font-semibold text-white">{metric.label}</p>
              <p className="mt-1 text-sm text-[#CBD5E1]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
