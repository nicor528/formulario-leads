import { useState } from 'react';
import { ArrowUpRight, Cpu, Globe, LayoutDashboard, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export type AppView = 'landing' | 'leads';

interface NavbarProps {
  activeView: AppView;
  onSelectLanding: (sectionId?: string) => void;
  onSelectLeads: () => void;
}

export function Navbar({ activeView, onSelectLanding, onSelectLeads }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLandingSectionClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);
    const sectionId = href.replace(/^#/, '');
    if (activeView !== 'landing') {
      event.preventDefault();
      onSelectLanding(sectionId);
    }
  };

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsMobileMenuOpen(false);
    onSelectLanding();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#11212F]/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          onClick={handleBrandClick}
          className="group inline-flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label={`${SITE_CONFIG.brandName} - Ir al inicio`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7C35A] text-[#11212F] shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Cpu className="h-5 w-5 stroke-[2.25]" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-white">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#CBD5E1]/80">
              AI &amp; Process Automation
            </span>
          </div>
        </a>

        {activeView === 'landing' && (
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLandingSectionClick(e, link.href)}
                className="text-sm font-medium text-[#CBD5E1] transition-colors duration-200 hover:text-[#F7C35A]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="hidden items-center gap-3 md:flex">
          <div
            role="tablist"
            aria-label="Cambiar vista de la aplicación"
            className="inline-flex items-center rounded-xl border border-white/10 bg-[#182C3E] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'landing'}
              onClick={() => onSelectLanding()}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeView === 'landing'
                  ? 'bg-[#F7C35A] text-[#11212F] shadow-sm'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Landing</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'leads'}
              onClick={onSelectLeads}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                activeView === 'leads'
                  ? 'bg-[#F7C35A] text-[#11212F] shadow-sm'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Panel de Leads</span>
            </button>
          </div>

          {activeView === 'landing' && (
            <a
              href={`#${SITE_CONFIG.contactSectionId}`}
              onClick={(e) => handleLandingSectionClick(e, `#${SITE_CONFIG.contactSectionId}`)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#F7C35A]/50 bg-[#F7C35A]/10 px-4 py-2 text-xs font-semibold text-[#F7C35A] transition-all duration-200 hover:border-[#F7C35A] hover:bg-[#F7C35A] hover:text-[#11212F] focus:ring-2 focus:ring-[#F7C35A]/40 focus:outline-none sm:text-sm"
            >
              <span>Agendar Diagnóstico</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-[#182C3E] p-2.5 text-[#CBD5E1] transition-colors hover:border-white/20 hover:text-white md:hidden"
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#182C3E] px-4 pt-4 pb-6 shadow-2xl md:hidden">
          <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#11212F] p-1">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onSelectLanding();
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
                activeView === 'landing'
                  ? 'bg-[#F7C35A] text-[#11212F]'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Landing</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onSelectLeads();
              }}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
                activeView === 'leads'
                  ? 'bg-[#F7C35A] text-[#11212F]'
                  : 'text-[#CBD5E1] hover:text-white'
              }`}
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>Panel de Leads</span>
            </button>
          </div>

          <nav className="flex flex-col space-y-1" aria-label="Navegación móvil">
            {SITE_CONFIG.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLandingSectionClick(e, link.href)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#CBD5E1] transition-colors hover:bg-white/5 hover:text-[#F7C35A]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href={`#${SITE_CONFIG.contactSectionId}`}
                onClick={(e) => handleLandingSectionClick(e, `#${SITE_CONFIG.contactSectionId}`)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F7C35A] px-4 py-3 text-sm font-bold text-[#11212F] transition-colors hover:bg-[#FAD078]"
              >
                <span>Agendar Diagnóstico</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
