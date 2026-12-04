export function today() { return new Intl.DateTimeFormat('en-CA', {timeZone:'Africa/Kigali',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()); }
export function state(row, day=today()) {
  const s = row.sourceStatus.toLowerCase();
  if (s.includes('excluded')) return 'excluded';
  if (s.includes('closed') || (row.deadline && row.deadline < day && !/priority/i.test(row.deadlineNotes))) return 'closed';
  if (/verif|lead|conflict|unconfirmed|unreadable|removed|priority date passed/.test(s)) return 'verify';
  return 'listed';
}
export function safeUrl(value) {
  try { const u = new URL(value); if (u.protocol !== 'https:') return ''; if (/^(mail|outlook)\./i.test(u.hostname) || /gmail\.com$/i.test(u.hostname)) return ''; u.hash=''; for (const k of [...u.searchParams.keys()]) if (/^(utm_|trk|tracking|refId|trackingId|lipi|midToken|token|auth|session)/i.test(k)) u.searchParams.delete(k); return u.href; } catch { return ''; }
}
export function dateLabel(value) {return value ? new Date(value+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Africa/Kigali'}) : 'Not stated';}
export function daysLeft(date, day=today()) {return date ? Math.round((Date.parse(date+'T00:00:00Z')-Date.parse(day+'T00:00:00Z'))/86400000) : null;}
export const stages = ['Interested','Preparing','Applied','Interview','Offer','Rejected','Withdrawn'];
