import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';
import { useSectionWake } from '../hooks/useSectionWake';
import { CivoraLogo } from './CivoraLogo';

export function Footer() {
  const footerWake = useSectionWake<HTMLElement>();

  return (
    <footer
      ref={footerWake.ref}
      data-wake={footerWake.visible}
      className="border-t border-[var(--civora-line-hairline)] bg-[var(--civora-bg-canvas)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="wake-text md:col-span-2">
            <CivoraLogo />
            <p className="mt-4 max-w-[44ch] text-[14px] leading-[1.6] text-[var(--civora-ink-secondary)]">
              {siteConfig.footer.summary}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-8 bg-[var(--civora-line-hairline)]" />
              <span className="text-[13px] font-medium text-[var(--civora-ink-muted)]">
                {siteConfig.brand.tagline}
              </span>
            </div>
          </div>

          <div style={{ transitionDelay: '70ms' }} className="wake-text">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--civora-ink-muted)]">
              Platform
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              {siteConfig.navigation.items.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[var(--civora-ink-secondary)] transition-colors hover:text-[var(--civora-ink-primary)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ transitionDelay: '140ms' }} className="wake-text">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[var(--civora-ink-muted)]">
              City Support
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-[14px] text-[var(--civora-ink-secondary)]">
              <li>
                <Link to="/get-started" className="hover:text-[var(--civora-ink-primary)]">
                  Citizen &amp; Team Portal
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[var(--civora-ink-primary)]">
                  Management Console
                </Link>
              </li>
              <li className="font-mono-code text-[13px] text-[var(--civora-ink-muted)]">
                {siteConfig.brand.email}
              </li>
              <li className="font-mono-code text-[13px] text-[var(--civora-ink-muted)]">
                Helpline: {siteConfig.brand.helpline}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[var(--civora-line-subtle)] pt-6 text-[13px] text-[var(--civora-ink-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.footer.copyright}. All rights reserved.</p>
          <p>Built for transparent civic reporting &amp; management response.</p>
        </div>
      </div>
    </footer>
  );
}
