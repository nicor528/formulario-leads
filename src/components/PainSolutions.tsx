import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  BotMessageSquare,
  CheckCircle2,
  GitMerge,
  Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface PainSolutionItem {
  icon: LucideIcon;
  category: string;
  painTitle: string;
  painDescription: string;
  solutionTitle: string;
  solutionDescription: string;
  impactBadge: string;
}

const PAIN_SOLUTION_ITEMS: PainSolutionItem[] = [
  {
    icon: Zap,
    category: 'Eficiencia Operativa',
    painTitle: 'Procesos manuales y cuellos de botella',
    painDescription:
      'Equipos calificados invirtiendo horas diarias en copiar datos en planillas, validar documentos a mano y perseguir aprobaciones internas.',
    solutionTitle: 'Flujos automatizados end-to-end',
    solutionDescription:
      'Ejecución autónoma de reglas de negocio, validaciones y notificaciones con trazabilidad completa y cero intervención repetitiva.',
    impactBadge: 'Hasta 70% menos carga manual',
  },
  {
    icon: GitMerge,
    category: 'Ecosistema Conectado',
    painTitle: 'Datos aislados entre herramientas',
    painDescription:
      'Información fragmentada entre CRM, ERP, sistemas contables, correos y mensajería que genera reprocesos y pérdida de contexto.',
    solutionTitle: 'Orquestación inteligente vía APIs y Webhooks',
    solutionDescription:
      'Sincronización bidireccional en tiempo real para que cada evento comercial u operativo actualice todo tu stack automáticamente.',
    impactBadge: 'Fuente única de verdad',
  },
  {
    icon: BotMessageSquare,
    category: 'Velocidad Comercial y Soporte',
    painTitle: 'Atención lenta a clientes y leads calificados',
    painDescription:
      'Demoras de horas en responder consultas clave o cotizaciones fuera de horario que enfrían oportunidades B2B de alto ticket.',
    solutionTitle: 'Agentes conversacionales con IA y datos propios',
    solutionDescription:
      'Asistentes entrenados sobre tu catálogo, políticas e historial (RAG) que responden, califican y agendan reuniones 24/7 con criterio ejecutivo.',
    impactBadge: 'Respuesta en < 60 segundos',
  },
  {
    icon: BarChart3,
    category: 'Gobierno y Escalabilidad',
    painTitle: 'Crecimiento frenado por falta de visibilidad',
    painDescription:
      'Reportes armados manualmente a fin de mes que impiden detectar desvíos operativos a tiempo o escalar el volumen sin sumar estructura.',
    solutionTitle: 'Tableros ejecutivos y alertas proactivas',
    solutionDescription:
      'Consolidación automática de KPIs financieros y operativos con alertas inteligentes ante anomalías o cuellos de botella.',
    impactBadge: 'Visibilidad ejecutiva diaria',
  },
];

export function PainSolutions() {
  return (
    <section id="soluciones" className="scroll-mt-20 border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold tracking-widest text-[#F7C35A] uppercase">
            Diagnóstico Operativo
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Transformamos fricción operativa en ventaja competitiva medible
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Reemplazamos tareas manuales propensas a error por arquitecturas resilientes de
            automatización e Inteligencia Artificial adaptadas a tus procesos actuales.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PAIN_SOLUTION_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.painTitle}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#182C3E] p-6 transition-all duration-200 hover:border-[#F7C35A]/35 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7C35A]/15 text-[#F7C35A]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                        {item.category}
                      </span>
                    </div>
                    <span className="rounded-full border border-[#F7C35A]/30 bg-[#F7C35A]/10 px-3 py-1 text-xs font-semibold text-[#F7C35A]">
                      {item.impactBadge}
                    </span>
                  </div>

                  <div className="mt-6 rounded-xl border border-white/10 bg-[#11212F]/65 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
                      <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                      <span>Escenario tradicional</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-white">{item.painTitle}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                      {item.painDescription}
                    </p>
                  </div>

                  <div className="my-3 flex justify-center">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#F7C35A]/30 bg-[#11212F] text-[#F7C35A]">
                      <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#F7C35A]/30 bg-[#11212F]/95 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F7C35A]">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>Solución implementada</span>
                    </div>
                    <h4 className="mt-1.5 text-base font-bold text-white">{item.solutionTitle}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                      {item.solutionDescription}
                    </p>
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
