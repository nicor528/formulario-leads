export interface StatusVisualMeta {
  key: 'hot' | 'warm' | 'cold' | 'unqualified' | 'other';
  label: string;
  badgeClass: string;
  dotClass: string;
  barClass: string;
}

export function getStatusMeta(rawStatus: string): StatusVisualMeta {
  const normalized = (rawStatus || '').trim().toLowerCase();

  switch (normalized) {
    case 'hot':
      return {
        key: 'hot',
        label: 'Hot',
        badgeClass: 'border-[#F7C35A]/45 bg-[#F7C35A]/15 text-[#F7C35A]',
        dotClass: 'bg-[#F7C35A]',
        barClass: 'bg-[#F7C35A]',
      };
    case 'warm':
      return {
        key: 'warm',
        label: 'Warm',
        badgeClass: 'border-emerald-400/35 bg-emerald-400/15 text-emerald-300',
        dotClass: 'bg-emerald-400',
        barClass: 'bg-emerald-400',
      };
    case 'cold':
      return {
        key: 'cold',
        label: 'Cold',
        badgeClass: 'border-sky-400/35 bg-sky-400/15 text-sky-300',
        dotClass: 'bg-sky-400',
        barClass: 'bg-sky-400',
      };
    case 'unqualified':
      return {
        key: 'unqualified',
        label: 'Unqualified',
        badgeClass: 'border-white/15 bg-white/5 text-[#CBD5E1]/80',
        dotClass: 'bg-slate-400',
        barClass: 'bg-slate-500',
      };
    default:
      return {
        key: 'other',
        label: rawStatus || 'Sin estado',
        badgeClass: 'border-purple-400/35 bg-purple-400/15 text-purple-200',
        dotClass: 'bg-purple-400',
        barClass: 'bg-purple-400',
      };
  }
}

export function clampScore(score: number): number {
  if (!Number.isFinite(score)) return 0;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getScoreColorClasses(score: number): {
  textClass: string;
  barClass: string;
} {
  const safe = clampScore(score);
  if (safe >= 75) {
    return {
      textClass: 'text-[#F7C35A]',
      barClass: 'bg-[#F7C35A]',
    };
  }
  if (safe >= 50) {
    return {
      textClass: 'text-emerald-300',
      barClass: 'bg-emerald-400',
    };
  }
  if (safe >= 25) {
    return {
      textClass: 'text-sky-300',
      barClass: 'bg-sky-400',
    };
  }
  return {
    textClass: 'text-[#CBD5E1]/75',
    barClass: 'bg-slate-500',
  };
}

export function formatLeadDate(dateString: string): string {
  if (!dateString) return 'Sin fecha';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat('es-AR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function getLeadInitials(firstName: string, lastName: string): string {
  const first = (firstName || '').trim().charAt(0).toUpperCase();
  const last = (lastName || '').trim().charAt(0).toUpperCase();
  return `${first}${last}` || 'LD';
}
