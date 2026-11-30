import { ArrowUpRight, FileSpreadsheet, Headset, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface UseCaseCard {
  area: string;
  title: string;
  description: string;
  metric: string;
  stack: string[];
  icon: LucideIcon;
}

const USE_CASES: UseCaseCard[] = [
  {
    area: 'Comercial & Revenue Ops',
    title: 'Calificación, Scoring y Enrutamiento Autónomo de Leads',
    description:
      'Captura prospectos desde formularios web, LinkedIn o WhatsApp, enriquece el perfil corporativo con IA, asigna al ejecutivo ideal en tu CRM y dispara seguimiento personalizado en segundos.',
    metric: '3.2x mayor tasa de contacto efectivo',
    stack: ['Webhooks', 'n8n', 'CRM API', 'Agentes IA', 'WhatsApp API'],
    icon: Users,
  },
  {
    area: 'Finanzas & Administración',
    title: 'Procesamiento Inteligente de Facturas y Conciliación ERP',
    description:
      'Lectura automática de comprobantes PDF/imagen mediante visión e IA generativa, validación contra órdenes de compra, carga directa al sistema contable y alertas de discrepancias.',
    metric: '-85% tiempo administrativo mensual',
    stack: ['OCR + LLM', 'ERP / SQL', 'Google Workspace', 'Slack / Email'],
    icon: FileSpreadsheet,
  },
  {
    area: 'Operaciones & Postventa',
    title: 'Asistentes Corporativos RAG Conectados a Sistemas Internos',
    description:
      'Agentes conversacionales capaces de consultar inventario, estado de envíos, pólizas o manuales técnicos propios para resolver tickets de nivel 1 y 2 sin demoras.',
    metric: '74% de consultas resueltas sin escalado',
    stack: ['Base Vectorial', 'OpenAI / Claude', 'REST APIs', 'Helpdesk'],
    icon: Headset,
  },
];

export function UseCases() {
  return (
    <section id="casos-de-uso" className="scroll-mt-20 border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-widest text-[#F7C35A] uppercase">
              Casos de Uso Reales
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Arquitecturas de alto impacto listas para tu industria
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              Implementamos soluciones modulares donde el impacto en margen operativo y velocidad de
              respuesta es inmediato.
            </p>
          </div>

          <a
            href={`#${SITE_CONFIG.contactSectionId}`}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-white/15 bg-[#182C3E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#F7C35A]/50 hover:text-[#F7C35A] lg:self-auto"
          >
            <span>Evaluar mi caso específico</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {USE_CASES.map((useCase) => {
            const Icon = useCase.icon;
            return (
              <article
                key={useCase.title}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#182C3E] p-7 transition-colors duration-200 hover:border-[#F7C35A]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wider text-[#F7C35A] uppercase">
                      {useCase.area}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#11212F] text-[#F7C35A]">
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg leading-snug font-bold text-white">
                    {useCase.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {useCase.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm font-bold text-[#F7C35A]">{useCase.metric}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {useCase.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-[#11212F]/80 px-2.5 py-1 text-[11px] font-medium text-[#CBD5E1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
