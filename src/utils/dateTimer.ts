import { EventItem } from '../types';

/**
 * Parses an event date string and optional time range string into a JavaScript Date object.
 * Supports formats like:
 * - "September 05, 2026", "09:00 AM – 03:30 PM"
 * - "August 28, 2026", "10:30 AM"
 * - "2026-09-18", "10:00"
 */
export function parseEventDate(dateStr: string, timeStr?: string): Date {
  if (!dateStr) return new Date();

  try {
    // Check if dateStr is already ISO
    if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) {
      const parsedIso = new Date(dateStr);
      if (!isNaN(parsedIso.getTime())) {
        return parsedIso;
      }
    }

    // Clean up date string
    const cleanDate = dateStr.trim();
    
    // Extract starting time from timeStr e.g. "09:00 AM – 03:30 PM" => "09:00 AM"
    let startTime = "09:00 AM";
    if (timeStr) {
      const timeParts = timeStr.split(/–|-|to/i);
      if (timeParts.length > 0 && timeParts[0].trim()) {
        startTime = timeParts[0].trim();
      }
    }

    // Try standard Date.parse with concatenated string
    const fullDateString = `${cleanDate} ${startTime}`;
    const parsed = new Date(fullDateString);
    if (!isNaN(parsed.getTime())) {
      return parsed;
    }

    // Fallback: parse month name, day, year
    const monthNames: Record<string, number> = {
      january: 0, jan: 0,
      february: 1, feb: 1,
      march: 2, mar: 2,
      april: 3, apr: 3,
      may: 4,
      june: 5, jun: 5,
      july: 6, jul: 6,
      august: 7, aug: 7,
      september: 8, sep: 8, sept: 8,
      october: 9, oct: 9,
      november: 10, nov: 10,
      december: 11, dec: 11,
    };

    const match = cleanDate.match(/([a-zA-Z]+)\s+(\d{1,2})(?:st|nd|rd|th)?,?\s*(\d{4})?/);
    if (match) {
      const monthKey = match[1].toLowerCase();
      const month = monthNames[monthKey] !== undefined ? monthNames[monthKey] : 7;
      const day = parseInt(match[2], 10) || 1;
      const year = match[3] ? parseInt(match[3], 10) : 2026;

      let hours = 9;
      let minutes = 0;

      const timeMatch = startTime.match(/(\d{1,2}):?(\d{2})?\s*(AM|PM)?/i);
      if (timeMatch) {
        hours = parseInt(timeMatch[1], 10);
        minutes = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
        const isPM = timeMatch[3] && timeMatch[3].toUpperCase() === 'PM';
        const isAM = timeMatch[3] && timeMatch[3].toUpperCase() === 'AM';
        if (isPM && hours < 12) hours += 12;
        if (isAM && hours === 12) hours = 0;
      }

      return new Date(year, month, day, hours, minutes, 0);
    }

    return new Date(cleanDate);
  } catch (err) {
    console.warn('Could not parse event date:', dateStr, timeStr, err);
    return new Date();
  }
}

export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  isPast: boolean;
  isToday: boolean;
  isLiveNow: boolean;
  isImminent: boolean; // within 24 hours
  isExpiredPast24Hours: boolean; // True if more than 24 hours have elapsed after the event/timer
  hoursSinceConclusion?: number;
  percentageElapsed?: number;
}

/**
 * Calculates live remaining countdown time relative to target date.
 * Enforces the 24-hour expiration rule: after 24 hours post-event, isExpiredPast24Hours is true.
 */
export function getCountdown(targetDate: Date, durationHours: number = 4): CountdownResult {
  const now = new Date();
  const diffMs = targetDate.getTime() - now.getTime();
  const totalSeconds = Math.floor(diffMs / 1000);

  // Check if event is happening today
  const isSameDay = 
    now.getFullYear() === targetDate.getFullYear() &&
    now.getMonth() === targetDate.getMonth() &&
    now.getDate() === targetDate.getDate();

  // Check if currently live (between start and start + durationHours)
  const eventEndTime = targetDate.getTime() + durationHours * 60 * 60 * 1000;
  const isLiveNow = now.getTime() >= targetDate.getTime() && now.getTime() <= eventEndTime;

  // Calculate elapsed time after the event
  const postEventMs = now.getTime() - targetDate.getTime();
  const hoursSinceStart = postEventMs / (1000 * 60 * 60);
  const isExpiredPast24Hours = hoursSinceStart > 24;

  if (totalSeconds <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalSeconds: 0,
      isPast: !isLiveNow,
      isToday: isSameDay,
      isLiveNow,
      isImminent: false,
      isExpiredPast24Hours,
      hoursSinceConclusion: Math.max(0, Math.floor(hoursSinceStart)),
    };
  }

  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.floor(totalSeconds % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
    totalSeconds,
    isPast: false,
    isToday: isSameDay,
    isLiveNow: false,
    isImminent: days === 0 && hours < 24,
    isExpiredPast24Hours: false,
  };
}

/**
 * Determines whether an event timer is active or should be removed.
 * Returns FALSE if more than 24 hours have passed since the event start.
 */
export function isEventTimerActive(dateStr: string, timeStr?: string, maxPostEventHours: number = 24): boolean {
  if (!dateStr) return false;
  const targetDate = parseEventDate(dateStr, timeStr);
  const now = new Date();
  
  // Future event: definitely active
  if (targetDate.getTime() > now.getTime()) {
    return true;
  }
  
  // Past event: active ONLY if within 24 hours after target date/time
  const elapsedMs = now.getTime() - targetDate.getTime();
  const elapsedHours = elapsedMs / (1000 * 60 * 60);
  
  return elapsedHours <= maxPostEventHours;
}

/**
 * Formats countdown result into a clean, human-readable string.
 */
export function formatCountdownBadge(countdown: CountdownResult): string {
  if (countdown.isLiveNow) return '🔴 Live In Session';
  if (countdown.isPast) return 'Concluded';
  if (countdown.isToday) return `Today in ${countdown.hours}h ${countdown.minutes}m`;
  if (countdown.days === 0) return `In ${countdown.hours}h ${countdown.minutes}m ${countdown.seconds}s`;
  if (countdown.days === 1) return `Tomorrow (${countdown.hours}h left)`;
  return `${countdown.days} days ${countdown.hours}h left`;
}

/**
 * Generates an RFC 5545 standard .ics iCalendar file content with automated reminder alarms
 */
export function generateCalendarIcs(event: EventItem, clubEmail: string = "rotaract@snsct.edu.in"): string {
  const startDate = parseEventDate(event.date, event.time);
  const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000); // 4 hour duration

  const formatIcsDate = (date: Date) => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const dtStart = formatIcsDate(startDate);
  const dtEnd = formatIcsDate(endDate);
  const dtStamp = formatIcsDate(new Date());

  const cleanDescription = (event.shortDescription || event.fullDescription || '')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');

  const cleanVenue = (event.venue || 'SNS College of Technology, Coimbatore')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rotaract Club of SNS College of Technology//Rotaract District 3206 Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:RCSNSCT Events',
    'X-WR-TIMEZONE:Asia/Kolkata',
    'BEGIN:VEVENT',
    `UID:rcsnsct-event-${event.id}-${startDate.getTime()}@snsct.edu.in`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${event.title} [Rotaract Club SNSCT]`,
    `DESCRIPTION:${cleanDescription}\\n\\nAvenue: ${event.avenue}\\nTheme: ${event.theme || 'ORCA - One Ripple Countless Action'}\\nOrganized by Rotaract Club of SNS College of Technology (Rotaract District 3206)`,
    `LOCATION:${cleanVenue}`,
    `ORGANIZER;CN="Rotaract Club of SNSCT":mailto:${clubEmail}`,
    'STATUS:CONFIRMED',
    // 24 Hour Prior Reminder
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:Reminder: ${event.title} starts tomorrow!`,
    'END:VALARM',
    // 1 Hour Prior Reminder
    'BEGIN:VALARM',
    'TRIGGER:-PT1H',
    'ACTION:DISPLAY',
    `DESCRIPTION:Reminder: ${event.title} starts in 1 hour at ${cleanVenue}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

/**
 * Downloads a .ics file directly in the user's browser.
 */
export function downloadIcsFile(event: EventItem): void {
  const icsData = generateCalendarIcs(event);
  const blob = new Blob([icsData], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${event.id}-reminder.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates a direct Google Calendar web link.
 */
export function getGoogleCalendarUrl(event: EventItem): string {
  const startDate = parseEventDate(event.date, event.time);
  const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000);

  const formatGCalDate = (date: Date) => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const dates = `${formatGCalDate(startDate)}/${formatGCalDate(endDate)}`;
  const title = encodeURIComponent(`${event.title} - Rotaract Club SNSCT`);
  const details = encodeURIComponent(
    `${event.shortDescription}\n\nAvenue: ${event.avenue}\nTheme: ${event.theme || 'ORCA'}\nOrganized by Rotaract Club of SNS College of Technology (Rotaract District 3206)`
  );
  const location = encodeURIComponent(event.venue || 'SNS College of Technology, Coimbatore');

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}
