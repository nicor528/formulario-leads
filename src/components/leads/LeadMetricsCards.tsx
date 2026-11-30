import { useMemo } from 'react';
import { Award, Building2, Flame, Target, Users } from 'lucide-react';
import type { Lead } from '../../services/leadService';
import { clampScore, getStatusMeta } from './leadUtils';

interface LeadMetricsCardsProps {
  leads: Lead[];
}

export function LeadMetricsCards({ leads }: LeadMetricsCardsProps) {
  const metrics = useMemo(() => {
    const total = leads.length;
    const uniqueCompanies = new Set(
      leads.map((l) => l.company_name.trim().toLowerCase()).filter(Boolean)
    ).size;

    let hotCount = 0;
    let warmCount = 0;
    let coldCount = 0;
    let unqualifiedCount = 0;
    let scoreSum = 0;

    const industryCounter = new Map<string, number>();

    for (const lead of leads) {
      const statusKey = getStatusMeta(lead.status).key;
      if (statusKey === 'hot') hotCount += 1;
      else if (statusKey === 'warm') warmCount += 1;
      else if (statusKey === 'cold') coldCount += 1;
      else unqualifiedCount += 1;

      scoreSum += clampScore(lead.score);

      const industryLabel = lead.industry.trim() || 'Sin especificar';
      industryCounter.set(industryLabel, (industryCounter.get(industryLabel) ?? 0) + 1);
    }

    const avgScore = total > 0 ? Math.round(scoreSum / total) : 0;
    const hotRate = total > 0 ? Math.round((hotCount / total) * 100) : 0;
    const actionableCount = hotCount + warmCount;
    const actionableRate = total > 0 ? Math.round((actionableCount / total) * 100) : 0;

    const topIndustries = Array.from(industryCounter.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, count]) => ({
        name,
        count,
        pct: total > 0 ? Math.round((count / total) * 100) : 0,
      }));

    return {
      total,
      uniqueCompanies,
      hotCount,
      warmCount,
      coldCount,
      unqualifiedCount,
      avgScore,
      hotRate,
      actionableCount,
      actionableRate,
      topIndustries,
    };
  }, [leads]);

  const statusBreakdown = [
    {
      label: 'Hot',
      count: metrics.hotCount,
      pct: metrics.total > 0 ? Math.round((metrics.hotCount / metrics.total) * 100) : 0,
      barClass: 'bg-[#F7C35A]',
      dotClass: 'bg-[#F7C35A]',
    },
    {
      label: 'Warm',
      count: metrics.warmCount,
      pct: metrics.total > 0 ? Math.round((metrics.warmCount / metrics.total) * 100) : 0,
      barClass: 'bg-emerald-400',
      dotClass: 'bg-emerald-400',
    },
    {
      label: 'Cold',
      count: metrics.coldCount,
      pct: metrics.total > 0 ? Math.round((metrics.coldCount / metrics.total) * 100) : 0,
      barClass: 'bg-sky-400',
      dotClass: 'bg-sky-400',
    },
    {
      label: 'Unqualified',
      count: metrics.unqualifiedCount,
      pct: metrics.total > 0 ? Math.round((metrics.unqualifiedCount / metrics.total) * 100) : 0,
      barClass: 'bg-slate-500',
      dotClass: 'bg-slate-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-white/10 bg-[#182C3E] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Total Leads
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#11212F] text-[#F7C35A]">
              <Users className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-white">{metrics.total}</p>
          <p className="mt-1 text-xs text-[#CBD5E1]">
            {metrics.uniqueCompanies}{' '}
            {metrics.uniqueCompanies === 1 ? 'empresa registrada' : 'empresas únicas'}
          </p>
        </div>

        <div className="rounded-2xl border border-[#F7C35A]/30 bg-[#182C3E] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-[#F7C35A] uppercase">
              Leads Hot (Prioritarios)
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F7C35A]/15 text-[#F7C35A]">
              <Flame className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <p className="font-display text-3xl font-extrabold text-[#F7C35A]">{metrics.hotCount}</p>
            <span className="rounded-md bg-[#F7C35A]/15 px-2 py-0.5 text-xs font-semibold text-[#F7C35A]">
              {metrics.hotRate}% del total
            </span>
          </div>
          <p className="mt-1 text-xs text-[#CBD5E1]">Alta intención comercial detectada</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#182C3E] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Score Promedio IA
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#11212F] text-[#F7C35A]">
              <Award className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-1.5">
            <p className="font-display text-3xl font-extrabold text-white">{metrics.avgScore}</p>
            <span className="text-sm font-semibold text-[#CBD5E1]/70">/ 100</span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#11212F]">
            <div
              className="h-full rounded-full bg-[#F7C35A] transition-all duration-500"
              style={{ width: `${metrics.avgScore}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#182C3E] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
              Pipeline Accionable
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
              <Target className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <p className="font-display text-3xl font-extrabold text-white">
              {metrics.actionableCount}
            </p>
            <span className="rounded-md bg-emerald-400/15 px-2 py-0.5 text-xs font-semibold text-emerald-300">
              {metrics.actionableRate}% (Hot + Warm)
            </span>
          </div>
          <p className="mt-1 text-xs text-[#CBD5E1]">Prospectos listos para contacto comercial</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-[#182C3E] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Distribución por Estado de Calificación</h3>
            <span className="text-xs text-[#CBD5E1]/75">{metrics.total} registros</span>
          </div>

          <div className="mt-4 flex h-2.5 w-full overflow-hidden rounded-full bg-[#11212F]">
            {metrics.total > 0 ? (
              statusBreakdown.map((item) =>
                item.count > 0 ? (
                  <div
                    key={item.label}
                    className={`${item.barClass} h-full transition-all duration-500`}
                    style={{ width: `${(item.count / metrics.total) * 100}%` }}
                    title={`${item.label}: ${item.count} (${item.pct}%)`}
                  />
                ) : null
              )
            ) : (
              <div className="h-full w-full bg-white/5" />
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {statusBreakdown.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-[#11212F]/65 px-3 py-2.5"
              >
                <div className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${item.dotClass}`} />
                  <span className="text-xs font-medium text-[#CBD5E1]">{item.label}</span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-base font-bold text-white">{item.count}</span>
                  <span className="text-[11px] text-[#CBD5E1]/70">{item.pct}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#182C3E] p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Principales Industrias</h3>
            <Building2 className="h-4 w-4 text-[#F7C35A]" />
          </div>

          {metrics.topIndustries.length === 0 ? (
            <p className="mt-6 text-sm text-[#CBD5E1]/70">
              Aún no hay datos de industrias para graficar.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {metrics.topIndustries.map((ind) => (
                <div key={ind.name}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate font-medium text-white">{ind.name}</span>
                    <span className="ml-2 shrink-0 text-[#CBD5E1]">
                      {ind.count} ({ind.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#11212F]">
                    <div
                      className="h-full rounded-full bg-[#F7C35A]/85 transition-all duration-500"
                      style={{ width: `${Math.max(ind.pct, 4)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
