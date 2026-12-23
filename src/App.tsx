import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  KeyRound,
  Heart,
} from 'lucide-react';
import { DECEMBER_LETTERS, DecemberLetter, LetterTheme } from './data/letters';
import { getLetterUnlockStatus } from './utils/adventDates';
import { Snowfall } from './components/Snowfall';
import { EnvelopeCard } from './components/EnvelopeCard';
import { LetterModal } from './components/LetterModal';

const READ_STORAGE_KEY = 'paramiamor_december_read_v1';

function loadReadLetters(): LetterTheme[] {
  try {
    const raw = window.localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getInitialPreviewMode(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('preview') === 'true';
  } catch {
    return false;
  }
}

function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [previewMode, setPreviewMode] = useState<boolean>(getInitialPreviewMode);
  const [activeLetter, setActiveLetter] = useState<DecemberLetter | null>(null);
  const [readLetters, setReadLetters] = useState<LetterTheme[]>(loadReadLetters);

  // Audio player state (preserves /public/music/oursong.mp3)
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Refresh clock every 30 seconds for live Advent countdowns
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const statuses = useMemo(
    () =>
      DECEMBER_LETTERS.map((letter) =>
        getLetterUnlockStatus(letter.day, now, previewMode)
      ),
    [now, previewMode]
  );

  const unlockedLetters = useMemo(
    () => DECEMBER_LETTERS.filter((_, idx) => statuses[idx].isUnlocked),
    [statuses]
  );

  const handleOpenLetter = (letter: DecemberLetter) => {
    setActiveLetter(letter);
    setReadLetters((prev) => {
      if (prev.includes(letter.id)) return prev;
      const next = [...prev, letter.id];
      try {
        window.localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in private browsing
      }
      return next;
    });
  };

  const handleNavigateLetter = (direction: 'prev' | 'next') => {
    if (!activeLetter) return;
    const currentIdx = unlockedLetters.findIndex((l) => l.id === activeLetter.id);
    if (currentIdx === -1) return;
    const targetIdx = direction === 'prev' ? currentIdx - 1 : currentIdx + 1;
    const target = unlockedLetters[targetIdx];
    if (target) {
      handleOpenLetter(target);
    }
  };

  const activeUnlockedIndex = activeLetter
    ? unlockedLetters.findIndex((l) => l.id === activeLetter.id)
    : -1;

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {
        // Browser may block autoplay without gesture; button click satisfies gesture
      });
    }
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative min-h-screen flex flex-col text-parchment-50 selection:bg-champagne-400/30 selection:text-parchment-50">
      <Snowfall />

      {/* Local soundtrack from /public/music/oursong.mp3 */}
      <audio
        ref={audioRef}
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src="/music/oursong.mp3" type="audio/mpeg" />
      </audio>

      {/* Top navigation / music bar */}
      <header className="relative z-20 w-full max-w-6xl mx-auto px-6 pt-6 sm:pt-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5 text-champagne-300/90">
          <Heart className="w-4 h-4 text-crimson-400" fill="currentColor" />
          <span className="font-display italic text-lg tracking-wide text-parchment-100">
            Para mi amor
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="music-play-toggle"
            type="button"
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pausar nuestra canción' : 'Reproducir nuestra canción'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-velvet-900/80 border border-champagne-400/25 hover:border-champagne-300/50 text-xs text-parchment-100 backdrop-blur-md transition-all duration-300 shadow-lg"
          >
            <Music className="w-3.5 h-3.5 text-champagne-300" />
            <span className="hidden sm:inline tracking-wide">
              {isPlaying ? 'Sonando' : 'Nuestra canción'}
            </span>
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 text-champagne-300" />
            ) : (
              <Play className="w-3.5 h-3.5 text-champagne-300" />
            )}
          </button>

          <button
            id="music-mute-toggle"
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
            className="p-2 rounded-full bg-velvet-900/80 border border-champagne-400/25 hover:border-champagne-300/50 text-champagne-300 backdrop-blur-md transition-all duration-300 shadow-lg"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Advent content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-6 py-10 sm:py-14 flex flex-col justify-center">
        {/* Hero editorial header */}
        <section className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 animate-fade-up">
          <p className="text-xs font-medium tracking-[0.3em] uppercase text-champagne-300/90">
            Adviento de Diciembre · 22 · 24 · 27
          </p>

          <h1 className="mt-4 font-display text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-parchment-50 leading-[1.06]">
            Tres cartas para{' '}
            <span className="italic text-champagne-300">nuestro diciembre</span>
          </h1>

          <p className="mt-5 font-serif text-base sm:text-lg text-parchment-200/80 leading-relaxed font-normal">
            Guardé en estos tres sobres todo lo que a veces el papel no me deja decirte sin
            miedo. Cada fecha guarda una carta escrita con el corazón, pensada solo para ti.
          </p>

          {/* Subtle timeline ornament */}
          <div className="mt-7 flex items-center justify-center gap-3 text-xs text-champagne-300/75">
            <span className="h-px w-10 bg-champagne-400/30" />
            <span className="tracking-[0.2em] uppercase">
              {readLetters.length === 0
                ? 'Elige un sobre disponible'
                : `${readLetters.length} de 3 cartas leídas`}
            </span>
            <span className="h-px w-10 bg-champagne-400/30" />
          </div>
        </section>

        {/* Three Advent Envelope Cards */}
        <section
          aria-label="Cartas de diciembre"
          className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch"
        >
          {DECEMBER_LETTERS.map((letter, idx) => (
            <EnvelopeCard
              key={letter.id}
              letter={letter}
              status={statuses[idx]}
              hasBeenRead={readLetters.includes(letter.id)}
              index={idx}
              onOpen={handleOpenLetter}
            />
          ))}
        </section>

        {/* Subtle closing dedication */}
        <section className="mt-14 sm:mt-16 text-center max-w-xl mx-auto">
          <p className="font-serif italic text-sm sm:text-base text-parchment-200/65 leading-relaxed">
            “Donde está Dios y estás tú, siempre tendré un motivo para agradecer y seguir
            adelante.”
          </p>
        </section>
      </main>

      {/* Quiet footer with discreet preview toggle */}
      <footer className="relative z-10 w-full max-w-6xl mx-auto px-6 py-7 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-parchment-200/50">
        <p>Hecho con amor, cuidando cada palabra — hoy y siempre.</p>

        <button
          id="preview-mode-toggle"
          type="button"
          onClick={() => setPreviewMode((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors ${
            previewMode
              ? 'border-champagne-400/40 bg-champagne-400/10 text-champagne-300'
              : 'border-white/10 hover:border-white/20 text-parchment-200/55 hover:text-parchment-200/80'
          }`}
        >
          <KeyRound className="w-3.5 h-3.5" />
          {previewMode ? 'Vista previa activa (todas abiertas)' : 'Modo vista previa'}
        </button>
      </footer>

      {/* Unfolded Letter Modal */}
      {activeLetter && (
        <LetterModal
          letter={activeLetter}
          onClose={() => setActiveLetter(null)}
          onNavigate={handleNavigateLetter}
          canGoPrev={activeUnlockedIndex > 0}
          canGoNext={
            activeUnlockedIndex !== -1 &&
            activeUnlockedIndex < unlockedLetters.length - 1
          }
        />
      )}
    </div>
  );
}

export default App;
