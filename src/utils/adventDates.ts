export interface UnlockStatus {
  isUnlocked: boolean;
  isToday: boolean;
  countdownText: string;
}

/**
 * Determines whether a December Advent letter (day 22, 24, or 27) is unlocked.
 * - During December (month === 11): unlocks at 00:00 local time on the target day.
 * - Outside December: remains unlocked as a permanent keepsake archive.
 * - When previewMode is true: all letters can be opened immediately.
 */
export function getLetterUnlockStatus(
  targetDay: number,
  now: Date,
  previewMode: boolean
): UnlockStatus {
  const month = now.getMonth(); // 0-indexed, 11 = December
  const currentDay = now.getDate();

  const isDecember = month === 11;
  const isToday = isDecember && currentDay === targetDay;

  if (previewMode || !isDecember || currentDay >= targetDay) {
    return {
      isUnlocked: true,
      isToday,
      countdownText: isToday ? 'Hoy es el día' : 'Disponible para abrir',
    };
  }

  const targetDate = new Date(now.getFullYear(), 11, targetDay, 0, 0, 0, 0);
  const diffMs = Math.max(0, targetDate.getTime() - now.getTime());

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  let countdownText = 'Muy pronto';
  if (days > 0) {
    const dayLabel = days === 1 ? '1 día' : `${days} días`;
    const hourLabel = hours === 1 ? '1 hora' : `${hours} horas`;
    countdownText = hours > 0 ? `Faltan ${dayLabel} y ${hourLabel}` : `Faltan ${dayLabel}`;
  } else if (hours > 0) {
    const hourLabel = hours === 1 ? '1 hora' : `${hours} horas`;
    const minLabel = minutes === 1 ? '1 min' : `${minutes} min`;
    countdownText = minutes > 0 ? `Faltan ${hourLabel} y ${minLabel}` : `Faltan ${hourLabel}`;
  } else {
    countdownText = minutes <= 1 ? 'Abre en menos de 1 minuto' : `Abre en ${minutes} minutos`;
  }

  return {
    isUnlocked: false,
    isToday: false,
    countdownText,
  };
}
