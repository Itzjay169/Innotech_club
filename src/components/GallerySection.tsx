import { useEffect, useState } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { ChevronLeft, ChevronRight, Expand, MapPin, Clock } from 'lucide-react';
import BlurText from './reactbits/BlurText';
import TiltedCard from './reactbits/TiltedCard';
import { RECRUITMENT_PHOTOS } from '../data/clubData';

interface GallerySectionProps {
  themeMode: 'dark' | 'light';
}

export function GallerySection({ themeMode }: GallerySectionProps) {
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredPhotos =
    filter === 'all' ? RECRUITMENT_PHOTOS : RECRUITMENT_PHOTOS.filter(p => p.category === filter);

  const activePhoto = activeIndex !== null ? filteredPhotos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setActiveIndex(prev => (prev === null ? null : (prev + 1) % filteredPhotos.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex(prev =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filteredPhotos.length]);

  return (
    <section
      id="gallery"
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
              Photo Archive · Recruitment 2026
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <BlurText text="Inside the recruitment hall." animateBy="words" delay={65} />
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>
              9 official photographs from Wednesday, 07 October 2026 at the Administrative Block Seminar Hall, GIET
              University. Click any card for full-screen inspection.
            </p>
          </div>

          <div className="overflow-x-auto pb-1">
            <SegmentedControl
              value={filter}
              onChange={val => {
                setFilter(val);
                setActiveIndex(null);
              }}
              label="Filter gallery photos"
              size="md"
            >
              <SegmentedControlItem value="all" label={`All (${RECRUITMENT_PHOTOS.length})`} />
              <SegmentedControlItem value="quiz" label="Quiz & Q&A" />
              <SegmentedControlItem value="interviews" label="Interviews" />
              <SegmentedControlItem value="keynote" label="Keynote" />
            </SegmentedControl>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPhotos.map((photo, idx) => (
            <article
              key={photo.id}
              className="group flex flex-col overflow-hidden rounded-3xl border transition-colors"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--surface-border)',
              }}
            >
              <div className="p-3 pb-0">
                <TiltedCard
                  imageSrc={photo.src}
                  altText={photo.alt}
                  captionText={photo.categoryLabel}
                  containerHeight="250px"
                  containerWidth="100%"
                  imageHeight="250px"
                  imageWidth="100%"
                  scaleOnHover={1.03}
                  rotateAmplitude={7}
                  showTooltip={false}
                  glare={0.22}
                  radius="18px"
                  intro={false}
                  onClick={() => setActiveIndex(idx)}
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="neutral" label={photo.categoryLabel} />
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-subtle)' }}>
                      {photo.timestamp}
                    </span>
                  </div>
                  <p className="mt-3 text-sm font-medium leading-relaxed" style={{ color: 'var(--text-main)' }}>
                    {photo.caption}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t pt-3" style={{ borderColor: 'var(--surface-border)' }}>
                  <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {photo.location}
                  </span>
                  <Button
                    label="Inspect"
                    variant="ghost"
                    size="sm"
                    icon={<Expand size={14} aria-hidden="true" />}
                    onClick={() => setActiveIndex(idx)}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Meta Astryx Lightbox Dialog */}
      <Dialog
        isOpen={activePhoto !== null}
        onOpenChange={open => {
          if (!open) setActiveIndex(null);
        }}
        width={820}
        maxHeight="92dvh"
        purpose="info"
      >
        {activePhoto && activeIndex !== null && (
          <div className="space-y-4 p-2">
            <DialogHeader
              title={activePhoto.caption}
              subtitle={`Photo ${activeIndex + 1} of ${filteredPhotos.length} · ${activePhoto.categoryLabel}`}
              onOpenChange={open => {
                if (!open) setActiveIndex(null);
              }}
              hasDivider
            />

            <div className="overflow-hidden rounded-2xl border bg-black/40" style={{ borderColor: 'var(--surface-border)' }}>
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="mx-auto max-h-[60dvh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: 'var(--text-muted)' }}>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} aria-hidden="true" />
                  {activePhoto.timestamp}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} aria-hidden="true" />
                  {activePhoto.location}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  label="Previous photo"
                  variant="secondary"
                  size="sm"
                  isIconOnly
                  icon={<ChevronLeft size={18} aria-hidden="true" />}
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
                  }
                />
                <Button
                  label="Next photo"
                  variant="secondary"
                  size="sm"
                  isIconOnly
                  icon={<ChevronRight size={18} aria-hidden="true" />}
                  onClick={() => setActiveIndex((activeIndex + 1) % filteredPhotos.length)}
                />
                <Button label="Close" variant="primary" size="sm" onClick={() => setActiveIndex(null)} />
              </div>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
}
