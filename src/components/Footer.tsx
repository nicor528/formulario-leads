import { Cpu, LayoutDashboard } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { AppView } from './Navbar';

interface FooterProps {
  activeView: AppView;
  onSelectLanding: (sectionId?: string) => void;
  onSelectLeads: () => void;
}

export function Footer({ activeView, onSelectLanding, onSelectLeads }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleFooterSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const sectionId = href.replace(/^#/, '');
    if (activeView !== 'landing') {
      event.preventDefault();
      onSelectLanding(sectionId);
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#11212F] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F7C35A] text-[#11212F]">
              <Cpu className="h-4 w-4 stroke-[2.25]" />
            </span>
            <div>
              <span className="font-display text-base font-bold text-white">
                {SITE_CONFIG.brandName}
              </span>
              <p className="text-xs text-[#CBD5E1]/80">{SITE_CONFIG.brandTagline}</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-6" aria-label="Enlaces del pie de página">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleFooterSectionClick(e, link.href)}
                className="text-sm text-[#CBD5E1] transition-colors hover:text-[#F7C35A]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`#${SITE_CONFIG.contactSectionId}`}
              onClick={(e) => handleFooterSectionClick(e, `#${SITE_CONFIG.contactSectionId}`)}
              className="text-sm font-semibold text-[#F7C35A] transition-colors hover:text-[#FAD078]"
            >
              Diagnóstico Gratuito
            </a>
            <button
              type="button"
              onClick={onSelectLeads}
              className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-[#CBD5E1]/80 transition-colors hover:text-[#F7C35A]"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Panel de Leads</span>
            </button>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-xs text-[#CBD5E1]/65 sm:flex sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brandName}. Todos los derechos reservados.
          </p>
          <p className="mt-2 sm:mt-0">
            Arquitectura de IA Generativa, Agentes Autónomos &amp; Orquestación B2B.
          </p>
        </div>
      </div>
    </footer>
  );
}
