import { useState } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { TabList, Tab } from '@astryxdesign/core/TabList';
import { Calendar, Clock, MapPin, Award, CheckCircle2, XCircle, Sparkles, RotateCcw } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import { CLUB_EVENTS, EVALUATION_RUBRIC, RECRUITMENT_QUIZ } from '../data/clubData';

interface EventsSectionProps {
  themeMode: 'dark' | 'light';
}

export function EventsSection({ themeMode }: EventsSectionProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [showRubric, setShowRubric] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<string | null>(null);

  const visibleEvents =
    activeTab === 'all' ? CLUB_EVENTS : CLUB_EVENTS.filter(ev => ev.category === activeTab);

  const chosenOption = RECRUITMENT_QUIZ.options.find(opt => opt.id === selectedQuizOption);

  return (
    <section id="events" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p
              className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
            >
              Events & Milestones
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <BlurText text="Sprints, quizzes & recruitment drives." animateBy="words" delay={65} />
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>
              Verified events from the official AVYAKT 5.0 brief and Recruitment Session 2026 archives.
            </p>
          </div>

          {/* Accessible Meta Astryx TabList */}
          <div className="overflow-x-auto pb-1">
            <TabList
              value={activeTab}
              onChange={setActiveTab}
              role="tablist"
              aria-label="Filter club events"
              size="lg"
              hasDivider
            >
              <Tab
                value="all"
                label="All Events"
                panelId="events-tabpanel"
                endContent={<Badge variant="neutral" label={CLUB_EVENTS.length} />}
              />
              <Tab
                value="upcoming"
                label="AVYAKT 5.0"
                panelId="events-tabpanel"
                endContent={<Badge variant="blue" label={1} />}
              />
              <Tab
                value="past"
                label="Past"
                panelId="events-tabpanel"
                endContent={<Badge variant="neutral" label={1} />}
              />
            </TabList>
          </div>
        </div>

        {/* Events Panel */}
        <div id="events-tabpanel" role="tabpanel" className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            {visibleEvents.map(event => (
              <SpotlightCard
                key={event.id}
                theme={themeMode}
                spotlightColor={event.category === 'upcoming' ? '#FBD50A' : '#2E9DDE'}
                intensity={0.28}
                borderGlow={0.8}
                className="rounded-3xl p-6 sm:p-7"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  {/* Date Tile */}
                  <div
                    className="flex shrink-0 flex-row items-center gap-3 rounded-2xl border px-4 py-3 sm:w-24 sm:flex-col sm:gap-1 sm:py-4 sm:text-center"
                    style={{
                      backgroundColor: 'var(--surface-card-hover)',
                      borderColor: 'var(--surface-border-strong)',
                    }}
                  >
                    <span
                      className="font-display text-3xl font-bold leading-none tabular-nums"
                      style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
                    >
                      {event.day}
                    </span>
                    <span className="font-mono-tech text-xs font-semibold uppercase" style={{ color: 'var(--text-muted)' }}>
                      {event.monthYear}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge
                        variant={event.category === 'upcoming' ? 'yellow' : 'cyan'}
                        label={event.badge}
                      />
                      <Badge variant="success" label="Verified Record" />
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold sm:text-2xl" style={{ color: 'var(--text-main)' }}>
                      {event.title}
                    </h3>

                    <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} aria-hidden="true" />
                        {event.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={14} aria-hidden="true" />
                        {event.timeWindow}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {event.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t pt-4" style={{ borderColor: 'var(--surface-border)' }}>
                      {event.highlights.map(item => (
                        <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-main)' }}>
                          <Calendar
                            size={15}
                            className="mt-0.5 shrink-0"
                            style={{ color: themeMode === 'dark' ? '#2E9DDE' : '#0E6BA8' }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {event.id === 'ui-pirates-2026' && (
                      <div className="mt-5">
                        <Button
                          label={showRubric ? 'Hide Official 100-Pt Rubric' : 'View Official 100-Pt Rubric'}
                          variant="secondary"
                          size="sm"
                          icon={<Award size={16} aria-hidden="true" />}
                          onClick={() => setShowRubric(v => !v)}
                        />
                        {showRubric && (
                          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {EVALUATION_RUBRIC.map(row => (
                              <div
                                key={row.criterion}
                                className="flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs"
                                style={{
                                  borderColor: 'var(--surface-border)',
                                  backgroundColor: 'var(--surface-card-hover)',
                                }}
                              >
                                <div>
                                  <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                                    {row.criterion}
                                  </div>
                                  <div style={{ color: 'var(--text-muted)' }}>{row.detail}</div>
                                </div>
                                <Badge variant="blue" label={`${row.points} pts`} />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* Interactive Live Quiz + Timeline Column */}
          <div className="space-y-5 lg:col-span-4">
            <Card padding={5} elevation="low">
              <div className="flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge
                      variant="purple"
                      icon={<Sparkles size={12} aria-hidden="true" />}
                      label="Interactive Archive Quiz"
                    />
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                      Photo p8
                    </span>
                  </div>

                  <p className="font-mono-tech mt-3 text-xs font-medium" style={{ color: themeMode === 'dark' ? '#2E9DDE' : '#0E6BA8' }}>
                    {RECRUITMENT_QUIZ.questionNumber}
                  </p>
                  <h3 className="font-display mt-1.5 text-lg font-bold leading-snug" style={{ color: 'var(--text-main)' }}>
                    {RECRUITMENT_QUIZ.question}
                  </h3>

                  <div className="mt-4 space-y-2.5" role="group" aria-label="AI/ML Recruitment Quiz Options">
                    {RECRUITMENT_QUIZ.options.map((opt, idx) => {
                      const isPicked = selectedQuizOption === opt.id;
                      const showResult = selectedQuizOption !== null;
                      let borderStyle = 'var(--surface-border)';
                      let bgStyle = 'transparent';
                      if (showResult && opt.isCorrect) {
                        borderStyle = '#22C55E';
                        bgStyle = 'rgba(34, 197, 94, 0.12)';
                      } else if (isPicked && !opt.isCorrect) {
                        borderStyle = '#EF4444';
                        bgStyle = 'rgba(239, 68, 68, 0.12)';
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedQuizOption(opt.id)}
                          aria-pressed={isPicked}
                          className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors"
                          style={{
                            borderColor: borderStyle,
                            backgroundColor: bgStyle,
                            color: 'var(--text-main)',
                          }}
                        >
                          <span>
                            <strong className="font-mono-tech mr-2 opacity-75">
                              {String.fromCharCode(65 + idx)}.
                            </strong>
                            {opt.label}
                          </span>
                          {showResult && opt.isCorrect && (
                            <CheckCircle2 size={17} className="shrink-0 text-emerald-500" aria-hidden="true" />
                          )}
                          {isPicked && !opt.isCorrect && (
                            <XCircle size={17} className="shrink-0 text-rose-500" aria-hidden="true" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {chosenOption && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="mt-4 rounded-xl border p-3 text-xs leading-relaxed"
                      style={{
                        borderColor: chosenOption.isCorrect ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.4)',
                        backgroundColor: chosenOption.isCorrect
                          ? 'rgba(34, 197, 94, 0.08)'
                          : 'rgba(239, 68, 68, 0.08)',
                        color: 'var(--text-main)',
                      }}
                    >
                      {chosenOption.explanation}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between border-t pt-3 text-xs" style={{ borderColor: 'var(--surface-border)' }}>
                  <span style={{ color: 'var(--text-subtle)' }}>Captured 07 Oct 2026</span>
                  {selectedQuizOption && (
                    <Button
                      label="Reset Quiz"
                      variant="ghost"
                      size="sm"
                      icon={<RotateCcw size={14} aria-hidden="true" />}
                      onClick={() => setSelectedQuizOption(null)}
                    />
                  )}
                </div>
              </div>
            </Card>

            <Card padding={5} elevation="low">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold" style={{ color: 'var(--text-main)' }}>
                    Recruitment Session Log
                  </h3>
                  <Badge variant="cyan" label="07 Oct 2026" />
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Verified session sequence recorded across the Administrative Block seminar hall and interview rooms:
                </p>
                <ol className="space-y-2.5 border-l-2 pl-3.5 text-xs" style={{ borderColor: 'var(--surface-border-strong)' }}>
                  <li>
                    <span className="font-mono-tech block font-semibold" style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}>
                      04:19 PM – 04:26 PM
                    </span>
                    <span style={{ color: 'var(--text-main)' }}>Orientation, Audience Q&A & Kahoot AI/ML Quiz</span>
                  </li>
                  <li>
                    <span className="font-mono-tech block font-semibold" style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}>
                      05:33 PM – 05:34 PM
                    </span>
                    <span style={{ color: 'var(--text-main)' }}>Small-Group Technical & Domain Panel Interviews</span>
                  </li>
                  <li>
                    <span className="font-mono-tech block font-semibold" style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}>
                      06:00 PM – 06:01 PM
                    </span>
                    <span style={{ color: 'var(--text-main)' }}>Faculty Mentor Keynote & Closing Address</span>
                  </li>
                </ol>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
