import { Compass, Cpu, Rocket, Check } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface MethodologyStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  icon: LucideIcon;
}

const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01',
    title: 'Auditoría y Diagnóstico',
    subtitle: 'Semana 1 — Claridad financiera y técnica',
    description:
      'Relevamos tus procesos críticos, mapeamos fricciones operativas y cuantificamos el ahorro potencial en horas y costos antes de escribir código.',
    deliverables: [
      'Mapa de cuellos de botella priorizado por ROI',
      'Evaluación de integrabilidad de tu stack actual',
      'Hoja de ruta ejecutiva con tiempos cerrados',
    ],
    icon: Compass,
  },
  {
    number: '02',
    title: 'Arquitectura e Implementación',
    subtitle: 'Semanas 2 a 5 — Despliegue ágil sin fricción',
    description:
      'Construimos flujos automatizados robustos, conectamos APIs/Webhooks e integramos agentes de IA con pruebas exhaustivas en entornos controlados.',
    deliverables: [
      'Flujos autónomos y agentes IA en producción',
      'Manejo de errores, logs de auditoría y seguridad',
      'Integración limpia sin interrumpir al equipo',
    ],
    icon: Cpu,
  },
  {
    number: '03',
    title: 'Escalado y Soporte',
    subtitle: 'Continuo — Evolución y gobierno operativo',
    description:
      'Monitoreamos el rendimiento en tiempo real, capacitamos a tus referentes internos y expandimos la automatización hacia nuevas unidades de negocio.',
    deliverables: [
      'Monitoreo proactivo de ejecución 24/7',
      'Documentación técnica y capacitación a usuarios',
      'Optimización continua de prompts y flujos',
    ],
    icon: Rocket,
  },
];

export function Methodology() {
  return (
    <section
      id="metodologia"
      className="scroll-mt-20 border-t border-white/10 bg-[#182C3E]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold tracking-widest text-[#F7C35A] uppercase">
            Metodología de Trabajo
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            De diagnóstico a resultados medibles en menos de 90 días
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            Un proceso estructurado de consultoría e ingeniería pensado para directivos que buscan
            previsibilidad técnica, seguridad de datos y rápido retorno de inversión.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {METHODOLOGY_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#182C3E] p-7 shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F7C35A]/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center rounded-lg bg-[#F7C35A] px-3 py-1 font-display text-sm font-extrabold text-[#11212F]">
                      {step.number}. Paso
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11212F] text-[#F7C35A]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-white">
                    {step.number}. {step.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-[#F7C35A]">
                    {step.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">{step.description}</p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                  {step.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="flex items-start gap-2.5 text-xs font-medium text-[#CBD5E1] sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F7C35A]" />
                      <span>{deliverable}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
