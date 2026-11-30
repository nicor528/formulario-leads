import { Clock, FileCheck2, ShieldCheck, TrendingUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LeadForm } from './LeadForm';

const DIAGNOSTIC_BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Identificación de Quick Wins y ROI',
    description:
      'Detectamos los 2 o 3 procesos con mayor retorno financiero inmediato para recuperar la inversión en semanas.',
  },
  {
    icon: FileCheck2,
    title: 'Propuesta de Arquitectura a Medida',
    description:
      'Recibes un esquema técnico claro de integraciones, agentes IA y herramientas compatibles con tu infraestructura.',
  },
  {
    icon: ShieldCheck,
    title: 'Confidencialidad y Cero Compromiso',
    description:
      'Sesión 100% consultiva liderada por ingenieros especialistas (disponibilidad de firma de NDA previa).',
  },
];

export function LeadCaptureSection() {
  return (
    <section
      id={SITE_CONFIG.contactSectionId}
      className="relative scroll-mt-20 border-t border-white/10 bg-[#182C3E]/30 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex justify-center overflow-hidden"
      >
        <div className="h-[380px] w-[780px] rounded-full bg-[#F7C35A]/[0.05] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 lg:pt-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#F7C35A]/30 bg-[#182C3E] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#F7C35A]">
              <Clock className="h-3.5 w-3.5" />
              <span>Sesión Ejecutiva de 30 Minutos — Sin Cargo</span>
            </span>

            <h2 className="mt-5 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
              Descubre cuánto tiempo y presupuesto puedes ahorrar este trimestre
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
              Agenda una sesión de diagnóstico estratégico con nuestro equipo. Analizaremos tu
              operación actual y diseñaremos un plan concreto de automatización e IA enfocado en
              resultados medibles.
            </p>

            <div className="mt-8 space-y-5">
              {DIAGNOSTIC_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#182C3E] text-[#F7C35A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{benefit.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 rounded-2xl border border-white/10 bg-[#182C3E]/90 p-5">
              <p className="text-xs font-semibold tracking-wider text-[#F7C35A] uppercase">
                Garantía de Calidad Ejecutiva
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                Si durante el diagnóstico determinamos que tu proceso aún no tiene un retorno de
                inversión positivo mediante IA o automatización, te lo diremos con total
                transparencia.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}
