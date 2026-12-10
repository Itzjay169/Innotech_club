import { useEffect, useState, type FormEvent } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { Selector } from '@astryxdesign/core/Selector';
import { Switch } from '@astryxdesign/core/Switch';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';
import { CheckCircle2, Mail, Send, ShieldCheck, User, GraduationCap } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import { TECH_DOMAINS } from '../data/clubData';

interface JoinSectionProps {
  themeMode: 'dark' | 'light';
  preselectedDomain: string;
}

interface FormFields {
  name: string;
  email: string;
  academic: string;
  domain: string;
  message: string;
}

type FieldKey = keyof FormFields;

const INITIAL_FIELDS: FormFields = {
  name: '',
  email: '',
  academic: '',
  domain: '',
  message: '',
};

function validateField(field: FieldKey, value: string): string | undefined {
  const trimmed = value.trim();
  switch (field) {
    case 'name':
      return trimmed.length >= 2 ? undefined : 'Please enter your full name (at least 2 characters).';
    case 'email':
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? undefined
        : 'Enter a valid email address (for example, name@university.edu).';
    case 'academic':
      return trimmed.length >= 2 ? undefined : 'Enter your year and branch (for example, 2nd Year, CSE).';
    case 'domain':
      return trimmed !== '' ? undefined : 'Choose the technical domain you want to explore.';
    case 'message':
      return trimmed.length >= 12
        ? undefined
        : 'Tell us briefly what you want to build or learn (at least 12 characters).';
  }
}

export function JoinSection({ themeMode, preselectedDomain }: JoinSectionProps) {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [alertsOptIn, setAlertsOptIn] = useState(true);
  const [submittedData, setSubmittedData] = useState<FormFields | null>(null);

  useEffect(() => {
    if (preselectedDomain) {
      setFields(prev => ({ ...prev, domain: preselectedDomain }));
      setErrors(prev => {
        const next = { ...prev };
        delete next.domain;
        return next;
      });
      setSubmittedData(null);
    }
  }, [preselectedDomain]);

  const updateField = (key: FieldKey, val: string) => {
    setFields(prev => ({ ...prev, [key]: val }));
    if (errors[key]) {
      const nextErr = validateField(key, val);
      setErrors(prev => ({ ...prev, [key]: nextErr }));
    }
  };

  const handleBlur = (key: FieldKey) => {
    // Follow UI/UX Pro Max: validate on blur once user interacted, or clear when valid
    if (fields[key].trim() !== '' || errors[key]) {
      setErrors(prev => ({ ...prev, [key]: validateField(key, fields[key]) }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<FieldKey, string>> = {};
    (Object.keys(fields) as FieldKey[]).forEach(key => {
      const err = validateField(key, fields[key]);
      if (err) nextErrors[key] = err;
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmittedData({ ...fields });
  };

  return (
    <section id="join" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Context & Expectations */}
          <div className="lg:col-span-5">
            <p
              className="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
            >
              Join & Connect
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <BlurText text="Come build tomorrow with Innotech." animateBy="words" delay={65} />
            </h2>
            <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Whether you write your first HTML page, train regression models, craft Figma prototypes, or grind DSA
              contests, Innotech Club welcomes curious learners across branches at GIET University.
            </p>

            <div className="mt-7 space-y-4">
              <Card padding={4} elevation="low">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={20}
                    className="mt-0.5 shrink-0"
                    style={{ color: themeMode === 'dark' ? '#FBD50A' : '#0E6BA8' }}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold" style={{ color: 'var(--text-main)' }}>
                      Transparent Demo Notice
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      Per UI Pirates guidelines, this interest form validates locally in your browser without storing or
                      transmitting personal data. The club connects its official intake endpoint before production launch.
                    </p>
                  </div>
                </div>
              </Card>

              <div className="flex flex-wrap gap-2">
                <Badge variant="neutral" label="Open to all UG branches" />
                <Badge variant="blue" label="4 Core Technical Tracks" />
                <Badge variant="yellow" label="Demo Intake Preview" />
              </div>
            </div>
          </div>

          {/* Right Form or Receipt Card */}
          <div className="lg:col-span-7">
            <SpotlightCard
              theme={themeMode}
              spotlightColor="#2E9DDE"
              intensity={0.22}
              borderGlow={0.7}
              className="rounded-3xl p-6 sm:p-8"
            >
              {submittedData ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-500">
                      <CheckCircle2 size={26} aria-hidden="true" />
                    </span>
                    <div>
                      <Badge variant="success" label="Demo Receipt Generated" />
                      <h3 className="font-display mt-1 text-2xl font-bold" style={{ color: 'var(--text-main)' }}>
                        Welcome aboard, {submittedData.name}!
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Your interest preview for the <strong style={{ color: 'var(--text-main)' }}>{submittedData.domain}</strong>{' '}
                    track has been validated cleanly. Because this prototype runs in demo mode, no email or database
                    record was dispatched.
                  </p>

                  <div
                    className="grid grid-cols-1 gap-3 rounded-2xl border p-4 text-sm sm:grid-cols-2"
                    style={{
                      backgroundColor: 'var(--surface-card-hover)',
                      borderColor: 'var(--surface-border)',
                    }}
                  >
                    <div>
                      <span className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--text-subtle)' }}>
                        Applicant
                      </span>
                      <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                        {submittedData.name}
                      </div>
                    </div>
                    <div>
                      <span className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--text-subtle)' }}>
                        Academic Track
                      </span>
                      <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                        {submittedData.academic}
                      </div>
                    </div>
                    <div>
                      <span className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--text-subtle)' }}>
                        Preferred Domain
                      </span>
                      <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                        {submittedData.domain}
                      </div>
                    </div>
                    <div>
                      <span className="font-mono-tech text-[11px] uppercase" style={{ color: 'var(--text-subtle)' }}>
                        Workshop Alerts (Demo)
                      </span>
                      <div className="font-semibold" style={{ color: 'var(--text-main)' }}>
                        {alertsOptIn ? 'Enabled' : 'Disabled'}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      label="Edit Response"
                      variant="secondary"
                      size="md"
                      onClick={() => setSubmittedData(null)}
                    />
                    <Button
                      label="Reset Form"
                      variant="ghost"
                      size="md"
                      onClick={() => {
                        setFields(INITIAL_FIELDS);
                        setErrors({});
                        setSubmittedData(null);
                      }}
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-4" style={{ borderColor: 'var(--surface-border)' }}>
                    <div>
                      <h3 className="font-display text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                        Interest & Recruitment Form
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Powered by Meta Astryx accessible form controls
                      </p>
                    </div>
                    <Badge variant="yellow" label="Demo Interactive Form" />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextInput
                      label="Full Name"
                      placeholder="e.g. Ananya Panda"
                      value={fields.name}
                      onChange={v => updateField('name', v)}
                      onBlur={() => handleBlur('name')}
                      startIcon={<User size={16} aria-hidden="true" />}
                      autoComplete="name"
                      isRequired
                      width="100%"
                      statusVariant="detached"
                      status={errors.name ? { type: 'error', message: errors.name } : undefined}
                    />

                    <TextInput
                      type="email"
                      label="Email Address"
                      placeholder="you@giet.edu"
                      value={fields.email}
                      onChange={v => updateField('email', v)}
                      onBlur={() => handleBlur('email')}
                      startIcon={<Mail size={16} aria-hidden="true" />}
                      autoComplete="email"
                      isRequired
                      width="100%"
                      statusVariant="detached"
                      status={errors.email ? { type: 'error', message: errors.email } : undefined}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <TextInput
                      label="Year & Department"
                      placeholder="e.g. 2nd Year, CSE"
                      value={fields.academic}
                      onChange={v => updateField('academic', v)}
                      onBlur={() => handleBlur('academic')}
                      startIcon={<GraduationCap size={16} aria-hidden="true" />}
                      isRequired
                      width="100%"
                      statusVariant="detached"
                      status={errors.academic ? { type: 'error', message: errors.academic } : undefined}
                    />

                    <Selector
                      label="Preferred Domain"
                      placeholder="Select a track..."
                      options={TECH_DOMAINS.map(d => ({
                        value: d.title,
                        label: d.title,
                        description: d.tagline,
                      }))}
                      value={fields.domain || undefined}
                      onChange={val => updateField('domain', val)}
                      presentation="adaptive"
                      isRequired
                      width="100%"
                      statusVariant="detached"
                      status={errors.domain ? { type: 'error', message: errors.domain } : undefined}
                    />
                  </div>

                  <TextArea
                    label="What excites you about building with Innotech?"
                    placeholder="Share a project idea, favorite stack, or what you hope to learn in AVYAKT 5.0..."
                    value={fields.message}
                    onChange={v => updateField('message', v)}
                    onBlur={() => handleBlur('message')}
                    rows={4}
                    isRequired
                    width="100%"
                    statusVariant="detached"
                    status={errors.message ? { type: 'error', message: errors.message } : undefined}
                  />

                  <div className="rounded-2xl border p-3.5" style={{ borderColor: 'var(--surface-border)' }}>
                    <Switch
                      label="Send AVYAKT 5.0 & workshop reminders (Demo toggle)"
                      description="Simulated preference only — no external mailing list is connected."
                      value={alertsOptIn}
                      onChange={checked => setAlertsOptIn(checked)}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="text-xs" style={{ color: 'var(--text-subtle)' }}>
                      * Required fields · Errors clear automatically once fixed
                    </span>
                    <Button
                      type="submit"
                      label="Submit Interest (Demo)"
                      variant="primary"
                      size="lg"
                      endContent={<Send size={16} aria-hidden="true" />}
                    />
                  </div>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
