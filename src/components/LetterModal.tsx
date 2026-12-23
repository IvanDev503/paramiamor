import React, { useEffect, useRef, useState } from 'react';
import { X, Heart, Star, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { DecemberLetter, LetterTheme } from '../data/letters';

interface LetterModalProps {
  letter: DecemberLetter;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  canGoPrev?: boolean;
  canGoNext?: boolean;
}

interface BurstParticle {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  size: number;
  color: string;
}

const THEME_ACCENTS: Record<
  LetterTheme,
  {
    badge: string;
    divider: string;
    button: string;
    keepsakeBox: string;
    colors: string[];
  }
> = {
  anniversary: {
    badge: 'text-crimson-600 border-crimson-500/25 bg-crimson-500/5',
    divider: 'bg-crimson-500/30',
    button:
      'bg-crimson-600 hover:bg-crimson-700 text-parchment-50 shadow-crimson-700/20',
    keepsakeBox: 'border-crimson-500/25 bg-crimson-500/[0.04]',
    colors: ['#a3384a', '#c85a6a', '#d4af7a', '#7f2435'],
  },
  christmas: {
    badge: 'text-pine-600 border-pine-500/25 bg-pine-500/5',
    divider: 'bg-pine-500/30',
    button: 'bg-pine-600 hover:bg-pine-700 text-parchment-50 shadow-pine-700/20',
    keepsakeBox: 'border-pine-500/25 bg-pine-500/[0.04]',
    colors: ['#35664e', '#d4af7a', '#b88e54', '#5a8f73'],
  },
  birthday: {
    badge: 'text-champagne-600 border-champagne-500/30 bg-champagne-500/10',
    divider: 'bg-champagne-500/35',
    button:
      'bg-champagne-600 hover:bg-champagne-500 text-parchment-50 shadow-champagne-600/20',
    keepsakeBox: 'border-champagne-500/30 bg-champagne-500/[0.06]',
    colors: ['#b88e54', '#d4af7a', '#c85a6a', '#946d3a'],
  },
};

export const LetterModal: React.FC<LetterModalProps> = ({
  letter,
  onClose,
  onNavigate,
  canGoPrev = false,
  canGoNext = false,
}) => {
  const [keepsakeRevealed, setKeepsakeRevealed] = useState(false);
  const [burstParticles, setBurstParticles] = useState<BurstParticle[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Reset keepsake state and scroll to top when switching between letters
  useEffect(() => {
    setKeepsakeRevealed(false);
    setBurstParticles([]);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [letter.id]);

  // Close on Escape and prevent background scroll
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && canGoPrev && onNavigate) onNavigate('prev');
      if (e.key === 'ArrowRight' && canGoNext && onNavigate) onNavigate('next');
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNavigate, canGoPrev, canGoNext]);

  const accent = THEME_ACCENTS[letter.id];

  const triggerKeepsake = () => {
    setKeepsakeRevealed(true);
    const created: BurstParticle[] = Array.from({ length: 16 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.35;
      const distance = 65 + Math.random() * 95;
      return {
        id: Date.now() + i,
        tx: `${Math.round(Math.cos(angle) * distance)}px`,
        ty: `${Math.round(Math.sin(angle) * distance - 40)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 90)}deg`,
        size: Math.round(14 + Math.random() * 10),
        color: accent.colors[i % accent.colors.length],
      };
    });
    setBurstParticles(created);
    setTimeout(() => setBurstParticles([]), 2000);
  };

  const renderThemeIcon = (className: string, color?: string) => {
    const style = color ? { color } : undefined;
    if (letter.id === 'anniversary') {
      return <Heart className={className} style={style} fill="currentColor" />;
    }
    if (letter.id === 'christmas') {
      return <Star className={className} style={style} fill="currentColor" />;
    }
    return <Sparkles className={className} style={style} />;
  };

  return (
    <div
      className="animate-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-velvet-950/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="letter-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-letter-unfold relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl paper-texture text-velvet-950 shadow-2xl border border-champagne-400/40 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle inner stationery frame */}
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-champagne-500/20" />

        {/* Top bar */}
        <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-6 pb-3">
          <span
            className={`inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] uppercase px-3 py-1 rounded-full border ${accent.badge}`}
          >
            {renderThemeIcon('w-3.5 h-3.5')}
            {letter.fullDate} · {letter.occasion}
          </span>

          <button
            id="close-letter-modal"
            type="button"
            onClick={onClose}
            aria-label="Cerrar carta"
            className="p-2 rounded-full text-velvet-800/70 hover:text-velvet-950 hover:bg-velvet-950/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable letter body */}
        <div
          ref={scrollContainerRef}
          className="letter-scroll relative z-10 overflow-y-auto px-6 sm:px-12 pb-10 pt-2"
        >
          {/* Header & epigraph */}
          <header className="text-center pb-6 border-b border-champagne-500/20">
            <h2
              id="letter-modal-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-velvet-900 tracking-tight"
            >
              {letter.envelopeTitle}
            </h2>
            <p className="mt-3 font-serif italic text-xs sm:text-sm text-velvet-800/70 max-w-lg mx-auto leading-relaxed">
              {letter.epigraph}
            </p>
          </header>

          {/* Letter prose */}
          <div className="mt-7 font-serif text-[16px] sm:text-[17px] leading-[1.85] text-velvet-900/95 space-y-5">
            <p className="font-display italic text-2xl text-velvet-900">
              {letter.salutation}
            </p>

            {letter.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="text-pretty">
                {paragraph}
              </p>
            ))}

            <p className="pt-2 font-medium text-velvet-900">{letter.closing}</p>
          </div>

          {/* Signature */}
          <div className="mt-8 flex flex-col items-end text-right">
            <span className="font-script text-3xl sm:text-4xl text-velvet-900">
              {letter.signature}
            </span>
            <span className="mt-1 text-[11px] tracking-[0.2em] uppercase text-velvet-800/55">
              {letter.keepsakeFootnote}
            </span>
          </div>

          {/* Interactive special keepsake moment */}
          <div className="mt-9 pt-7 border-t border-champagne-500/20 text-center relative">
            {/* Burst particles */}
            {burstParticles.length > 0 && (
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 z-20"
                aria-hidden="true"
              >
                {burstParticles.map((p) => (
                  <span
                    key={p.id}
                    className="animate-burst absolute -left-2 -top-2"
                    style={
                      {
                        '--tx': p.tx,
                        '--ty': p.ty,
                        '--rot': p.rot,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                      } as React.CSSProperties
                    }
                  >
                    {renderThemeIcon('w-full h-full', p.color)}
                  </span>
                ))}
              </div>
            )}

            {!keepsakeRevealed ? (
              <button
                id={`keepsake-btn-${letter.id}`}
                type="button"
                onClick={triggerKeepsake}
                className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium tracking-wide shadow-lg transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${accent.button}`}
              >
                {renderThemeIcon('w-4 h-4')}
                {letter.keepsakeActionLabel}
              </button>
            ) : (
              <div
                className={`animate-fade-up rounded-xl border p-5 sm:p-6 text-center ${accent.keepsakeBox}`}
              >
                <div className="flex items-center justify-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-velvet-800/80 mb-2">
                  {renderThemeIcon('w-3.5 h-3.5')}
                  {letter.keepsakeRevealedTitle}
                </div>
                <p className="font-serif italic text-sm sm:text-base text-velvet-900 leading-relaxed max-w-lg mx-auto">
                  “{letter.keepsakeRevealedText}”
                </p>
              </div>
            )}
          </div>

          {/* Optional navigation between unlocked letters */}
          {(canGoPrev || canGoNext) && onNavigate && (
            <div className="mt-7 flex items-center justify-between text-xs text-velvet-800/70">
              <button
                type="button"
                disabled={!canGoPrev}
                onClick={() => onNavigate('prev')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-velvet-950/5 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Carta anterior
              </button>
              <button
                type="button"
                disabled={!canGoNext}
                onClick={() => onNavigate('next')}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-velvet-950/5 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                Siguiente carta
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
