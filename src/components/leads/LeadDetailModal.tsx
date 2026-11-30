import { useEffect, useState } from 'react';
import {
  Building2,
  Calendar,
  Check,
  Copy,
  Globe,
  Mail,
  MessageSquareText,
  Phone,
  Users,
  X,
} from 'lucide-react';
import type { Lead } from '../../services/leadService';
import {
  clampScore,
  formatLeadDate,
  getLeadInitials,
  getScoreColorClasses,
  getStatusMeta,
} from './leadUtils';

interface LeadDetailModalProps {
  lead: Lead | null;
  onClose: () => void;
}

export function LeadDetailModal({ lead, onClose }: LeadDetailModalProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!lead) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lead, onClose]);

  if (!lead) return null;

  const statusMeta = getStatusMeta(lead.status);
  const safeScore = clampScore(lead.score);
  const scoreColors = getScoreColorClasses(safeScore);
  const fullName = `${lead.first_name} ${lead.last_name}`.trim() || 'Contacto sin nombre';

  const handleCopyEmail = async () => {
    if (!lead.email) return;
    try {
      await navigator.clipboard.writeText(lead.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09131C]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-detail-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#182C3E] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7C35A] font-display text-base font-extrabold text-[#11212F]">
              {getLeadInitials(lead.first_name, lead.last_name)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 id="lead-detail-title" className="text-xl font-extrabold text-white">
                  {fullName}
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`} />
                  {statusMeta.label}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#CBD5E1]">
                ID #{lead.id} &middot; Registrado el {formatLeadDate(lead.created_at)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/10 bg-[#11212F] p-2 text-[#CBD5E1] transition-colors hover:border-white/25 hover:text-white"
            aria-label="Cerrar detalle del lead"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-xl border border-white/10 bg-[#11212F]/80 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Calificación Automática IA (Score)
            </span>
            <span className={`font-display text-lg font-extrabold ${scoreColors.textClass}`}>
              {safeScore} / 100
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#182C3E]">
            <div
              className={`h-full rounded-full ${scoreColors.barClass}`}
              style={{ width: `${safeScore}%` }}
            />
          </div>
        </div>

        <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#11212F]/60 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]/75">
                <Mail className="h-3.5 w-3.5 text-[#F7C35A]" />
                Email corporativo
              </span>
              {lead.email && (
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#F7C35A] hover:underline"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copiar
                    </>
                  )}
                </button>
              )}
            </div>
            {lead.email ? (
              <a
                href={`mailto:${lead.email}`}
                className="mt-1 block truncate text-sm font-semibold text-white hover:text-[#F7C35A]"
              >
                {lead.email}
              </a>
            ) : (
              <p className="mt-1 text-sm text-[#CBD5E1]/60">No especificado</p>
            )}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#11212F]/60 p-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]/75">
              <Phone className="h-3.5 w-3.5 text-[#F7C35A]" />
              Teléfono
            </span>
            {lead.phone ? (
              <a
                href={`tel:${lead.phone}`}
                className="mt-1 block truncate text-sm font-semibold text-white hover:text-[#F7C35A]"
              >
                {lead.phone}
              </a>
            ) : (
              <p className="mt-1 text-sm text-[#CBD5E1]/60">No especificado</p>
            )}
          </div>

          <div className="rounded-xl border border-white/10 bg-[#11212F]/60 p-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]/75">
              <Building2 className="h-3.5 w-3.5 text-[#F7C35A]" />
              Empresa &amp; Industria
            </span>
            <p className="mt-1 text-sm font-semibold text-white">
              {lead.company_name || 'Sin empresa'}
            </p>
            <p className="text-xs text-[#CBD5E1]">{lead.industry || 'Sin industria'}</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#11212F]/60 p-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]/75">
              <Users className="h-3.5 w-3.5 text-[#F7C35A]" />
              Tamaño &amp; Origen
            </span>
            <p className="mt-1 text-sm font-semibold text-white">
              {lead.company_size || 'No informado'}
            </p>
            <p className="inline-flex items-center gap-1 text-xs text-[#CBD5E1]">
              <Globe className="h-3 w-3 text-[#CBD5E1]/70" />
              {lead.source || 'Directo'}
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-white/10 bg-[#11212F]/80 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#F7C35A] uppercase">
            <MessageSquareText className="h-4 w-4" />
            <span>Mensaje / Necesidad de Automatización</span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed whitespace-pre-wrap text-white/95">
            {lead.message || 'Sin mensaje registrado.'}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]/75">
            <Calendar className="h-3.5 w-3.5" />
            {formatLeadDate(lead.created_at)}
          </span>

          <div className="flex items-center gap-3">
            {lead.email && (
              <a
                href={`mailto:${lead.email}?subject=${encodeURIComponent(
                  `Diagnóstico de Automatización IA — ${lead.company_name || 'Riquitech'}`
                )}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F7C35A] px-4 py-2.5 text-xs font-bold text-[#11212F] transition-colors hover:bg-[#FAD078]"
              >
                <Mail className="h-3.5 w-3.5" />
                Contactar por Email
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-[#11212F] px-4 py-2.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-white/30 hover:text-white"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
