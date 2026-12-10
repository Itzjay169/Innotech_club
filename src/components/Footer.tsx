import { useState, type FormEvent } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import {
  ArrowUp,
  Check,
  Compass,
  Copy,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Send,
  Sun,
} from 'lucide-react';
import { CLUB_META, TECH_DOMAINS } from '../data/clubData';

interface FooterProps {
  themeMode: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectDomain: (domainTitle: string) => void;
}

export function Footer({ themeMode, onToggleTheme, onSelectDomain }: FooterProps) {
  const [copiedCoords, setCopiedCoords] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const logoSrc = themeMode === 'dark' ? './assets/logo-dark.jpeg' : './assets/logo-light.webp';

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(`${CLUB_META.campusAddress} (${CLUB_META.coordinates})`);
      setCopiedCoords(true);
      setTimeout(() => setCopiedCoords(false), 2400);
    } catch {
      setCopiedCoords(false);
    }
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterMsg({ type: 'err', text: 'Enter a valid email address for the demo preview.' });
      return;
    }
    setNewsletterMsg({
      type: 'ok',
      text: `Demo subscribed (${email}). Official club mailing list link pending.`,
    });
    setNewsletterEmail('');
  };

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: 'var(--surface-elevated)',
        borderColor: 'var(--surface-border)',
      }}
    >
      {/* Top CTA Highlight Strip inside Footer */}
      <div className="border-b" style={{ borderColor: 'var(--surface-border)' }}>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p
              className="font-mono-tech text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
            >
              UI Pirates · AVYAKT 5.0
            </p>
            <h2 className="font-display mt-1 text-xl font-bold sm:text-2xl" style={{ color: 'var(--text-main)' }}>
              Chart the Code. Craft the Interface. Claim the Crown.
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button
              label={themeMode === 'dark' ? 'Light Theme' : 'Dark Theme'}
              variant="secondary"
              size="md"
              icon={themeMode === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
              onClick={onToggleTheme}
            />
            <Button
              label="Back to Top"
              variant="primary"
              size="md"
              icon={<ArrowUp size={16} aria-hidden="true" />}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />
          </div>
        </div>
      </div>

      {/* Main 4-Column Global Responsive Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Column 1: Brand & Institutional Identity */}
        <div className="lg:col-span-4">
          <a href="#top" className="inline-flex items-center gap-3 no-underline">
            <img
              src={logoSrc}
              alt="Innotech Club logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl border object-cover"
              style={{ borderColor: 'var(--surface-border)' }}
            />
            <div>
              <span className="font-display block text-lg font-bold" style={{ color: 'var(--text-main)' }}>
                {CLUB_META.name}
              </span>
              <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                {CLUB_META.tagline}
              </span>
            </div>
          </a>

          <p className="mt-4 max-w-sm text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Official student technology community of the {CLUB_META.department}, {CLUB_META.university}. Empowering
            undergraduate engineers, AI builders, designers, and problem solvers.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge variant="blue" icon={<Globe size={12} aria-hidden="true" />} label="Global Responsive Build" />
            <Badge variant="neutral" label="WCAG AA · Reduced Motion" />
          </div>

          {/* Social Links Row (Transparent Pending Handles per Competition Rules) */}
          <div className="mt-6">
            <p className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
              Community Channels (Official handles pending)
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { name: 'GitHub Repository', icon: Github, href: 'https://github.com/Itzjay169/Innotech_club' },
                { name: 'Official Email (Pending)', icon: Mail, href: '#join' },
                { name: 'LinkedIn (Pending)', icon: Linkedin, href: '#join' },
                { name: 'Instagram (Pending)', icon: Instagram, href: '#join' },
              ].map(item => {
                const IconComp = item.icon;
                const isExternal = item.href.startsWith('http');
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={item.name}
                    title={item.name}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors"
                    style={{
                      borderColor: 'var(--surface-border)',
                      backgroundColor: 'var(--surface-card)',
                      color: 'var(--text-main)',
                    }}
                  >
                    <IconComp size={18} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Column 2: Explore Navigation */}
        <nav aria-label="Footer navigation" className="lg:col-span-2">
          <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--text-main)' }}>
            Explore Nexus
          </h3>
          <ul className="mt-4 space-y-1">
            {[
              { label: 'Home Hero', href: '#top' },
              { label: 'About & Mission', href: '#about' },
              { label: '4 Technical Domains', href: '#domains' },
              { label: 'Events & Quiz', href: '#events' },
              { label: 'Recruitment 2026', href: '#gallery' },
              { label: 'Join Innotech', href: '#join' },
            ].map(link => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-sm no-underline transition-colors hover:underline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Column 3: Domains & Architecture Stack */}
        <div className="lg:col-span-3">
          <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--text-main)' }}>
            Technical Domains
          </h3>
          <ul className="mt-4 space-y-1">
            {TECH_DOMAINS.map(domain => (
              <li key={domain.id}>
                <button
                  type="button"
                  onClick={() => onSelectDomain(domain.title)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center bg-transparent p-0 text-left text-sm transition-colors hover:underline"
                  style={{ color: 'var(--text-muted)', border: 'none' }}
                >
                  {domain.title}
                </button>
              </li>
            ))}
          </ul>

          <h4 className="font-mono-tech mt-6 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--text-main)' }}>
            UI Stack Credits
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {[
              { label: 'Meta Astryx', href: 'https://github.com/meta/astryx' },
              { label: 'React Bits', href: 'https://reactbits.dev/' },
              { label: 'UI/UX Pro Max', href: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill' },
            ].map(tech => (
              <a
                key={tech.label}
                href={tech.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-tech inline-flex min-h-[36px] items-center rounded-full border px-3 text-xs no-underline transition-colors"
                style={{
                  borderColor: 'var(--surface-border)',
                  backgroundColor: 'var(--surface-card)',
                  color: 'var(--text-muted)',
                }}
              >
                {tech.label}
              </a>
            ))}
          </div>
        </div>

        {/* Column 4: Verified Campus Hub & Demo Updates */}
        <div className="lg:col-span-3">
          <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--text-main)' }}>
            Campus Hub & Alerts
          </h3>

          <div
            className="mt-4 rounded-2xl border p-4 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--surface-border)',
              color: 'var(--text-muted)',
            }}
          >
            <div className="flex items-start gap-2" style={{ color: 'var(--text-main)' }}>
              <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span className="font-semibold">{CLUB_META.university}</span>
            </div>
            <p className="mt-1.5">{CLUB_META.campusAddress}</p>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5" style={{ borderColor: 'var(--surface-border)' }}>
              <span className="font-mono-tech inline-flex items-center gap-1 text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                <Compass size={12} aria-hidden="true" />
                {CLUB_META.coordinates}
              </span>
              <button
                type="button"
                onClick={handleCopyCoords}
                className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold"
                style={{
                  borderColor: 'var(--surface-border-strong)',
                  backgroundColor: 'var(--surface-card-hover)',
                  color: 'var(--text-main)',
                }}
              >
                {copiedCoords ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                {copiedCoords ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <form onSubmit={handleSubscribe} noValidate className="mt-4">
            <label htmlFor="footer-email" className="block text-xs font-semibold" style={{ color: 'var(--text-main)' }}>
              Event Dispatch (Demo Preview)
            </label>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="footer-email"
                type="email"
                value={newsletterEmail}
                onChange={e => setNewsletterEmail(e.target.value)}
                placeholder="student@giet.edu"
                className="min-h-[44px] min-w-0 flex-1 rounded-full border px-4 text-sm"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--surface-border)',
                  color: 'var(--text-main)',
                }}
              />
              <button
                type="submit"
                aria-label="Subscribe to demo updates"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 transition-transform active:scale-95"
                style={{
                  backgroundColor: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8',
                  color: themeMode === 'dark' ? '#07090F' : '#FFFFFF',
                }}
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </div>
            {newsletterMsg && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2 text-xs"
                style={{ color: newsletterMsg.type === 'ok' ? '#22C55E' : '#F87171' }}
              >
                {newsletterMsg.text}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Bottom Legal & Competition Bar */}
      <div className="border-t" style={{ borderColor: 'var(--surface-border)' }}>
        <div
          className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8"
          style={{ color: 'var(--text-subtle)' }}
        >
          <span>© 2026 Innotech Club · CSE Department, GIET University, Gunupur.</span>
          <span className="font-mono-tech">
            Designed for UI Pirates (AVYAKT 5.0) · Official facts verified from resource kit; demo items clearly marked.
          </span>
        </div>
      </div>
    </footer>
  );
}
