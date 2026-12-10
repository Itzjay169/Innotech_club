import { useEffect, useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Badge } from '@astryxdesign/core/Badge';
import { Drawer, DrawerHeader } from '@astryxdesign/core/Drawer';
import { Menu, Moon, Sun, ArrowUpRight, Compass } from 'lucide-react';
import { CLUB_META } from '../data/clubData';

interface NavbarProps {
  themeMode: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'domains', label: 'Domains' },
  { id: 'events', label: 'Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'join', label: 'Join' },
];

export function Navbar({ themeMode, onToggleTheme }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setScrollProgress(max > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / max) * 100)) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-42% 0px -48% 0px' },
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const logoSrc = themeMode === 'dark' ? './assets/logo-dark.jpeg' : './assets/logo-light.webp';

  const scrollToSection = (id: string) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[80] h-[3px] transition-[width] duration-75"
        style={{
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #FBD50A 0%, #2E9DDE 100%)',
        }}
      />

      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors"
        style={{
          backgroundColor: 'var(--glass-bg)',
          borderColor: 'var(--surface-border)',
        }}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex min-h-[44px] items-center gap-3 rounded-xl px-1 no-underline focus-visible:outline-none"
          >
            <img
              src={logoSrc}
              alt="Innotech Club official logo"
              width={42}
              height={42}
              className="h-10 w-10 rounded-lg border object-cover"
              style={{ borderColor: 'var(--surface-border)' }}
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold tracking-tight sm:text-lg" style={{ color: 'var(--text-main)' }}>
                {CLUB_META.shortName}
              </span>
              <span className="font-mono-tech hidden text-[11px] uppercase tracking-wider sm:block" style={{ color: 'var(--text-muted)' }}>
                CSE · GIET University
              </span>
            </div>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map(link => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className="inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium no-underline transition-colors"
                  style={{
                    color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                    backgroundColor: isActive ? 'var(--surface-card-hover)' : 'transparent',
                    border: isActive ? '1px solid var(--surface-border-strong)' : '1px solid transparent',
                  }}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Badge
                variant={themeMode === 'dark' ? 'yellow' : 'blue'}
                icon={<Compass size={13} aria-hidden="true" />}
                label="AVYAKT 5.0"
              />
            </div>

            <Button
              label={themeMode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              variant="ghost"
              size="md"
              isIconOnly
              icon={themeMode === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              onClick={onToggleTheme}
            />

            <div className="hidden sm:block">
              <Button
                label="Join Club"
                variant="primary"
                size="md"
                endContent={<ArrowUpRight size={16} aria-hidden="true" />}
                onClick={() => scrollToSection('join')}
              />
            </div>

            <div className="lg:hidden">
              <Button
                label="Open navigation menu"
                variant="secondary"
                size="md"
                isIconOnly
                icon={<Menu size={20} aria-hidden="true" />}
                onClick={() => setDrawerOpen(true)}
              />
            </div>
          </div>
        </div>
      </header>

      <Drawer
        isOpen={drawerOpen}
        onOpenChange={setDrawerOpen}
        side="end"
        width={340}
        label="Mobile Navigation"
      >
        <div className="flex h-full flex-col justify-between p-2">
          <div>
            <DrawerHeader
              title="Innotech Nexus"
              subtitle="CSE Department · GIET University"
              onOpenChange={setDrawerOpen}
              hasDivider
            />

            <nav aria-label="Mobile navigation" className="mt-4 flex flex-col gap-2">
              {NAV_LINKS.map(link => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border px-4 text-left text-base font-medium transition-colors"
                  style={{
                    backgroundColor: activeId === link.id ? 'var(--surface-card-hover)' : 'transparent',
                    borderColor: activeId === link.id ? 'var(--surface-border-strong)' : 'var(--surface-border)',
                    color: 'var(--text-main)',
                  }}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-6 space-y-3 border-t pt-4" style={{ borderColor: 'var(--surface-border)' }}>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                Color Theme
              </span>
              <Button
                label={themeMode === 'dark' ? 'Light Mode' : 'Dark Mode'}
                variant="secondary"
                size="sm"
                icon={themeMode === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                onClick={onToggleTheme}
              />
            </div>
            <Button
              label="Join Innotech Club"
              variant="primary"
              size="lg"
              width="100%"
              onClick={() => scrollToSection('join')}
            />
          </div>
        </div>
      </Drawer>
    </>
  );
}
