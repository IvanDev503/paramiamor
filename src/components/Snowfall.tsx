import React, { useMemo } from 'react';

interface Flake {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  opacity: number;
  warm: boolean;
}

export const Snowfall: React.FC = () => {
  const flakes = useMemo<Flake[]>(() => {
    return Array.from({ length: 34 }, (_, i) => {
      // Deterministic pseudo-random distribution so it never flickers on re-render
      const seed = (i + 1) * 9301 + 49297;
      const r1 = (seed % 233280) / 233280;
      const r2 = ((seed * 3) % 233280) / 233280;
      const r3 = ((seed * 7) % 233280) / 233280;
      const r4 = ((seed * 11) % 233280) / 233280;

      return {
        id: i,
        left: `${(r1 * 98 + 1).toFixed(2)}%`,
        size: Math.round(2 + r2 * 3.5),
        duration: `${(13 + r3 * 14).toFixed(1)}s`,
        delay: `${(-r4 * 22).toFixed(1)}s`,
        driftX: `${Math.round((r2 - 0.5) * 60)}px`,
        opacity: Number((0.18 + r3 * 0.42).toFixed(2)),
        warm: i % 4 === 0,
      };
    });
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="animate-snowfall absolute top-0 rounded-full"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              backgroundColor: flake.warm ? '#e4c798' : '#faf3e7',
              boxShadow: flake.warm
                ? '0 0 8px rgba(228, 199, 152, 0.55)'
                : '0 0 6px rgba(250, 243, 231, 0.45)',
              '--fall-duration': flake.duration,
              '--fall-delay': flake.delay,
              '--drift-x': flake.driftX,
              '--flake-opacity': flake.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
