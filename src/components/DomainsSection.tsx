import { useState } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { ArrowRight, BrainCircuit, Code2, Palette, Terminal, CheckCircle2 } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import { TECH_DOMAINS, type TechDomain } from '../data/clubData';

interface DomainsSectionProps {
  themeMode: 'dark' | 'light';
  onApplyForDomain: (domainTitle: string) => void;
}

const DOMAIN_ICONS = {
  web: Code2,
  aiml: BrainCircuit,
  design: Palette,
  cp: Terminal,
} as const;

export function DomainsSection({ themeMode, onApplyForDomain }: DomainsSectionProps) {
  const [selectedDomain, setSelectedDomain] = useState<TechDomain | null>(null);

  return (
    <section
      id="domains"
      className="border-y py-20 sm:py-24"
      style={{
        backgroundColor: 'var(--surface-elevated)',
        borderColor: 'var(--surface-border)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p
              className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
            >
              Technical Domains
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <BlurText text="Four specialized tracks, one crew." animateBy="words" delay={65} />
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>
              Core technical tracks outlined in the official club brief. Select any domain to inspect its sample starter
              roadmap and skills.
            </p>
          </div>
          <Badge variant="neutral" label="Roadmap tags marked as sample club guides" />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TECH_DOMAINS.map(domain => {
            const IconComp = DOMAIN_ICONS[domain.id];
            return (
              <SpotlightCard
                key={domain.id}
                theme={themeMode}
                spotlightColor={domain.accentColor}
                intensity={0.32}
                borderGlow={0.85}
                className="flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border"
                      style={{
                        backgroundColor: themeMode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(15,23,42,0.04)',
                        borderColor: 'var(--surface-border-strong)',
                        color: domain.accentColor === '#FBD50A' && themeMode === 'light' ? '#946800' : domain.accentColor,
                      }}
                    >
                      <IconComp size={24} aria-hidden="true" />
                    </div>
                    <Badge variant={domain.badgeVariant} label={domain.shortLabel} />
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                    {domain.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium" style={{ color: themeMode === 'dark' ? '#CBD5E1' : '#334155' }}>
                    {domain.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {domain.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {domain.stackTags.map(tag => (
                      <span
                        key={tag}
                        className="font-mono-tech rounded-full border px-2.5 py-1 text-xs"
                        style={{
                          borderColor: 'var(--surface-border)',
                          color: 'var(--text-muted)',
                          backgroundColor: themeMode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(15,23,42,0.03)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5" style={{ borderColor: 'var(--surface-border)' }}>
                  <Button
                    label="Inspect Track"
                    variant="secondary"
                    size="md"
                    endContent={<ArrowRight size={16} aria-hidden="true" />}
                    onClick={() => setSelectedDomain(domain)}
                  />
                  <Button
                    label="Apply to Track"
                    variant="ghost"
                    size="md"
                    onClick={() => onApplyForDomain(domain.title)}
                  />
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Accessible Meta Astryx Dialog for Domain Details */}
      <Dialog
        isOpen={selectedDomain !== null}
        onOpenChange={open => {
          if (!open) setSelectedDomain(null);
        }}
        width={560}
        purpose="info"
      >
        {selectedDomain && (
          <div className="space-y-5 p-2">
            <DialogHeader
              title={selectedDomain.title}
              subtitle={`${selectedDomain.shortLabel} · Sample Innotech Track Overview`}
              onOpenChange={open => {
                if (!open) setSelectedDomain(null);
              }}
              hasDivider
            />

            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {selectedDomain.description}
            </p>

            <div
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--surface-card-hover)',
                borderColor: 'var(--surface-border)',
              }}
            >
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
                Sample Starter Challenge
              </p>
              <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-main)' }}>
                {selectedDomain.starterChallenge}
              </p>
            </div>

            <div>
              <p className="font-mono-tech mb-2.5 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-subtle)' }}>
                Skills You Practice
              </p>
              <ul className="space-y-2">
                {selectedDomain.skillsYouBuild.map(skill => (
                  <li key={skill} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-main)' }}>
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0"
                      style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap justify-end gap-3 border-t pt-4" style={{ borderColor: 'var(--surface-border)' }}>
              <Button label="Close" variant="ghost" size="md" onClick={() => setSelectedDomain(null)} />
              <Button
                label={`Select ${selectedDomain.title} in Join Form`}
                variant="primary"
                size="md"
                onClick={() => {
                  const title = selectedDomain.title;
                  setSelectedDomain(null);
                  onApplyForDomain(title);
                }}
              />
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
