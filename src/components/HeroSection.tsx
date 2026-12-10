import { Button } from '@astryxdesign/core/Button';
import { Badge } from '@astryxdesign/core/Badge';
import { ArrowDownRight, Calendar, Compass, Layers, Sparkles } from 'lucide-react';
import Aurora from './reactbits/Aurora';
import BlurText from './reactbits/BlurText';
import DecryptedText from './reactbits/DecryptedText';
import ShinyText from './reactbits/ShinyText';
import SpotlightCard from './reactbits/SpotlightCard';
import CountUp from './reactbits/CountUp';
import Magnet from './reactbits/Magnet';
import { CLUB_META, HERO_METRICS } from '../data/clubData';

interface HeroSectionProps {
  themeMode: 'dark' | 'light';
}

export function HeroSection({ themeMode }: HeroSectionProps) {
  const logoSrc = themeMode === 'dark' ? './assets/logo-dark.jpeg' : './assets/logo-light.webp';

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[calc(100dvh-72px)] items-center overflow-hidden border-b py-14 sm:py-20"
      style={{ borderColor: 'var(--surface-border)' }}
    >
      {/* React Bits WebGL2 Aurora Background */}
      <div className="pointer-events-none absolute inset-0 -z-20 opacity-90" aria-hidden="true">
        <Aurora
          colorStops={
            themeMode === 'dark'
              ? ['#FBD50A', '#2E9DDE', '#0C4A6E']
              : ['#0E6BA8', '#38BDF8', '#F59E0B']
          }
          amplitude={1.05}
          blend={0.55}
          height={0.62}
          speed={0.7}
          layers={2}
          lightMode={themeMode === 'light'}
          opacity={themeMode === 'dark' ? 0.85 : 0.45}
        />
      </div>

      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 -z-10"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 40%, #000 40%, transparent 100%)',
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide"
              style={{
                backgroundColor: themeMode === 'dark' ? 'rgba(18, 24, 39, 0.72)' : 'rgba(255, 255, 255, 0.86)',
                borderColor: 'var(--surface-border-strong)',
              }}
            >
              <Sparkles size={14} style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }} aria-hidden="true" />
              <ShinyText
                text={CLUB_META.eventBanner}
                color={themeMode === 'dark' ? '#CBD5E1' : '#1E293B'}
                shineColor={themeMode === 'dark' ? '#FBD50A' : '#0E6BA8'}
                speed={3}
              />
            </span>
          </div>

          <p
            className="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-[0.18em] sm:text-sm"
            style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
          >
            <DecryptedText
              text={CLUB_META.motto}
              animateOn="view"
              sequential
              speed={32}
              revealDirection="start"
            />
          </p>

          <h1 className="font-display text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.25rem] xl:leading-[1.06]">
            <BlurText
              text="Pioneering Tomorrow's"
              animateBy="words"
              direction="top"
              trigger="load"
              delay={90}
              stepDuration={0.35}
            />{' '}
            <span className="text-brand-gradient inline-block">Tech Today</span>
          </h1>

          <p
            className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-muted)' }}
          >
            Welcome to <strong style={{ color: 'var(--text-main)' }}>{CLUB_META.name}</strong> — the student-driven
            technology community of the <strong style={{ color: 'var(--text-main)' }}>{CLUB_META.department}</strong> at{' '}
            <strong style={{ color: 'var(--text-main)' }}>{CLUB_META.university}</strong>. Built for builders across Web
            Development, AI/ML, UI/UX Design, and Competitive Programming.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Magnet padding={65} magnetStrength={2.5}>
              <Button
                label="Join the Club"
                variant="primary"
                size="lg"
                endContent={<ArrowDownRight size={18} aria-hidden="true" />}
                onClick={() => scrollTo('join')}
              />
            </Magnet>

            <Button
              label="Explore 4 Domains"
              variant="secondary"
              size="lg"
              icon={<Layers size={18} aria-hidden="true" />}
              onClick={() => scrollTo('domains')}
            />

            <Button
              label="View Events & Gallery"
              variant="ghost"
              size="lg"
              icon={<Calendar size={18} aria-hidden="true" />}
              onClick={() => scrollTo('events')}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs" style={{ color: 'var(--text-subtle)' }}>
            <Badge variant="neutral" icon={<Compass size={12} aria-hidden="true" />} label={CLUB_META.coordinates} />
            <span>·</span>
            <span>Rayagada, Odisha 765022</span>
          </div>
        </div>

        {/* Right Nexus Telemetry Card */}
        <div className="lg:col-span-5">
          <SpotlightCard
            theme={themeMode}
            spotlightColor={themeMode === 'dark' ? '#2E9DDE' : '#0E6BA8'}
            intensity={0.34}
            borderGlow={0.85}
            grain={0.18}
            className="rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--surface-border)' }}>
              <div className="flex items-center gap-3.5">
                <img
                  src={logoSrc}
                  alt="Innotech Club official emblem"
                  width={64}
                  height={64}
                  className="animate-float-slow h-14 w-14 rounded-2xl border object-cover shadow-md sm:h-16 sm:w-16"
                  style={{ borderColor: 'var(--surface-border-strong)' }}
                />
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-subtle)' }}>
                    Official Nexus Emblem
                  </p>
                  <h2 className="font-display text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                    INNOTECH CLUB
                  </h2>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    CSE Department · GIETU
                  </p>
                </div>
              </div>
              <Badge variant="success" label="Active 2026" />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3.5">
              {HERO_METRICS.map(metric => (
                <div
                  key={metric.label}
                  className="rounded-2xl border p-4 transition-colors"
                  style={{
                    backgroundColor: themeMode === 'dark' ? 'rgba(15, 20, 32, 0.72)' : 'rgba(245, 247, 251, 0.85)',
                    borderColor: 'var(--surface-border)',
                  }}
                >
                  <div
                    className="font-display text-2xl font-bold tabular-nums sm:text-3xl"
                    style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
                  >
                    <CountUp to={metric.value} duration={1.6} suffix={metric.suffix} />
                  </div>
                  <div className="mt-1 text-sm font-semibold" style={{ color: 'var(--text-main)' }}>
                    {metric.label}
                  </div>
                  <div className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
                    {metric.note}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-xs"
              style={{
                backgroundColor: themeMode === 'dark' ? 'rgba(46, 157, 222, 0.1)' : 'rgba(14, 107, 168, 0.08)',
                borderColor: 'var(--surface-border-strong)',
                color: 'var(--text-main)',
              }}
            >
              <span className="font-mono-tech font-semibold">AST-X + REACT BITS + PRO MAX</span>
              <span style={{ color: 'var(--text-muted)' }}>WCAG AA · Reduced-Motion Ready</span>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
