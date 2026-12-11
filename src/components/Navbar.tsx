import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, Menu, ShieldCheck, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useCivic } from '../context/CivicContext';
import { CivoraLogo } from './CivoraLogo';

/**
 * Layer 1: Top Navigation Bar
 * Preserves the exact layout of the CIVORA mockup:
 * Logo (left) | Centered Nav with green underline | Get Started pill (right)
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { role } = useCivic();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--civora-line-subtle)] bg-[var(--civora-bg-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand Logo */}
        <Link
          to="/"
          className="inline-flex items-center py-1"
          aria-label={`${siteConfig.brand.name} Home`}
          onClick={() => setMobileOpen(false)}
        >
          <CivoraLogo />
        </Link>

        {/* Desktop Centered Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {siteConfig.navigation.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-2 text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--civora-ink-primary)]'
                    : 'text-[var(--civora-ink-secondary)] hover:text-[var(--civora-ink-primary)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[var(--civora-green-accent)]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          {role === 'management' && (
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--civora-bg-badge-border)] bg-[var(--civora-bg-badge)] px-3.5 py-2 text-[13px] font-semibold text-[var(--civora-green-accent)] transition-colors hover:bg-[var(--civora-green-soft)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Management</span>
            </Link>
          )}
          <Link
            to={siteConfig.navigation.ctaTo}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-[var(--civora-green-deep-hover)]"
          >
            <span>{siteConfig.navigation.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--civora-line-hairline)] bg-[var(--civora-bg-surface)] text-[var(--civora-ink-primary)] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-[var(--civora-line-subtle)] bg-[var(--civora-bg-canvas)] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {siteConfig.navigation.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center justify-between rounded-lg px-3 text-[15px] font-medium ${
                    isActive
                      ? 'bg-[var(--civora-bg-badge)] text-[var(--civora-green-deep)]'
                      : 'text-[var(--civora-ink-secondary)] hover:bg-[var(--civora-bg-surface)]'
                  }`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
            {role === 'management' && (
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="mt-1 flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--civora-bg-badge-border)] bg-[var(--civora-bg-badge)] px-3 text-[14px] font-semibold text-[var(--civora-green-accent)]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Management Console</span>
              </Link>
            )}
            <Link
              to={siteConfig.navigation.ctaTo}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--civora-green-deep)] px-5 py-2.5 text-[14px] font-medium text-white"
            >
              <span>{siteConfig.navigation.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
