import React, { useState } from 'react';
import { Heart, Sparkles, Star, Lock, MailOpen, Check } from 'lucide-react';
import { DecemberLetter, LetterTheme } from '../data/letters';
import { UnlockStatus } from '../utils/adventDates';

interface EnvelopeCardProps {
  letter: DecemberLetter;
  status: UnlockStatus;
  hasBeenRead: boolean;
  index: number;
  onOpen: (letter: DecemberLetter) => void;
}

const SEAL_STYLES: Record<
  LetterTheme,
  {
    sealBg: string;
    sealRing: string;
    accentText: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  anniversary: {
    sealBg: 'bg-gradient-to-br from-crimson-400 via-crimson-500 to-crimson-700',
    sealRing: 'ring-crimson-400/30',
    accentText: 'text-champagne-300',
    icon: ({ className }) => <Heart className={className} fill="currentColor" />,
  },
  christmas: {
    sealBg: 'bg-gradient-to-br from-pine-400 via-pine-500 to-pine-700',
    sealRing: 'ring-pine-400/30',
    accentText: 'text-champagne-300',
    icon: ({ className }) => <Star className={className} fill="currentColor" />,
  },
  birthday: {
    sealBg: 'bg-gradient-to-br from-champagne-300 via-champagne-500 to-champagne-600',
    sealRing: 'ring-champagne-400/30',
    accentText: 'text-champagne-300',
    icon: ({ className }) => <Sparkles className={className} />,
  },
};

export const EnvelopeCard: React.FC<EnvelopeCardProps> = ({
  letter,
  status,
  hasBeenRead,
  index,
  onOpen,
}) => {
  const [lockedNotice, setLockedNotice] = useState(false);
  const theme = SEAL_STYLES[letter.id];
  const SealIcon = theme.icon;

  const handleClick = () => {
    if (!status.isUnlocked) {
      setLockedNotice(true);
      setTimeout(() => setLockedNotice(false), 2600);
      return;
    }
    onOpen(letter);
  };

  return (
    <article
      className="animate-fade-up flex flex-col"
      style={{ animationDelay: `${index * 130}ms` }}
    >
      <button
        id={`envelope-card-${letter.id}`}
        type="button"
        onClick={handleClick}
        aria-label={
          status.isUnlocked
            ? `Abrir carta del ${letter.fullDate}: ${letter.occasion}`
            : `Carta del ${letter.fullDate} bloqueada. ${status.countdownText}`
        }
        className={`group relative w-full h-full text-left rounded-2xl envelope-surface border transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[380px] p-7 sm:p-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400/70 ${
          status.isUnlocked
            ? 'border-champagne-400/25 hover:border-champagne-300/45 hover:-translate-y-1.5 cursor-pointer'
            : 'border-white/10 opacity-85 hover:opacity-95 cursor-not-allowed'
        }`}
      >
        {/* Subtle envelope flap geometry */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 w-full h-36 opacity-25 transition-opacity duration-500 group-hover:opacity-40"
          viewBox="0 0 400 140"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,0 L200,112 L400,0"
            fill="none"
            stroke="url(#goldLine)"
            strokeWidth="1.2"
          />
          <defs>
            <linearGradient id="goldLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(212,175,122,0.1)" />
              <stop offset="50%" stopColor="rgba(228,199,152,0.75)" />
              <stop offset="100%" stopColor="rgba(212,175,122,0.1)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Top row: Date stamp & status */}
        <div className="relative z-10 flex items-start justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-parchment-50 leading-none">
                {letter.day}
              </span>
              <span className="text-xs font-medium tracking-[0.26em] uppercase text-champagne-300">
                {letter.monthLabel}
              </span>
            </div>
            <p className="mt-1.5 text-xs tracking-[0.18em] uppercase text-parchment-200/70">
              {letter.occasion}
            </p>
          </div>

          {status.isUnlocked ? (
            hasBeenRead ? (
              <span className="inline-flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-champagne-300/90 bg-champagne-400/10 border border-champagne-400/20 px-2.5 py-1 rounded-full">
                <Check className="w-3 h-3" />
                Leída
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-parchment-100 bg-white/5 border border-champagne-300/25 px-2.5 py-1 rounded-full">
                {status.isToday ? 'Hoy' : 'Abierta'}
              </span>
            )
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-parchment-200/60 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
              <Lock className="w-3 h-3" />
              Sellada
            </span>
          )}
        </div>

        {/* Center: Wax Seal */}
        <div className="relative z-10 my-7 flex flex-col items-center justify-center">
          <div
            className={`wax-seal relative w-20 h-20 rounded-full flex items-center justify-center ring-4 ${theme.sealBg} ${theme.sealRing} transition-transform duration-500 ${
              status.isUnlocked ? 'group-hover:scale-110 group-hover:rotate-3' : 'grayscale-[35%] opacity-80'
            }`}
          >
            {/* Inner embossed ring */}
            <div className="absolute inset-1.5 rounded-full border border-white/25 pointer-events-none" />
            {status.isUnlocked ? (
              <SealIcon className="w-7 h-7 text-parchment-50 drop-shadow" />
            ) : (
              <Lock className="w-6 h-6 text-parchment-100/90" />
            )}
          </div>
          <span className="mt-3 font-display italic text-xs tracking-[0.22em] text-champagne-300/80">
            {letter.sealLabel}
          </span>
        </div>

        {/* Bottom: Title, subtitle, and CTA */}
        <div className="relative z-10">
          <h2 className="font-display text-2xl sm:text-[26px] font-medium text-parchment-50 leading-snug">
            {letter.envelopeTitle}
          </h2>
          <p className="mt-2 text-sm text-parchment-200/70 leading-relaxed font-light">
            {letter.envelopeSubtitle}
          </p>

          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
            {status.isUnlocked ? (
              <>
                <span className="inline-flex items-center gap-2 font-medium tracking-wider uppercase text-champagne-300 group-hover:text-champagne-200 transition-colors">
                  <MailOpen className="w-4 h-4" />
                  {hasBeenRead ? 'Volver a leer carta' : 'Romper el sello y leer'}
                </span>
                <span
                  className="text-champagne-300/70 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </>
            ) : (
              <span className="text-parchment-200/65 tracking-wide">
                {lockedNotice
                  ? `Paciencia, mi amor · se abre el ${letter.fullDate}`
                  : status.countdownText}
              </span>
            )}
          </div>
        </div>
      </button>
    </article>
  );
};
