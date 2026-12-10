import { Badge } from '@astryxdesign/core/Badge';
import { Card } from '@astryxdesign/core/Card';
import { Anchor, BookOpen, Cpu, Rocket, Users } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import { CLUB_META, CLUB_PILLARS } from '../data/clubData';

interface AboutSectionProps {
  themeMode: 'dark' | 'light';
}

const PILLAR_ICONS = [BookOpen, Rocket, Users, Cpu];

export function AboutSection({ themeMode }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p
              className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
            >
              About Innotech Club
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <BlurText text="Built by student builders, navigated by curiosity." animateBy="words" delay={65} />
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue" icon={<Anchor size={13} aria-hidden="true" />} label="UI Pirates · AVYAKT 5.0" />
            <Badge variant="neutral" label="Mission Statement: Club-Verified Draft" />
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Primary Identity Bento Tile */}
          <SpotlightCard
            theme={themeMode}
            spotlightColor="#FBD50A"
            intensity={0.28}
            borderGlow={0.75}
            className="flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <Badge variant={themeMode === 'dark' ? 'yellow' : 'blue'} label="Club Charter & Context" />
              <h3 className="font-display mt-4 text-2xl font-bold leading-snug" style={{ color: 'var(--text-main)' }}>
                {CLUB_META.department}, {CLUB_META.university}
              </h3>
              <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Innotech Club unites undergraduate students across branches to turn foundational computer science concepts
                into real software, AI prototypes, thoughtful UI/UX systems, and competitive problem-solving mastery.
              </p>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Through recruitment orientations, interactive machine-learning quizzes, peer panel conversations, and
                AVYAKT 5.0 sprints like <strong style={{ color: 'var(--text-main)' }}>UI Pirates</strong>, members learn
                by shipping together.
              </p>
            </div>

            <div className="mt-6 border-t pt-4" style={{ borderColor: 'var(--surface-border)' }}>
              <p className="font-mono-tech text-xs" style={{ color: 'var(--text-subtle)' }}>
                Note: Official long-form club constitution & verified faculty roster will replace summary notes upon club review.
              </p>
            </div>
          </SpotlightCard>

          {/* Four Pillar Bento Tiles */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {CLUB_PILLARS.map((pillar, idx) => {
              const IconComponent = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Card key={pillar.id} padding={5} elevation="low" className="h-full">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="font-mono-tech text-xs font-semibold tracking-wider"
                          style={{ color: themeMode === 'dark' ? '#2E9DDE' : '#0E6BA8' }}
                        >
                          {pillar.code}
                        </span>
                        <span
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border"
                          style={{
                            borderColor: 'var(--surface-border)',
                            backgroundColor: 'var(--surface-card-hover)',
                            color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8',
                          }}
                        >
                          <IconComponent size={18} aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="font-display mt-3 text-lg font-bold" style={{ color: 'var(--text-main)' }}>
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                        {pillar.description}
                      </p>
                    </div>
                    <div>
                      <Badge variant="neutral" label={pillar.badge} />
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
