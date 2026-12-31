import { BoardMember, GeneralBoardMember, AvenueDetail, ScrapbookEdition, EventItem, AvenueType } from '../types';
import { BOARD_MEMBERS, GENERAL_BOARD_MEMBERS, AVENUES, CLUB_INFO, SCRAPBOOK_EDITIONS, EVENTS } from '../data/clubData';
import { extractGoogleDriveId } from '../utils/imageUrl';

export const OFFICIAL_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1h_BC3yMSmGGB69Hpmc5Flu1Y6vGCvJwmRZHI7reMDl0/edit?usp=sharing';
export const OFFICIAL_SHEET_ID = '1h_BC3yMSmGGB69Hpmc5Flu1Y6vGCvJwmRZHI7reMDl0';

export interface RawSheetRow {
  sno: string;
  name: string;
  photoUrl: string;
  email?: string;
  linkedin?: string;
}

export interface RawScrapbookEntry {
  year: string;
  driveUrl: string;
  driveId: string;
  title?: string;
  rowNumber: number;
}

export interface RawSheetEvent {
  portfolioAvenue: string;
  eventName: string;
  eventDate?: string;
  posterUrl?: string;
  posterDriveId?: string;
  photoUrl?: string;
  photoDriveId?: string;
  rowNumber: number;
}

export interface SyncedDataResult {
  boardMembers: BoardMember[];
  generalBoardMembers: GeneralBoardMember[];
  avenues: AvenueDetail[];
  events: EventItem[];
  scrapbookEditions: ScrapbookEdition[];
  clubLogoUrl?: string;
  lastUpdated: Date;
}

/**
 * Standard robust CSV row parser
 */
function parseCSV(text: string): string[][] {
  const lines: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        cell += '"';
        i++; // skip next quote
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(cell.trim());
      cell = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
      row.push(cell.trim());
      if (row.some(c => c.length > 0)) {
        lines.push(row);
      }
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    if (row.some(c => c.length > 0)) {
      lines.push(row);
    }
  }

  return lines;
}

/**
 * Helper to extract tenure year (e.g., '2025–2026', '2024–2025', '2023–2024') from row text
 */
export function extractTenureYearFromText(text: string): string | null {
  if (!text) return null;
  const rangeMatch = text.match(/(20\d{2})\s*[-–—/]\s*(20\d{2}|\d{2})/);
  if (rangeMatch) {
    const y1 = rangeMatch[1];
    let y2 = rangeMatch[2];
    if (y2.length === 2) y2 = '20' + y2;
    return `${y1}–${y2}`;
  }
  const singleMatch = text.match(/(20\d{2})/);
  if (singleMatch) {
    const y1 = parseInt(singleMatch[1], 10);
    return `${y1}–${y1 + 1}`;
  }
  return null;
}

/**
 * Robust date parser supporting DD.MM.YYYY, DD/MM/YYYY, DD-MM-YYYY, YYYY-MM-DD, and Named dates
 */
export function parseEventDateString(str: string): string | null {
  if (!str) return null;
  const trimmed = str.trim();
  
  // Format: DD.MM.YYYY or DD/MM/YYYY or DD-MM-YYYY
  const dmyMatch = trimmed.match(/\b(\d{1,2})[./-](\d{1,2})[./-](\d{2,4})\b/);
  if (dmyMatch) {
    const day = parseInt(dmyMatch[1], 10);
    const month = parseInt(dmyMatch[2], 10);
    let year = parseInt(dmyMatch[3], 10);
    if (year < 100) year += 2000;
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const dayStr = day < 10 ? `0${day}` : `${day}`;
      return `${months[month - 1]} ${dayStr}, ${year}`;
    }
  }

  // Format: YYYY-MM-DD
  const ymdMatch = trimmed.match(/\b(\d{4})[./-](\d{1,2})[./-](\d{1,2})\b/);
  if (ymdMatch) {
    const year = parseInt(ymdMatch[1], 10);
    const month = parseInt(ymdMatch[2], 10);
    const day = parseInt(ymdMatch[3], 10);
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      const dayStr = day < 10 ? `0${day}` : `${day}`;
      return `${months[month - 1]} ${dayStr}, ${year}`;
    }
  }

  // Format: Month DD, YYYY or DD Month YYYY
  const namedMatch = trimmed.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})(?:st|nd|rd|th)?(?:,)?\s*(\d{4})?\b/i);
  if (namedMatch) {
    return namedMatch[0];
  }

  const dMonthMatch = trimmed.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s*(\d{4})?\b/i);
  if (dMonthMatch) {
    const day = parseInt(dMonthMatch[1], 10);
    const monthStr = dMonthMatch[2];
    const year = dMonthMatch[3] || '2026';
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    return `${monthStr} ${dayStr}, ${year}`;
  }

  return null;
}

/**
 * Normalize any avenue name from raw sheet inputs
 */
export function normalizeAvenueName(raw: string): AvenueType {
  const s = (raw || '').toLowerCase().trim();
  if (s.includes('comm')) return 'Community Service';
  if (s.includes('club')) return 'Club Service';
  if (s.includes('prof') || s.includes('learning')) return 'Professional Service';
  if (s.includes('inter') || s.includes('isd') || s.includes('fellow')) return 'International Service';
  if (s.includes('dpp') || s.includes('district')) return 'DPP';
  return 'Club Service';
}

/**
 * Check if string matches a known portfolio avenue
 */
export function isKnownAvenueString(txt: string): boolean {
  const lower = (txt || '').toLowerCase().trim();
  return (
    lower === 'club service' ||
    lower === 'community service' ||
    lower === 'professional service' ||
    lower === 'professional development' ||
    lower === 'international service' ||
    lower === 'dpp' ||
    lower === 'district priority project' ||
    lower === 'district priority projects' ||
    lower === 'isd'
  );
}

/**
 * Default fallback poster by avenue
 */
function getAvenuePosterFallback(avenue: AvenueType): string {
  switch (avenue) {
    case 'Community Service': return '/assets/events/event3.jpg';
    case 'Club Service': return '/assets/events/event5.jpg';
    case 'Professional Service':
    case 'Professional Development': return '/assets/events/event2.jpg';
    case 'International Service': return '/assets/events/event4.jpg';
    case 'DPP': return '/assets/events/event1.jpg';
    default: return '/assets/events/event1.jpg';
  }
}

/**
 * Fetch raw sheet data with fallbacks across GViz and export CSV endpoints
 */
export async function fetchRawSheetData(sheetId: string = OFFICIAL_SHEET_ID): Promise<{
  rows: RawSheetRow[];
  scrapbookEntries: RawScrapbookEntry[];
  sheetEvents: RawSheetEvent[];
  logoUrl?: string;
}> {
  const timestamp = Date.now();
  const endpoints = [
    `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&tq=&_nocache=${timestamp}`,
    `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&_nocache=${timestamp}`,
    `https://docs.google.com/spreadsheets/d/${sheetId}/pub?output=csv&_nocache=${timestamp}`
  ];

  let rawCsvText = '';
  let lastError: Error | null = null;

  for (const url of endpoints) {
    try {
      const response = await fetch(url, {
        method: 'GET',
        cache: 'no-cache',
        headers: {
          'Accept': 'text/csv, text/plain, */*'
        }
      });

      if (response.ok) {
        const text = await response.text();
        if (text && (text.includes('NAME') || text.includes('PHOTO') || text.includes('drive.google.com') || text.includes('portfolio') || text.includes('event'))) {
          rawCsvText = text;
          break;
        }
      }
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }

  if (!rawCsvText) {
    throw lastError || new Error('Could not fetch data from Google Sheet endpoints');
  }

  const parsedMatrix = parseCSV(rawCsvText);
  if (parsedMatrix.length < 2) {
    return { rows: [], scrapbookEntries: [], sheetEvents: [] };
  }

  // Find header column indices (check row 0 and row 1)
  const headerRow0 = (parsedMatrix[0] || []).map(h => (h || '').toUpperCase().trim());
  const headerRow1 = (parsedMatrix[1] || []).map(h => (h || '').toUpperCase().trim());

  let snoIdx = headerRow0.findIndex(h => h.includes('S') && h.includes('NO'));
  let nameIdx = headerRow0.findIndex(h => h === 'NAME' || (h.includes('NAME') && !h.includes('EVENT')));
  let photoIdx = headerRow0.findIndex(h => h.includes('PHOTO') || h.includes('IMAGE'));
  let mailIdx = headerRow0.findIndex(h => h.includes('MAIL') || h.includes('EMAIL'));
  let linkedinIdx = headerRow0.findIndex(h => h.includes('LINKEDIN'));
  
  // Scrapbook columns in Google Sheet
  let yearIdx = headerRow0.findIndex(h => h.includes('YEAR'));
  let scrapLinkIdx = headerRow0.findIndex(h => h.includes('SCARP') || h.includes('SCRAP'));

  // Event / Portfolio columns in Google Sheet (date, portfolio, event, event postres, event photos)
  let eventDateIdx = headerRow1.findIndex(h => h === 'DATE' || h.includes('DATE'));
  if (eventDateIdx === -1) eventDateIdx = headerRow0.findIndex(h => h === 'DATE' || h.includes('DATE'));

  let eventPortfolioIdx = headerRow1.findIndex(h => h.includes('PORTFOLIO') || h.includes('AVENUE'));
  if (eventPortfolioIdx === -1) eventPortfolioIdx = headerRow0.findIndex(h => h.includes('PORTFOLIO') || h.includes('AVENUE'));

  let eventNameIdx = headerRow1.findIndex(h => h.includes('EVENT') && !h.includes('POSTER') && !h.includes('POSTRE') && !h.includes('PHOTO'));
  if (eventNameIdx === -1) eventNameIdx = headerRow0.findIndex(h => h.includes('EVENT') && !h.includes('POSTER') && !h.includes('POSTRE') && !h.includes('PHOTO'));

  let eventPosterIdx = headerRow1.findIndex(h => h.includes('POSTER') || h.includes('POSTRE'));
  if (eventPosterIdx === -1) eventPosterIdx = headerRow0.findIndex(h => h.includes('POSTER') || h.includes('POSTRE'));

  let eventPhotosIdx = headerRow1.findIndex(h => (h.includes('PHOTO') || h.includes('IMAGE')) && h !== 'PHOTO');
  if (eventPhotosIdx === -1) eventPhotosIdx = headerRow0.findIndex(h => h.includes('EVENT PHOTO') || h.includes('PHOTOS'));

  if (snoIdx === -1) snoIdx = 0;
  if (nameIdx === -1) nameIdx = 1;
  if (photoIdx === -1) photoIdx = 2;
  if (mailIdx === -1) mailIdx = 3;
  if (linkedinIdx === -1) linkedinIdx = 4;
  if (yearIdx === -1) yearIdx = 7;
  if (scrapLinkIdx === -1) scrapLinkIdx = 8;
  if (eventDateIdx === -1) eventDateIdx = 10;
  if (eventPortfolioIdx === -1) eventPortfolioIdx = 11;
  if (eventNameIdx === -1) eventNameIdx = 12;
  if (eventPosterIdx === -1) eventPosterIdx = 13;
  if (eventPhotosIdx === -1) eventPhotosIdx = 14;

  const rows: RawSheetRow[] = [];
  const scrapbookEntries: RawScrapbookEntry[] = [];
  const sheetEvents: RawSheetEvent[] = [];
  let logoUrl: string | undefined;

  for (let i = 1; i < parsedMatrix.length; i++) {
    const row = parsedMatrix[i];
    const sno = (row[snoIdx] || '').trim();
    const nameStr = (row[nameIdx] || '').trim();
    const photoStr = (row[photoIdx] || '').trim();
    const mailStr = mailIdx < row.length ? (row[mailIdx] || '').trim() : '';
    const linkedinStr = linkedinIdx < row.length ? (row[linkedinIdx] || '').trim() : '';

    // =========================================================================
    // 1. CHECK FOR CLUB LOGO
    // =========================================================================
    if (nameStr.toUpperCase() === 'LOGO' || (sno === '' && nameStr.toUpperCase() === 'LOGO')) {
      const logoDriveId = extractGoogleDriveId(photoStr) || extractGoogleDriveId(nameStr);
      if (logoDriveId) {
        logoUrl = `https://lh3.googleusercontent.com/d/${logoDriveId}`;
      } else if (photoStr) {
        logoUrl = photoStr;
      }
    }

    // =========================================================================
    // 2. EXTRACT MEMBER DATA (Columns 0-4)
    // =========================================================================
    const isMemberRow = (/^\d+$/.test(sno) && parseInt(sno, 10) >= 1 && parseInt(sno, 10) <= 35) ||
      (nameStr && (nameStr.toLowerCase().includes('rtr') || nameStr.toLowerCase().includes('coordinator') || nameStr.toLowerCase().includes('advisor')));

    if (isMemberRow && nameStr && nameStr.toUpperCase() !== 'LOGO') {
      rows.push({
        sno: sno.replace(/[^0-9]/g, '') || `${i}`,
        name: nameStr,
        photoUrl: photoStr,
        email: mailStr || undefined,
        linkedin: linkedinStr || undefined
      });
    }

    // =========================================================================
    // 3. EXTRACT SCRAPBOOK DATA (Columns 7-8: YEAR, Scarp book link)
    // =========================================================================
    const yearCell = yearIdx < row.length ? (row[yearIdx] || '').trim() : '';
    const scrapLinkCell = scrapLinkIdx < row.length ? (row[scrapLinkIdx] || '').trim() : '';
    
    // Check specific scrap columns first
    const scrapDriveId = extractGoogleDriveId(scrapLinkCell) || extractGoogleDriveId(yearCell);
    if (scrapDriveId) {
      const detectedYear = extractTenureYearFromText(yearCell) || extractTenureYearFromText(scrapLinkCell) || '2025–2026';
      scrapbookEntries.push({
        year: detectedYear,
        driveUrl: scrapLinkCell.startsWith('http') ? scrapLinkCell : `https://drive.google.com/file/d/${scrapDriveId}/view?usp=sharing`,
        driveId: scrapDriveId,
        title: `Official Club Scrap Book ${detectedYear}`,
        rowNumber: i
      });
    }

    // =========================================================================
    // 4. EXTRACT PORTFOLIO EVENTS (Columns 10-14: date, portfolio, event, posters, photos)
    // =========================================================================
    const eventDateCell = eventDateIdx < row.length ? (row[eventDateIdx] || '').trim() : '';
    const eventPortfolioCell = eventPortfolioIdx < row.length ? (row[eventPortfolioIdx] || '').trim() : '';
    const eventNameCell = eventNameIdx < row.length ? (row[eventNameIdx] || '').trim() : '';
    const eventPosterCell = eventPosterIdx < row.length ? (row[eventPosterIdx] || '').trim() : '';
    const eventPhotosCell = eventPhotosIdx < row.length ? (row[eventPhotosIdx] || '').trim() : '';

    if (
      eventNameCell && 
      eventNameCell.toLowerCase() !== 'event' && 
      eventNameCell.toLowerCase() !== 'event ' && 
      !eventNameCell.startsWith('http')
    ) {
      const detectedDate = parseEventDateString(eventDateCell) || eventDateCell || undefined;
      const posterDriveId = extractGoogleDriveId(eventPosterCell);
      const detectedPoster = posterDriveId
        ? `https://lh3.googleusercontent.com/d/${posterDriveId}`
        : (eventPosterCell.startsWith('http') ? eventPosterCell : undefined);

      const photoDriveId = extractGoogleDriveId(eventPhotosCell);
      const detectedPhoto = photoDriveId
        ? `https://lh3.googleusercontent.com/d/${photoDriveId}`
        : (eventPhotosCell.startsWith('http') ? eventPhotosCell : undefined);

      sheetEvents.push({
        portfolioAvenue: eventPortfolioCell || 'Club Service',
        eventName: eventNameCell.trim(),
        eventDate: detectedDate,
        posterUrl: detectedPoster,
        posterDriveId: posterDriveId || undefined,
        photoUrl: detectedPhoto,
        photoDriveId: photoDriveId || undefined,
        rowNumber: i
      });
    }
  }

  return { rows, scrapbookEntries, sheetEvents, logoUrl };
}

/**
 * Backward-compatible wrapper for raw sheet rows
 */
export async function fetchRawSheetRows(sheetId: string = OFFICIAL_SHEET_ID): Promise<RawSheetRow[]> {
  const { rows } = await fetchRawSheetData(sheetId);
  return rows;
}

/**
 * Normalize any person name string for accurate matching across Google Sheet rows:
 * - strips prefixes/honorifics (Rtr, Rtr., Rtn, Rtn., PP, PP., IPP, IPP., Dr, Dr., Prof)
 * - strips leading and trailing numbers, dots, dashes
 * - collapses spaces
 */
export function normalizePersonName(name: string): string {
  if (!name) return '';
  return name
    .toLowerCase()
    .replace(/^[\d\s.\-–—]+|[\d.]+$/g, '')
    .replace(/\b(rtr|rtn|pp|ipp|dr|prof)\b\.?/gi, '')
    .replace(/[^a-z0-9]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Clean up name and role strings from entries like "2. Vishal P C - secretary- admin"
 */
export function parseNameAndRole(rawName: string): { cleanName: string; extractedRole?: string } {
  let text = rawName.replace(/^[\s.\d]+/, '').trim(); // Remove leading numbers and dots

  if (text.includes(' - ')) {
    const parts = text.split(' - ');
    const namePart = parts[0].trim();
    const rolePart = parts.slice(1).join(' - ').trim();
    return { cleanName: namePart, extractedRole: rolePart };
  }

  if (text.includes(' – ')) {
    const parts = text.split(' – ');
    const namePart = parts[0].trim();
    const rolePart = parts.slice(1).join(' – ').trim();
    return { cleanName: namePart, extractedRole: rolePart };
  }

  return { cleanName: text };
}

/**
 * Find matching member index in board members list with high confidence
 */
export function findMatchingMemberIndex(
  rawName: string,
  extractedRole: string | undefined,
  boardMembers: BoardMember[]
): number {
  const normSearchName = normalizePersonName(rawName);
  if (!normSearchName) return -1;

  const searchWords = normSearchName.split(' ').filter(w => w.length >= 2);
  const primarySearchToken = searchWords[0] || '';

  let bestIndex = -1;
  let bestScore = 0;

  for (let i = 0; i < boardMembers.length; i++) {
    const member = boardMembers[i];
    const normMemberName = normalizePersonName(member.name);
    const memberWords = normMemberName.split(' ').filter(w => w.length >= 2);
    const primaryMemberToken = memberWords[0] || '';

    // Exact normalized name match
    if (normSearchName === normMemberName) {
      return i;
    }

    let score = 0;

    // Primary first-name token match
    if (primarySearchToken && primaryMemberToken) {
      if (primarySearchToken === primaryMemberToken) {
        score += 50;
      } else if (primarySearchToken.startsWith(primaryMemberToken) || primaryMemberToken.startsWith(primarySearchToken)) {
        score += 40;
      } else if (
        (primarySearchToken.includes('gokul') && primaryMemberToken.includes('gokul')) ||
        (primarySearchToken.includes('vishnu') && primaryMemberToken.includes('vishnu')) ||
        (primarySearchToken.includes('vishal') && primaryMemberToken.includes('vishal')) ||
        (primarySearchToken.includes('smiyla') && primaryMemberToken.includes('smiyla')) ||
        (primarySearchToken.includes('sanjay') && primaryMemberToken.includes('sanjay')) ||
        (primarySearchToken.includes('pradeep') && primaryMemberToken.includes('pradeep')) ||
        (primarySearchToken.includes('maneesh') && primaryMemberToken.includes('maneesh')) ||
        (primarySearchToken.includes('dharani') && primaryMemberToken.includes('dharani')) ||
        (primarySearchToken.includes('patta') && primaryMemberToken.includes('patta'))
      ) {
        score += 50;
      }
    }

    // Word tokens overlap
    for (const sw of searchWords) {
      if (memberWords.some(mw => mw === sw || (mw.length >= 4 && sw.length >= 4 && (mw.includes(sw) || sw.includes(mw))))) {
        score += 20;
      }
    }

    // Role keyword matching if extractedRole is provided
    if (extractedRole && member.role) {
      const normExtractedRole = extractedRole.toLowerCase().replace(/[^a-z]/g, ' ');
      const normMemberRole = member.role.toLowerCase().replace(/[^a-z]/g, ' ');
      const roleWords = normExtractedRole.split(' ').filter(w => w.length >= 4);
      for (const rw of roleWords) {
        if (normMemberRole.includes(rw)) {
          score += 15;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIndex = i;
    }
  }

  // Require minimum confidence threshold of 40 to prevent false positives
  return bestScore >= 40 ? bestIndex : -1;
}

/**
 * Fetch and merge Google Spreadsheet records into full club data structures including Scrapbooks
 */
export async function syncClubDataFromSheet(sheetId: string = OFFICIAL_SHEET_ID): Promise<SyncedDataResult> {
  const { rows, scrapbookEntries, sheetEvents, logoUrl } = await fetchRawSheetData(sheetId);
  
  const updatedBoardMembers: BoardMember[] = [...BOARD_MEMBERS];
  const updatedGeneralBoardMembers: GeneralBoardMember[] = [...GENERAL_BOARD_MEMBERS];
  const updatedAvenues: AvenueDetail[] = [...AVENUES];
  let updatedScrapbooks: ScrapbookEdition[] = [...SCRAPBOOK_EDITIONS];

  // 1. Process Member Rows with precise name and role matching
  rows.forEach((row) => {
    const { cleanName, extractedRole } = parseNameAndRole(row.name);
    const driveId = extractGoogleDriveId(row.photoUrl);
    const effectivePhotoUrl = driveId 
      ? `https://lh3.googleusercontent.com/d/${driveId}` 
      : (row.photoUrl || undefined);

    if (!cleanName) return;

    // Find the exact matching board member
    const targetIndex = findMatchingMemberIndex(cleanName, extractedRole, updatedBoardMembers);

    if (targetIndex >= 0 && targetIndex < updatedBoardMembers.length) {
      const existing = updatedBoardMembers[targetIndex];
      updatedBoardMembers[targetIndex] = {
        ...existing,
        photoUrl: effectivePhotoUrl || existing.photoUrl,
        driveId: driveId || existing.driveId,
        email: row.email ? row.email.trim() : existing.email,
        linkedin: row.linkedin && row.linkedin.trim().length > 5 ? (row.linkedin.trim().startsWith('http') ? row.linkedin.trim() : `https://${row.linkedin.trim()}`) : existing.linkedin
      };
    }
  });

  // 2. Update Avenue Director Photos based on updated Board Members
  updatedAvenues.forEach((avenue, idx) => {
    let matchedMember: BoardMember | undefined;
    if (avenue.id === 'Community Service') {
      matchedMember = updatedBoardMembers.find(m => m.name.toLowerCase().includes('pradeep'));
    } else if (avenue.id === 'Club Service') {
      matchedMember = updatedBoardMembers.find(m => m.name.toLowerCase().includes('sanjay'));
    } else if (avenue.id === 'Professional Development' || avenue.id === 'Professional Service') {
      matchedMember = updatedBoardMembers.find(m => m.name.toLowerCase().includes('rakshana'));
    } else if (avenue.id === 'International Service') {
      matchedMember = updatedBoardMembers.find(m => m.name.toLowerCase().includes('rosvi'));
    } else if (avenue.id === 'DPP') {
      matchedMember = updatedBoardMembers.find(m => m.name.toLowerCase().includes('navaneedhan'));
    }

    if (matchedMember && matchedMember.photoUrl) {
      updatedAvenues[idx] = {
        ...avenue,
        directorPhoto: matchedMember.photoUrl,
        directorName: matchedMember.name
      };
    }
  });

  // 3. Process Live Portfolio Events from Google Sheet
  const updatedEvents: EventItem[] = [...EVENTS];
  
  if (sheetEvents && sheetEvents.length > 0) {
    sheetEvents.forEach((sheetEvt) => {
      const normalizedAvenue = normalizeAvenueName(sheetEvt.portfolioAvenue);
      const clean = sheetEvt.eventName.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
      
      // Precise matcher avoiding cross-collision between Uyir Alai and Uyiralai Phase 2 or Paathai
      let matchedIdx = -1;

      if (clean.includes('detective')) {
        matchedIdx = updatedEvents.findIndex(e => e.id === 'the-detective-scroll');
      } else if (clean.includes('femora') || clean.includes('frmora')) {
        matchedIdx = updatedEvents.findIndex(e => e.id === 'femora-phase-2');
      } else if (clean.includes('thirai')) {
        matchedIdx = updatedEvents.findIndex(e => e.id === 'thirai-minnal');
      } else if (clean.includes('mind')) {
        matchedIdx = updatedEvents.findIndex(e => e.id === 'mind-matters');
      } else if (clean.includes('dheema')) {
        matchedIdx = updatedEvents.findIndex(e => e.id === 'dheema');
      } else if (clean.includes('partha') || clean.includes('paarthaa')) {
        matchedIdx = updatedEvents.findIndex(e => e.id === 'better-call-paarthaa');
      } else if (clean.includes('pathai') || clean.includes('paathai')) {
        matchedIdx = updatedEvents.findIndex(e => e.id === 'pathai');
      } else if (clean.includes('uyir') || clean.includes('uyiralai')) {
        if (clean.includes('phase 2') || clean.includes('phase2') || clean.includes('phase - 2')) {
          matchedIdx = updatedEvents.findIndex(e => e.id === 'uyiralai-phase-2');
        } else {
          matchedIdx = updatedEvents.findIndex(e => e.id === 'uyiralai-dpp' || e.id === 'uyir-alai');
        }
      } else {
        matchedIdx = updatedEvents.findIndex(e => {
          const tClean = e.title.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
          const idClean = e.id.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
          return tClean === clean || idClean === clean;
        });
      }

      if (matchedIdx !== -1) {
        // Update date, poster, and photos if provided
        const existing = updatedEvents[matchedIdx];
        const newPosterUrl = sheetEvt.posterUrl || existing.posterUrl;
        const newPhotoUrl = sheetEvt.photoUrl || existing.photoUrl;
        const newPhotos = Array.from(new Set([
          ...(sheetEvt.photoUrl ? [sheetEvt.photoUrl] : []),
          ...(existing.photos || []),
          ...(existing.photoUrl ? [existing.photoUrl] : [])
        ]));

        updatedEvents[matchedIdx] = {
          ...existing,
          posterUrl: newPosterUrl,
          posterDriveId: sheetEvt.posterDriveId || existing.posterDriveId,
          photoUrl: newPhotoUrl,
          photoDriveId: sheetEvt.photoDriveId || existing.photoDriveId,
          photos: newPhotos.length > 0 ? newPhotos : undefined,
          date: sheetEvt.eventDate || existing.date,
          tags: Array.from(new Set([
            existing.avenue,
            ...(existing.tags || []),
            ...(sheetEvt.eventDate ? [sheetEvt.eventDate] : [])
          ]))
        };
      } else {
        // Create new dynamic event from sheet only if truly unique
        const baseId = sheetEvt.eventName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `event-${sheetEvt.rowNumber}`;
        let newId = baseId;
        let suffix = 1;
        while (updatedEvents.some(e => e.id === newId)) {
          newId = `${baseId}-${suffix++}`;
        }

        const newEvent: EventItem = {
          id: newId,
          title: sheetEvt.eventName,
          avenue: normalizedAvenue,
          date: sheetEvt.eventDate || "August 2026",
          time: "10:00 AM – 04:00 PM",
          venue: "SNS College of Technology & District Arenas",
          isUpcoming: false,
          isFlagship: true,
          shortDescription: `${sheetEvt.eventName} — active initiative executed under ${normalizedAvenue} avenue by Rotaract Club of SNS College of Technology.`,
          fullDescription: `${sheetEvt.eventName} is an impactful initiative organized under the ${normalizedAvenue} portfolio by the Rotaract Club of SNS College of Technology (Rotaract District 3206).`,
          posterUrl: sheetEvt.posterUrl || getAvenuePosterFallback(normalizedAvenue),
          posterDriveId: sheetEvt.posterDriveId,
          photoUrl: sheetEvt.photoUrl,
          photoDriveId: sheetEvt.photoDriveId,
          photos: sheetEvt.photoUrl ? [sheetEvt.photoUrl] : undefined,
          seatsTotal: 150,
          seatsBooked: 150,
          attendeeCount: 140,
          registrationFee: "Free Community Entry",
          leads: [
            { name: "Executive Avenue Director", role: `${normalizedAvenue} Lead` },
            { name: "Rtr. Smiyla Christy S E", role: "President" }
          ],
          impactStats: `${normalizedAvenue} Community Impact • Documented under Rotaract District 3206`,
          tags: [normalizedAvenue, sheetEvt.eventName, sheetEvt.eventDate || "2026-2027"]
        };
        updatedEvents.push(newEvent);
      }
    });
  }

  // 4. Update Avenue keyProjects and counters to match live synced events
  updatedAvenues.forEach((avenue, idx) => {
    const avenueEvents = updatedEvents.filter(e => {
      if (avenue.id === 'Professional Service' || avenue.id === 'Professional Development') {
        return e.avenue === 'Professional Service' || e.avenue === 'Professional Development';
      }
      return e.avenue === avenue.id;
    });

    if (avenueEvents.length > 0) {
      updatedAvenues[idx] = {
        ...avenue,
        keyProjects: avenueEvents.map(evt => ({
          name: evt.title,
          description: evt.shortDescription || `${evt.title} conducted under ${avenue.title} (${evt.date}).`,
          impact: evt.impactStats || `${evt.attendeeCount || 100}+ participants reached`
        })),
        statNumber: String(avenueEvents.length),
        statLabel: avenue.id === 'DPP' ? 'District 3206 Priority Missions' : `${avenue.title} Programs`
      };
    }
  });

  // 5. Process Live Scrapbook Entries from Google Sheet
  if (scrapbookEntries.length > 0) {
    scrapbookEntries.forEach((entry) => {
      const embedUrl = `https://drive.google.com/file/d/${entry.driveId}/preview`;
      const downloadUrl = `https://drive.google.com/uc?export=download&id=${entry.driveId}`;
      const driveUrl = entry.driveUrl.startsWith('http') 
        ? entry.driveUrl 
        : `https://drive.google.com/file/d/${entry.driveId}/view?usp=drive_link`;

      // Check if we have an existing curated edition for this year
      const existingIdx = updatedScrapbooks.findIndex(
        s => s.year === entry.year || 
             s.year.replace(/[–—]/g, '-') === entry.year.replace(/[–—]/g, '-')
      );

      if (existingIdx !== -1) {
        // Merge drive links while preserving curated spreads and metadata
        const existing = updatedScrapbooks[existingIdx];
        updatedScrapbooks[existingIdx] = {
          ...existing,
          driveUrl,
          driveId: entry.driveId,
          embedUrl,
          downloadUrl
        };
      } else {
        // Create new dynamic Scrapbook edition for this year from Google Sheet
        const newEdition: ScrapbookEdition = {
          id: `sb-sheet-${entry.year.replace(/[^a-zA-Z0-9]/g, '')}`,
          year: entry.year,
          title: entry.title || `Official Club Scrap Book ${entry.year}`,
          theme: `Tenure ${entry.year} Archives`,
          president: `Tenure ${entry.year} Leadership`,
          secretary: 'Club Secretariat',
          description: `Official digital scrapbook, event logs, and visual records for tenure ${entry.year} fetched directly from the official club repository.`,
          coverImage: `https://lh3.googleusercontent.com/d/${entry.driveId}`,
          driveUrl,
          driveId: entry.driveId,
          embedUrl,
          downloadUrl,
          totalProjects: 35,
          bloodUnitsCollected: 800,
          citationsCount: 5,
          spreads: [
            {
              pageNumber: 1,
              title: `Tenure ${entry.year} Official Scrapbook Archive`,
              category: "Club Service",
              image: `https://lh3.googleusercontent.com/d/${entry.driveId}`,
              date: `Tenure ${entry.year}`,
              summary: `Complete photographic compilation and administrative archives for tenure ${entry.year}. View the complete high-resolution document in the live embedded reader.`,
              keyHighlights: [
                `Official Google Drive record preserved`,
                `Verified by Rotaract District 3206`,
                `Complete secretarial documentation`
              ]
            }
          ]
        };
        updatedScrapbooks.push(newEdition);
      }
    });
  }

  return {
    boardMembers: updatedBoardMembers,
    generalBoardMembers: updatedGeneralBoardMembers,
    avenues: updatedAvenues,
    events: updatedEvents,
    scrapbookEditions: updatedScrapbooks,
    clubLogoUrl: logoUrl,
    lastUpdated: new Date()
  };
}
