import { AvenueType, EventItem } from '../types';
import { extractGoogleDriveId } from './imageUrl';
import { parseEventDate } from './dateTimer';

export const ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_PATTERN = /^[0-9+\-\s()]{10,20}$/;

export const ALLOWED_AVENUES: AvenueType[] = [
  'Community Service',
  'Club Service',
  'Professional Service',
  'Professional Development',
  'International Service',
  'DPP',
  'Public Relations',
  'Editorial',
];

export const ALLOWED_STUDY_YEARS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Postgraduate (PG)',
] as const;

export type JoinApplicationStatus = 'pending' | 'reviewed' | 'contacted';

export const MAX_LENGTHS = {
  id: 128,
  title: 160,
  clubEventTitle: 180,
  avenue: 60,
  date: 64,
  time: 64,
  venue: 200,
  theme: 160,
  resourcePerson: 160,
  shortDescription: 500,
  fullDescription: 2000,
  url: 2048,
  registrationFee: 120,
  tag: 80,
  maxTags: 10,
  applicantName: 120,
  department: 140,
  email: 180,
  contactNo: 20,
  timestamp: 64,
} as const;

export function isValidDocId(id: string): boolean {
  return typeof id === 'string' && id.length >= 1 && id.length <= MAX_LENGTHS.id && ID_PATTERN.test(id);
}

export function sanitizeDocId(raw: string, fallbackPrefix = 'item'): string {
  const cleaned = (raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
  if (cleaned && isValidDocId(cleaned)) {
    return cleaned;
  }
  return `${fallbackPrefix}-${Date.now().toString(36)}`;
}

export function clampString(value: string | undefined | null, maxLen: number): string {
  if (!value) return '';
  return String(value).trim().slice(0, maxLen);
}

/**
 * Ensures poster URLs are compact cross-device URLs or relative public asset paths
 * and never raw base64 data URIs that exceed Firestore document limits.
 */
export function sanitizePosterUrl(raw: string | undefined | null, fallback = '/assets/events/event1.jpg'): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) {
    return fallback;
  }

  const driveId = extractGoogleDriveId(trimmed);
  if (driveId) {
    const lh3 = `https://lh3.googleusercontent.com/d/${driveId}`;
    return lh3.length <= MAX_LENGTHS.url ? lh3 : fallback;
  }

  if (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  ) {
    return trimmed.length <= MAX_LENGTHS.url ? trimmed : fallback;
  }

  return fallback;
}

export function computeTargetEpochMs(dateStr: string, timeStr?: string): number {
  const parsed = parseEventDate(dateStr, timeStr);
  const ms = parsed.getTime();
  return Number.isFinite(ms) ? ms : Date.now();
}

export interface UpcomingEventDraft {
  id?: string;
  title: string;
  tamilTitle?: string;
  avenue: AvenueType;
  date: string;
  time: string;
  venue: string;
  theme?: string;
  resourcePerson?: string;
  shortDescription?: string;
  fullDescription?: string;
  posterUrl?: string;
  isFlagship?: boolean;
  isUpcoming?: boolean;
  registrationFee?: string;
  tags?: string[];
}

export interface SanitizedUpcomingEventPayload {
  id: string;
  title: string;
  tamilTitle?: string;
  avenue: AvenueType;
  date: string;
  time: string;
  targetEpochMs: number;
  venue: string;
  theme?: string;
  resourcePerson?: string;
  isUpcoming: boolean;
  isFlagship: boolean;
  shortDescription: string;
  fullDescription: string;
  posterUrl: string;
  registrationFee?: string;
  tags: string[];
}

export function validateUpcomingEventInput(draft: UpcomingEventDraft): {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: SanitizedUpcomingEventPayload;
} {
  const errors: Record<string, string> = {};
  const title = clampString(draft.title, MAX_LENGTHS.title);
  const date = clampString(draft.date, MAX_LENGTHS.date);
  const time = clampString(draft.time || '10:30 AM – 01:30 PM', MAX_LENGTHS.time);
  const venue = clampString(draft.venue || 'SNS College of Technology, Coimbatore', MAX_LENGTHS.venue);
  const rawPoster = (draft.posterUrl || '').trim();

  if (title.length < 2) {
    errors.title = 'Please enter an event title (at least 2 characters).';
  }
  if (date.length < 3) {
    errors.date = 'Please select or enter a valid event date.';
  }
  if (!ALLOWED_AVENUES.includes(draft.avenue)) {
    errors.avenue = 'Please select a valid club avenue.';
  }
  if (rawPoster.startsWith('data:') || rawPoster.startsWith('blob:')) {
    errors.posterUrl = 'Please use a public image URL, Google Drive share link, or preset poster so all devices can load it.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const id = draft.id && isValidDocId(draft.id)
    ? draft.id
    : sanitizeDocId(`upcoming-${title}-${Date.now().toString().slice(-4)}`, 'upcoming');

  const safePoster = sanitizePosterUrl(rawPoster, '/assets/events/event1.jpg');
  const shortDescription = clampString(
    draft.shortDescription || `${title} — Upcoming Rotaract event scheduled for ${date}.`,
    MAX_LENGTHS.shortDescription
  );
  const fullDescription = clampString(
    draft.fullDescription ||
      `${title} is organized by the Rotaract Club of SNS College of Technology (Rotaract District 3206) under ${draft.avenue}. Join us on ${date} at ${venue}.`,
    MAX_LENGTHS.fullDescription
  );

  const rawTags = draft.tags && draft.tags.length > 0 ? draft.tags : [draft.avenue, 'Upcoming', date, title];
  const tags = Array.from(
    new Set(rawTags.map((t) => clampString(t, MAX_LENGTHS.tag)).filter(Boolean))
  ).slice(0, MAX_LENGTHS.maxTags);

  const sanitized: SanitizedUpcomingEventPayload = {
    id,
    title,
    avenue: draft.avenue,
    date,
    time,
    targetEpochMs: computeTargetEpochMs(date, time),
    venue,
    isUpcoming: draft.isUpcoming ?? true,
    isFlagship: draft.isFlagship ?? true,
    shortDescription,
    fullDescription,
    posterUrl: safePoster,
    tags,
  };

  const tamilTitle = clampString(draft.tamilTitle, MAX_LENGTHS.title);
  if (tamilTitle) sanitized.tamilTitle = tamilTitle;
  const theme = clampString(draft.theme, MAX_LENGTHS.theme);
  if (theme) sanitized.theme = theme;
  const resourcePerson = clampString(draft.resourcePerson, MAX_LENGTHS.resourcePerson);
  if (resourcePerson) sanitized.resourcePerson = resourcePerson;
  const registrationFee = clampString(draft.registrationFee, MAX_LENGTHS.registrationFee);
  if (registrationFee) sanitized.registrationFee = registrationFee;

  return { valid: true, errors: {}, sanitized };
}

export interface JoinApplicationDraft {
  name: string;
  department: string;
  year: string;
  personalEmail: string;
  contactNo: string;
}

export function validateJoinApplicationInput(draft: JoinApplicationDraft): {
  valid: boolean;
  errors: Record<string, string>;
  sanitized?: {
    name: string;
    department: string;
    year: (typeof ALLOWED_STUDY_YEARS)[number];
    personalEmail: string;
    contactNo: string;
  };
} {
  const errors: Record<string, string> = {};
  const name = clampString(draft.name, MAX_LENGTHS.applicantName);
  const department = clampString(draft.department, MAX_LENGTHS.department);
  const personalEmail = clampString(draft.personalEmail, MAX_LENGTHS.email);
  const contactNo = clampString(draft.contactNo, MAX_LENGTHS.contactNo);
  const year = draft.year;

  if (name.length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (department.length < 2) {
    errors.department = 'Please specify your department.';
  }
  if (!(ALLOWED_STUDY_YEARS as readonly string[]).includes(year)) {
    errors.year = 'Please select your year of study.';
  }
  if (!EMAIL_PATTERN.test(personalEmail)) {
    errors.personalEmail = 'Please enter a valid email address.';
  }
  const digits = contactNo.replace(/\D/g, '');
  if (!PHONE_PATTERN.test(contactNo) || digits.length < 10) {
    errors.contactNo = 'Please enter a valid 10-digit contact number.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      department,
      year: year as (typeof ALLOWED_STUDY_YEARS)[number],
      personalEmail,
      contactNo,
    },
  };
}

/**
 * Deterministic merge priority:
 *   1. Cloud upcoming events (real-time timer updates)
 *   2. Cloud synced club events (sheet mirror)
 *   3. Bundled static base events
 */
export function mergeSyncedEvents(
  baseEvents: EventItem[],
  cloudClubEvents: EventItem[],
  cloudUpcomingEvents: EventItem[]
): EventItem[] {
  const map = new Map<string, EventItem>();
  baseEvents.forEach((evt) => map.set(evt.id, evt));
  cloudClubEvents.forEach((evt) => map.set(evt.id, evt));
  cloudUpcomingEvents.forEach((evt) => map.set(evt.id, evt));
  return Array.from(map.values());
}
