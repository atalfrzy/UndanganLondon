import type { EventConfig } from '../wedding.config'


function toIcsDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

function eventEnd(event: EventConfig): Date {
  const start = new Date(event.dateISO)
  const minutes = event.durationMinutes
  return new Date(start.getTime() + minutes * 60_000)
}

export function buildGoogleCalendarUrl(event: EventConfig, title: string): string {
  const start = new Date(event.dateISO)
  const end = eventEnd(event)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toIcsDate(start)}/${toIcsDate(end)}`,
    details: `${event.title} — ${event.venue}. ${event.address}`,
    location: `${event.venue}, ${event.address}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

export function buildIcs(events: EventConfig[], coupleName: string): string {
  const stamp = toIcsDate(new Date())
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    `PRODID:-//A London Love Story//${escapeIcsText(coupleName)}//ID`,
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`Pernikahan ${coupleName}`)}`,
  ]

  events.forEach((event) => {
    const start = new Date(event.dateISO)
    const end = eventEnd(event)
    lines.push(
      'BEGIN:VEVENT',
      `UID:${event.id}-${toIcsDate(start)}-london@undangan`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${toIcsDate(start)}`,
      `DTEND:${toIcsDate(end)}`,
      `SUMMARY:${escapeIcsText(`${event.title} — ${coupleName}`)}`,
      `LOCATION:${escapeIcsText(`${event.venue}, ${event.address}`)}`,
      `DESCRIPTION:${escapeIcsText(
        `Dengan penuh syukur kami mengundang Anda untuk hadir di ${event.title}. ${event.venue}, ${event.address}.`,
      )}`,
      'END:VEVENT',
    )
  })

  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

export function downloadCalendarFile(events: EventConfig[], coupleName: string): void {
  const ics = buildIcs(events, coupleName)
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `pernikahan-${coupleName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.setTimeout(() => URL.revokeObjectURL(url), 1500)
}
