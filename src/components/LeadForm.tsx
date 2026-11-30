import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Lock,
  RotateCcw,
} from 'lucide-react';
import { INDUSTRIA_OPTIONS, TAMANIO_EMPRESA_OPTIONS } from '../config/siteConfig';
import { leadSchema, type LeadFormInput, type LeadFormValues } from '../schemas/leadSchema';
import { submitLead } from '../services/leadService';

export function LeadForm() {
  const [submittedLead, setSubmittedLead] = useState<LeadFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormInput, unknown, LeadFormValues>({
    resolver: zodResolver(leadSchema),
    mode: 'all',
    defaultValues: {
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      empresa: '',
      industria: '',
      tamanio_empresa: '',
      mensaje: '',
    },
  });

  const mensajeValue = watch('mensaje') ?? '';
  const mensajeTrimmedLength = mensajeValue.trim().length;

  const onSubmit = async (values: LeadFormValues) => {
    setSubmitError(null);
    try {
      await submitLead(values);
      setSubmittedLead(values);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'Ocurrió un inconveniente inesperado al enviar el formulario. Intenta nuevamente.';
      setSubmitError(errorMessage);
    }
  };

  const handleResetForm = () => {
    reset();
    setSubmitError(null);
    setSubmittedLead(null);
  };

  if (submittedLead) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-2xl border border-[#F7C35A]/35 bg-[#182C3E] p-8 text-center shadow-2xl sm:p-10"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7C35A]/15 text-[#F7C35A]">
          <CheckCircle2 className="h-9 w-9" />
        </div>

        <span className="mt-5 rounded-full border border-[#F7C35A]/30 bg-[#11212F] px-3.5 py-1 text-xs font-semibold text-[#F7C35A]">
          Solicitud recibida con éxito
        </span>

        <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">
          ¡Gracias, {submittedLead.nombre}!
        </h3>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
          Hemos registrado la solicitud de diagnóstico para{' '}
          <strong className="font-semibold text-white">{submittedLead.empresa}</strong>. Un
          consultor especialista analizará tu caso y te contactará a{' '}
          <strong className="font-semibold text-white">{submittedLead.email}</strong> dentro de las
          próximas <span className="font-semibold text-[#F7C35A]">24 horas hábiles</span>.
        </p>

        <div className="mt-7 w-full rounded-xl border border-white/10 bg-[#11212F]/75 p-4 text-left text-xs text-[#CBD5E1] sm:text-sm">
          <p className="font-semibold text-white">Próximos pasos de tu sesión:</p>
          <ul className="mt-2 space-y-1.5">
            <li>1. Revisión preliminar de tu stack e industria ({submittedLead.industria}).</li>
            <li>2. Coordinación de horario para la llamada ejecutiva de 30 minutos.</li>
            <li>3. Entrega de propuesta de arquitectura y estimación de ROI.</li>
          </ul>
        </div>

        <button
          type="button"
          onClick={handleResetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#11212F] px-4 py-2.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-white/30 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Enviar otra consulta</span>
        </button>
      </div>
    );
  }

  const getInputClassName = (hasError: boolean) =>
    `w-full rounded-xl border bg-[#11212F]/90 px-4 py-3 text-sm text-white placeholder-[#CBD5E1]/45 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400/85 focus:border-rose-400 focus:ring-rose-400/25'
        : 'border-white/15 hover:border-white/25 focus:border-[#F7C35A] focus:ring-[#F7C35A]/25'
    }`;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#182C3E] p-6 shadow-2xl sm:p-8 lg:p-9">
      <div className="border-b border-white/10 pb-5">
        <h3 className="text-xl font-bold text-white sm:text-2xl">
          Solicita tu Diagnóstico de Automatización
        </h3>
        <p className="mt-1.5 text-sm text-[#CBD5E1]">
          Completa tus datos corporativos. Todos los campos marcados con{' '}
          <span className="font-bold text-[#F7C35A]">*</span> son obligatorios.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <div>
            <p className="font-semibold text-white">No pudimos completar el envío</p>
            <p className="mt-0.5 text-xs leading-relaxed text-rose-200/95 sm:text-sm">
              {submitError}
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-white">
              Nombre <span className="text-[#F7C35A]">*</span>
            </label>
            <input
              id="nombre"
              type="text"
              required
              autoComplete="given-name"
              placeholder="Ej. Martín"
              aria-invalid={Boolean(errors.nombre)}
              aria-describedby={errors.nombre ? 'nombre-error' : undefined}
              className={getInputClassName(Boolean(errors.nombre))}
              {...register('nombre')}
            />
            {errors.nombre && (
              <p id="nombre-error" className="mt-1.5 text-xs font-medium text-rose-300">
                {errors.nombre.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="apellido" className="mb-1.5 block text-sm font-medium text-white">
              Apellido <span className="text-[#F7C35A]">*</span>
            </label>
            <input
              id="apellido"
              type="text"
              required
              autoComplete="family-name"
              placeholder="Ej. Echeverría"
              aria-invalid={Boolean(errors.apellido)}
              aria-describedby={errors.apellido ? 'apellido-error' : undefined}
              className={getInputClassName(Boolean(errors.apellido))}
              {...register('apellido')}
            />
            {errors.apellido && (
              <p id="apellido-error" className="mt-1.5 text-xs font-medium text-rose-300">
                {errors.apellido.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white">
              Email corporativo <span className="text-[#F7C35A]">*</span>
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="martin@tuempresa.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={getInputClassName(Boolean(errors.email))}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs font-medium text-rose-300">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="telefono" className="mb-1.5 block text-sm font-medium text-white">
              Teléfono <span className="text-[#F7C35A]">*</span>
            </label>
            <input
              id="telefono"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+54 9 11 2345-6789"
              aria-invalid={Boolean(errors.telefono)}
              aria-describedby={errors.telefono ? 'telefono-error' : undefined}
              className={getInputClassName(Boolean(errors.telefono))}
              {...register('telefono')}
            />
            {errors.telefono && (
              <p id="telefono-error" className="mt-1.5 text-xs font-medium text-rose-300">
                {errors.telefono.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="empresa" className="mb-1.5 block text-sm font-medium text-white">
            Empresa <span className="text-[#F7C35A]">*</span>
          </label>
          <input
            id="empresa"
            type="text"
            required
            autoComplete="organization"
            placeholder="Nombre legal o comercial de tu empresa"
            aria-invalid={Boolean(errors.empresa)}
            aria-describedby={errors.empresa ? 'empresa-error' : undefined}
            className={getInputClassName(Boolean(errors.empresa))}
            {...register('empresa')}
          />
          {errors.empresa && (
            <p id="empresa-error" className="mt-1.5 text-xs font-medium text-rose-300">
              {errors.empresa.message}
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="industria" className="mb-1.5 block text-sm font-medium text-white">
              Industria <span className="text-[#F7C35A]">*</span>
            </label>
            <div className="relative">
              <select
                id="industria"
                required
                aria-invalid={Boolean(errors.industria)}
                aria-describedby={errors.industria ? 'industria-error' : undefined}
                className={`${getInputClassName(Boolean(errors.industria))} appearance-none pr-10`}
                {...register('industria')}
              >
                <option value="" disabled className="bg-[#182C3E] text-[#CBD5E1]">
                  Selecciona una industria...
                </option>
                {INDUSTRIA_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#182C3E] text-white">
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#CBD5E1]/70" />
            </div>
            {errors.industria && (
              <p id="industria-error" className="mt-1.5 text-xs font-medium text-rose-300">
                {errors.industria.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="tamanio_empresa"
              className="mb-1.5 block text-sm font-medium text-white"
            >
              Tamaño de empresa <span className="text-[#F7C35A]">*</span>
            </label>
            <div className="relative">
              <select
                id="tamanio_empresa"
                required
                aria-invalid={Boolean(errors.tamanio_empresa)}
                aria-describedby={errors.tamanio_empresa ? 'tamanio-error' : undefined}
                className={`${getInputClassName(Boolean(errors.tamanio_empresa))} appearance-none pr-10`}
                {...register('tamanio_empresa')}
              >
                <option value="" disabled className="bg-[#182C3E] text-[#CBD5E1]">
                  Cantidad de empleados...
                </option>
                {TAMANIO_EMPRESA_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#182C3E] text-white">
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#CBD5E1]/70" />
            </div>
            {errors.tamanio_empresa && (
              <p id="tamanio-error" className="mt-1.5 text-xs font-medium text-rose-300">
                {errors.tamanio_empresa.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label htmlFor="mensaje" className="block text-sm font-medium text-white">
              Mensaje o necesidad principal <span className="text-[#F7C35A]">*</span>
            </label>
            <span
              className={`text-xs font-medium ${
                mensajeTrimmedLength >= 15 ? 'text-[#F7C35A]' : 'text-[#CBD5E1]/65'
              }`}
            >
              {mensajeTrimmedLength} / 15 mín.
            </span>
          </div>
          <textarea
            id="mensaje"
            rows={4}
            required
            placeholder="Describe qué proceso repetitivo, integración entre herramientas o atención con IA deseas implementar..."
            aria-invalid={Boolean(errors.mensaje)}
            aria-describedby={errors.mensaje ? 'mensaje-error' : undefined}
            className={`${getInputClassName(Boolean(errors.mensaje))} resize-y`}
            {...register('mensaje')}
          />
          {errors.mensaje && (
            <p id="mensaje-error" className="mt-1.5 text-xs font-medium text-rose-300">
              {errors.mensaje.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#F7C35A] px-6 py-4 text-base font-bold text-[#11212F] shadow-lg shadow-[#F7C35A]/15 transition-all duration-200 hover:bg-[#FAD078] focus:ring-2 focus:ring-[#F7C35A]/50 focus:outline-none disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Enviando solicitud...</span>
              </>
            ) : (
              <>
                <span>Agendar Sesión de Diagnóstico</span>
                <ArrowRight className="h-5 w-5 stroke-[2.25]" />
              </>
            )}
          </button>

          <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs text-[#CBD5E1]/75">
            <Lock className="h-3.5 w-3.5 shrink-0 text-[#F7C35A]" />
            <span>Información protegida bajo estricta confidencialidad corporativa.</span>
          </p>
        </div>
      </form>
    </div>
  );
}
