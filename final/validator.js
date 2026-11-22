export function validateRequest(start, end, now, blocked, existing) {
  if (![start, end, now].every(Number.isInteger)) {
    return { available: false, code: 'integer', message: 'Use whole minutes after midnight.' };
  }
  if (typeof blocked !== 'boolean' || !Array.isArray(existing)) {
    return { available: false, code: 'data', message: 'The room data is invalid.' };
  }
  if (!(now >= 0 && now < 1440 && start >= 0 && start < end && end <= 1440)) {
    return { available: false, code: 'range', message: 'Choose a start before the end, within 00:00–24:00.' };
  }
  if (start <= now) {
    const clock = `${String(Math.floor(now / 60)).padStart(2, '0')}:${String(now % 60).padStart(2, '0')}`;
    return { available: false, code: 'past', message: `The start must be strictly after the demo time of ${clock}.` };
  }
  if (end - start > 120) {
    return { available: false, code: 'duration', message: 'Choose a duration of 120 minutes or less. Exactly 120 minutes is allowed.' };
  }
  if (blocked) {
    return { available: false, code: 'blocked', message: 'This room is temporarily blocked. Every time request is unavailable.' };
  }
  for (const booking of existing) {
    if (!Array.isArray(booking) || booking.length !== 2 || !booking.every(Number.isInteger) || !(0 <= booking[0] && booking[0] < booking[1] && booking[1] <= 1440)) {
      return { available: false, code: 'data', message: 'The room data is invalid.' };
    }
  }
  for (const booking of existing) {
    if (start < booking[1] && end > booking[0]) {
      return { available: false, code: 'overlap', message: 'The requested time overlaps an existing booking.' };
    }
  }
  return { available: true, code: 'available', message: 'No existing booking overlaps this time. This check does not reserve the room.' };
}

export function canBook(start, end, now, blocked, existing) {
  return validateRequest(start, end, now, blocked, existing).available;
}

export function parseTime(value) {
  if (typeof value !== 'string') return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 24 || minutes > 59 || (hours === 24 && minutes !== 0)) return null;
  return hours * 60 + minutes;
}
