import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpDown,
  ChevronDown,
  Eye,
  Inbox,
  Plus,
  RefreshCw,
  Search,
  X,
} from 'lucide-react';
import {
  fetchLeads,
  IS_PRODUCTION_WEBHOOK_ACTIVE,
  type Lead,
} from '../../services/leadService';
import { LeadMetricsCards } from './LeadMetricsCards';
import { LeadDetailModal } from './LeadDetailModal';
import {
  clampScore,
  formatLeadDate,
  getLeadInitials,
  getScoreColorClasses,
  getStatusMeta,
} from './leadUtils';

interface LeadsDashboardProps {
  onNavigateToForm: () => void;
}

type StatusFilter = 'all' | 'hot' | 'warm' | 'cold' | 'unqualified';
type SortCriterion = 'newest' | 'score_desc' | 'score_asc';

export function LeadsDashboard({ onNavigateToForm }: LeadsDashboardProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [industryFilter, setIndustryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortCriterion>('newest');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const loadLeads = useCallback(async (isManualRefresh = false) => {
    if (isManualRefresh) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    try {
      const data = await fetchLeads();
      setLeads(data);
      setLastUpdated(new Date());
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Ocurrió un error inesperado al obtener los leads.';
      setError(msg);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadLeads(false);
  }, [loadLeads]);

  const availableIndustries = useMemo(() => {
    const set = new Set<string>();
    for (const lead of leads) {
      const ind = lead.industry.trim();
      if (ind) set.add(ind);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'es'));
  }, [leads]);

  const statusCounts = useMemo(() => {
    const counts = {
      all: leads.length,
      hot: 0,
      warm: 0,
      cold: 0,
      unqualified: 0,
    };
    for (const lead of leads) {
      const key = getStatusMeta(lead.status).key;
      if (key === 'hot') counts.hot += 1;
      else if (key === 'warm') counts.warm += 1;
      else if (key === 'cold') counts.cold += 1;
      else counts.unqualified += 1;
    }
    return counts;
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return leads
      .filter((lead) => {
        if (statusFilter !== 'all') {
          const key = getStatusMeta(lead.status).key;
          if (statusFilter === 'unqualified') {
            if (key !== 'unqualified' && key !== 'other') return false;
          } else if (key !== statusFilter) {
            return false;
          }
        }

        if (industryFilter !== 'all' && lead.industry.trim() !== industryFilter) {
          return false;
        }

        if (query) {
          const searchable = [
            lead.first_name,
            lead.last_name,
            `${lead.first_name} ${lead.last_name}`,
            lead.email,
            lead.phone,
            lead.company_name,
            lead.industry,
            lead.message,
            lead.source,
          ]
            .join(' ')
            .toLowerCase();
          if (!searchable.includes(query)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'score_desc') {
          return clampScore(b.score) - clampScore(a.score);
        }
        if (sortBy === 'score_asc') {
          return clampScore(a.score) - clampScore(b.score);
        }
        const timeA = Date.parse(a.created_at);
        const timeB = Date.parse(b.created_at);
        if (!Number.isNaN(timeA) && !Number.isNaN(timeB)) {
          return timeB - timeA;
        }
        return b.id - a.id;
      });
  }, [leads, searchQuery, statusFilter, industryFilter, sortBy]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 || statusFilter !== 'all' || industryFilter !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setIndustryFilter('all');
  };

  const statusTabs: { id: StatusFilter; label: string; count: number }[] = [
    { id: 'all', label: 'Todos', count: statusCounts.all },
    { id: 'hot', label: 'Hot', count: statusCounts.hot },
    { id: 'warm', label: 'Warm', count: statusCounts.warm },
    { id: 'cold', label: 'Cold', count: statusCounts.cold },
    { id: 'unqualified', label: 'Unqualified', count: statusCounts.unqualified },
  ];

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-7 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  IS_PRODUCTION_WEBHOOK_ACTIVE
                    ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                    : 'border-[#F7C35A]/35 bg-[#F7C35A]/10 text-[#F7C35A]'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    IS_PRODUCTION_WEBHOOK_ACTIVE ? 'bg-emerald-400' : 'bg-[#F7C35A]'
                  }`}
                />
                {IS_PRODUCTION_WEBHOOK_ACTIVE ? 'Webhook Producción' : 'Webhook Modo Test'}
              </span>
              {lastUpdated && (
                <span className="text-xs text-[#CBD5E1]/75">
                  Sincronizado:{' '}
                  {lastUpdated.toLocaleTimeString('es-AR', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Panel de Leads &amp; Métricas Comerciales
            </h1>
            <p className="mt-1 text-sm text-[#CBD5E1]">
              Monitoreo en tiempo real de prospectos capturados, calificación automática por IA y
              segmentación B2B.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadLeads(true)}
              disabled={isLoading || isRefreshing}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-[#182C3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#F7C35A]/50 hover:text-[#F7C35A] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 ${isLoading || isRefreshing ? 'animate-spin text-[#F7C35A]' : ''}`}
              />
              <span>{isRefreshing ? 'Actualizando...' : 'Actualizar datos'}</span>
            </button>

            <button
              type="button"
              onClick={onNavigateToForm}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F7C35A] px-4 py-2.5 text-sm font-bold text-[#11212F] transition-colors hover:bg-[#FAD078]"
            >
              <Plus className="h-4 w-4 stroke-[2.5]" />
              <span>Registrar Lead</span>
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-7 flex flex-col justify-between gap-4 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-5 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
              <div>
                <p className="text-sm font-bold text-white">
                  No se pudo obtener el listado de leads desde n8n
                </p>
                <p className="mt-1 text-xs leading-relaxed text-rose-200 sm:text-sm">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => void loadLeads(true)}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F7C35A] px-4 py-2.5 text-xs font-bold text-[#11212F] transition-colors hover:bg-[#FAD078]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reintentar</span>
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="mt-8 space-y-6" aria-busy="true" aria-label="Cargando panel de leads">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-32 animate-pulse rounded-2xl border border-white/10 bg-[#182C3E]"
                />
              ))}
            </div>
            <div className="h-80 animate-pulse rounded-2xl border border-white/10 bg-[#182C3E]" />
          </div>
        ) : (
          <div className="mt-8 space-y-8">
            <LeadMetricsCards leads={leads} />

            <div className="rounded-2xl border border-white/10 bg-[#182C3E] shadow-xl">
              <div className="border-b border-white/10 p-4 sm:p-6">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {statusTabs.map((tab) => {
                      const active = statusFilter === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setStatusFilter(tab.id)}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                            active
                              ? 'bg-[#F7C35A] text-[#11212F] shadow-sm'
                              : 'border border-white/10 bg-[#11212F]/70 text-[#CBD5E1] hover:border-white/25 hover:text-white'
                          }`}
                        >
                          <span>{tab.label}</span>
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[11px] font-bold ${
                              active
                                ? 'bg-[#11212F]/15 text-[#11212F]'
                                : 'bg-white/5 text-[#CBD5E1]'
                            }`}
                          >
                            {tab.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3 xl:flex xl:items-center">
                    <div className="relative sm:col-span-3 xl:w-72">
                      <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#CBD5E1]/60" />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Buscar nombre, empresa, email..."
                        className="w-full rounded-xl border border-white/15 bg-[#11212F]/90 py-2.5 pr-4 pl-10 text-xs text-white placeholder-[#CBD5E1]/50 focus:border-[#F7C35A] focus:ring-2 focus:ring-[#F7C35A]/20 focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div className="relative">
                      <select
                        value={industryFilter}
                        onChange={(e) => setIndustryFilter(e.target.value)}
                        aria-label="Filtrar por industria"
                        className="w-full appearance-none rounded-xl border border-white/15 bg-[#11212F]/90 py-2.5 pr-9 pl-3.5 text-xs text-white focus:border-[#F7C35A] focus:outline-none sm:text-sm"
                      >
                        <option value="all" className="bg-[#182C3E] text-white">
                          Todas las industrias
                        </option>
                        {availableIndustries.map((ind) => (
                          <option key={ind} value={ind} className="bg-[#182C3E] text-white">
                            {ind}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#CBD5E1]/70" />
                    </div>

                    <div className="relative">
                      <ArrowUpDown className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#F7C35A]" />
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortCriterion)}
                        aria-label="Ordenar listado"
                        className="w-full appearance-none rounded-xl border border-white/15 bg-[#11212F]/90 py-2.5 pr-9 pl-9 text-xs text-white focus:border-[#F7C35A] focus:outline-none sm:text-sm"
                      >
                        <option value="newest" className="bg-[#182C3E] text-white">
                          Más recientes
                        </option>
                        <option value="score_desc" className="bg-[#182C3E] text-white">
                          Mayor Score IA
                        </option>
                        <option value="score_asc" className="bg-[#182C3E] text-white">
                          Menor Score IA
                        </option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#CBD5E1]/70" />
                    </div>
                  </div>
                </div>

                {hasActiveFilters && (
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-[#CBD5E1]">
                    <span>
                      Mostrando <strong className="text-white">{filteredLeads.length}</strong> de{' '}
                      {leads.length} leads
                    </span>
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#F7C35A] hover:underline"
                    >
                      <X className="h-3.5 w-3.5" />
                      Limpiar filtros
                    </button>
                  </div>
                )}
              </div>

              {filteredLeads.length === 0 ? (
                <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#11212F] text-[#F7C35A]">
                    <Inbox className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {leads.length === 0
                      ? 'Aún no hay leads registrados'
                      : 'Sin resultados para los filtros aplicados'}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm text-[#CBD5E1]">
                    {leads.length === 0
                      ? 'Cuando ingresen nuevas solicitudes desde el formulario o n8n devuelva registros activos, aparecerán aquí automáticamente.'
                      : 'Prueba ajustando el término de búsqueda o restableciendo los filtros de estado e industria.'}
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="mt-5 rounded-xl border border-white/15 bg-[#11212F] px-4 py-2 text-xs font-semibold text-white hover:border-[#F7C35A]/50"
                    >
                      Restablecer filtros
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <div className="hidden overflow-x-auto lg:block">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-white/10 bg-[#11212F]/55 text-[11px] font-semibold tracking-wider text-[#CBD5E1] uppercase">
                          <th className="px-6 py-3.5">Contacto</th>
                          <th className="px-5 py-3.5">Empresa &amp; Industria</th>
                          <th className="px-5 py-3.5">Estado</th>
                          <th className="px-5 py-3.5">Score IA</th>
                          <th className="px-5 py-3.5">Fecha</th>
                          <th className="px-6 py-3.5 text-right">Detalle</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 text-sm">
                        {filteredLeads.map((lead) => {
                          const statusMeta = getStatusMeta(lead.status);
                          const safeScore = clampScore(lead.score);
                          const scoreColors = getScoreColorClasses(safeScore);
                          const fullName =
                            `${lead.first_name} ${lead.last_name}`.trim() || 'Sin nombre';

                          return (
                            <tr
                              key={lead.id}
                              onClick={() => setSelectedLead(lead)}
                              className="cursor-pointer transition-colors hover:bg-[#11212F]/45"
                            >
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11212F] text-xs font-bold text-[#F7C35A]">
                                    {getLeadInitials(lead.first_name, lead.last_name)}
                                  </div>
                                  <div className="min-w-0">
                                    <p className="truncate font-semibold text-white">{fullName}</p>
                                    <p className="truncate text-xs text-[#CBD5E1]">{lead.email}</p>
                                  </div>
                                </div>
                              </td>

                              <td className="px-5 py-4">
                                <p className="font-semibold text-white">
                                  {lead.company_name || '—'}
                                </p>
                                <p className="text-xs text-[#CBD5E1]">
                                  {lead.industry || 'Sin industria'}
                                  {lead.company_size ? ` · ${lead.company_size}` : ''}
                                </p>
                              </td>

                              <td className="px-5 py-4">
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusMeta.badgeClass}`}
                                >
                                  <span
                                    className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`}
                                  />
                                  {statusMeta.label}
                                </span>
                              </td>

                              <td className="px-5 py-4">
                                <div className="w-28">
                                  <div className="flex items-center justify-between text-xs">
                                    <span className={`font-bold ${scoreColors.textClass}`}>
                                      {safeScore}
                                    </span>
                                    <span className="text-[11px] text-[#CBD5E1]/60">/ 100</span>
                                  </div>
                                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#11212F]">
                                    <div
                                      className={`h-full rounded-full ${scoreColors.barClass}`}
                                      style={{ width: `${safeScore}%` }}
                                    />
                                  </div>
                                </div>
                              </td>

                              <td className="px-5 py-4 text-xs whitespace-nowrap text-[#CBD5E1]">
                                <p>{formatLeadDate(lead.created_at)}</p>
                                {lead.source && (
                                  <p className="mt-0.5 text-[11px] text-[#CBD5E1]/60">
                                    {lead.source}
                                  </p>
                                )}
                              </td>

                              <td className="px-6 py-4 text-right">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedLead(lead);
                                  }}
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-[#11212F] px-3 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#F7C35A]/50 hover:text-[#F7C35A]"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>Ver</span>
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  <div className="divide-y divide-white/10 lg:hidden">
                    {filteredLeads.map((lead) => {
                      const statusMeta = getStatusMeta(lead.status);
                      const safeScore = clampScore(lead.score);
                      const scoreColors = getScoreColorClasses(safeScore);
                      const fullName =
                        `${lead.first_name} ${lead.last_name}`.trim() || 'Sin nombre';

                      return (
                        <article
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className="cursor-pointer p-4 transition-colors hover:bg-[#11212F]/40 sm:p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-bold text-white">{fullName}</p>
                              <p className="text-xs text-[#CBD5E1]">
                                {lead.company_name || 'Sin empresa'} &middot;{' '}
                                {lead.industry || 'Sin industria'}
                              </p>
                            </div>
                            <span
                              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusMeta.badgeClass}`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`} />
                              {statusMeta.label}
                            </span>
                          </div>

                          {lead.message && (
                            <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#CBD5E1]/90">
                              {lead.message}
                            </p>
                          )}

                          <div className="mt-3.5 flex items-center justify-between gap-4 border-t border-white/10 pt-3 text-xs">
                            <span className="text-[#CBD5E1]/75">
                              {formatLeadDate(lead.created_at)}
                            </span>
                            <div className="flex items-center gap-3">
                              <span className={`font-bold ${scoreColors.textClass}`}>
                                Score {safeScore}/100
                              </span>
                              <span className="font-semibold text-[#F7C35A]">Detalle &rarr;</span>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <LeadDetailModal lead={selectedLead} onClose={() => setSelectedLead(null)} />
    </section>
  );
}
