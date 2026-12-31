import {
  collection,
  doc,
  getDocs,
  onSnapshot,
  query,
  where,
  limit,
  setDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  Timestamp,
  Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  BoardMember,
  EventItem,
  ScrapbookEdition,
  AvenueType,
} from '../types';
import { syncClubDataFromSheet } from './clubSyncService';
import {
  clampString,
  isValidDocId,
  sanitizeDocId,
  sanitizePosterUrl,
  EMAIL_PATTERN,
  MAX_LENGTHS,
} from '../utils/cloudValidation';

export interface ClubMetaStatus {
  lastSyncedAt?: Date;
  lastTimerUpdatedAt?: Date;
  lastContentUpdatedAt?: Date;
  updatedAt?: Date;
  updatedBy?: string;
  boardCount?: number;
  eventCount?: number;
  scrapbookCount?: number;
  clubLogoUrl?: string;
}

export interface AdminCoordinatorRecord {
  uid: string;
  email?: string;
  role: 'coordinator' | 'admin';
  addedBy: string;
  addedAt?: Date;
}

const CLUB_META_PATH = 'clubMeta';
const CLUB_META_DOC = 'status';
const CLUB_EVENTS_PATH = 'clubEvents';
const CLUB_MEMBERS_PATH = 'clubMembers';
const CLUB_SCRAPBOOKS_PATH = 'clubScrapbooks';
const ADMINS_PATH = 'admins';

function toDate(val: unknown): Date | undefined {
  if (val instanceof Timestamp) return val.toDate();
  return undefined;
}

/**
 * Lightweight 1-document real-time listener notifying all clients whenever the club database or timer updates.
 */
export function subscribeClubMeta(
  onUpdate: (meta: ClubMetaStatus | null) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const ref = doc(db, CLUB_META_PATH, CLUB_META_DOC);
  return onSnapshot(
    ref,
    (snapshot) => {
      if (!snapshot.exists()) {
        onUpdate(null);
        return;
      }
      const d = snapshot.data() as Record<string, unknown>;
      onUpdate({
        lastSyncedAt: toDate(d.lastSyncedAt),
        lastTimerUpdatedAt: toDate(d.lastTimerUpdatedAt),
        lastContentUpdatedAt: toDate(d.lastContentUpdatedAt),
        updatedAt: toDate(d.updatedAt),
        updatedBy: typeof d.updatedBy === 'string' ? d.updatedBy : undefined,
        boardCount: typeof d.boardCount === 'number' ? d.boardCount : undefined,
        eventCount: typeof d.eventCount === 'number' ? d.eventCount : undefined,
        scrapbookCount: typeof d.scrapbookCount === 'number' ? d.scrapbookCount : undefined,
        clubLogoUrl: typeof d.clubLogoUrl === 'string' ? d.clubLogoUrl : undefined,
      });
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.GET, `${CLUB_META_PATH}/${CLUB_META_DOC}`);
      }
    }
  );
}

/**
 * Loads synced club events, board members, and scrapbooks from Firestore via bounded one-time queries.
 */
export async function fetchClubDatabaseSnapshot(): Promise<{
  boardMembers: BoardMember[];
  events: EventItem[];
  scrapbookEditions: ScrapbookEdition[];
}> {
  const [eventsSnap, membersSnap, scrapbooksSnap] = await Promise.all([
    getDocs(
      query(
        collection(db, CLUB_EVENTS_PATH),
        where('isUpcoming', 'in', [true, false]),
        limit(100)
      )
    ).catch((err) => {
      handleFirestoreError(err, OperationType.LIST, CLUB_EVENTS_PATH);
    }),
    getDocs(
      query(
        collection(db, CLUB_MEMBERS_PATH),
        where('sortOrder', '>=', 0),
        limit(100)
      )
    ).catch((err) => {
      handleFirestoreError(err, OperationType.LIST, CLUB_MEMBERS_PATH);
    }),
    getDocs(
      query(
        collection(db, CLUB_SCRAPBOOKS_PATH),
        where('year', '>=', '2000'),
        limit(50)
      )
    ).catch((err) => {
      handleFirestoreError(err, OperationType.LIST, CLUB_SCRAPBOOKS_PATH);
    }),
  ]);

  const events: EventItem[] = eventsSnap.docs.map((snap) => {
    const d = snap.data() as Record<string, unknown>;
    const avenue = (typeof d.avenue === 'string' ? d.avenue : 'Club Service') as AvenueType;
    return {
      id: snap.id,
      title: typeof d.title === 'string' ? d.title : 'Club Event',
      avenue,
      date: typeof d.date === 'string' ? d.date : '',
      time: typeof d.time === 'string' ? d.time : '10:00 AM – 04:00 PM',
      venue: typeof d.venue === 'string' ? d.venue : 'SNS College of Technology',
      isUpcoming: Boolean(d.isUpcoming),
      isFlagship: Boolean(d.isFlagship),
      shortDescription: typeof d.shortDescription === 'string' ? d.shortDescription : '',
      fullDescription: typeof d.fullDescription === 'string' ? d.fullDescription : '',
      posterUrl: typeof d.posterUrl === 'string' ? d.posterUrl : '/assets/events/event1.jpg',
      photoUrl: typeof d.photoUrl === 'string' ? d.photoUrl : undefined,
      impactStats: typeof d.impactStats === 'string' ? d.impactStats : undefined,
      attendeeCount: typeof d.attendeeCount === 'number' ? d.attendeeCount : undefined,
      leads: [{ name: 'Executive Avenue Director', role: `${avenue} Lead` }],
      tags: Array.isArray(d.tags) ? d.tags.filter((t): t is string => typeof t === 'string') : [avenue],
    };
  });

  const sortedMembers = membersSnap.docs
    .map((snap) => {
      const d = snap.data() as Record<string, unknown>;
      return {
        sortOrder: typeof d.sortOrder === 'number' ? d.sortOrder : 999,
        member: {
          id: snap.id,
          name: typeof d.name === 'string' ? d.name : '',
          role: typeof d.role === 'string' ? d.role : '',
          category: typeof d.category === 'string' ? d.category : undefined,
          highlightLevel: d.highlightLevel as BoardMember['highlightLevel'],
          photoUrl: typeof d.photoUrl === 'string' ? d.photoUrl : undefined,
          fallbackPhotoUrl: typeof d.fallbackPhotoUrl === 'string' ? d.fallbackPhotoUrl : undefined,
          driveId: typeof d.driveId === 'string' ? d.driveId : undefined,
          email: typeof d.email === 'string' ? d.email : undefined,
          linkedin: typeof d.linkedin === 'string' ? d.linkedin : undefined,
          department: typeof d.department === 'string' ? d.department : undefined,
          bio: typeof d.bio === 'string' ? d.bio : undefined,
        } satisfies BoardMember,
      };
    })
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((item) => item.member);

  const scrapbookEditions: ScrapbookEdition[] = scrapbooksSnap.docs.map((snap) => {
    const d = snap.data() as Record<string, unknown>;
    return {
      id: snap.id,
      year: typeof d.year === 'string' ? d.year : '',
      title: typeof d.title === 'string' ? d.title : '',
      theme: typeof d.theme === 'string' ? d.theme : '',
      president: typeof d.president === 'string' ? d.president : '',
      secretary: typeof d.secretary === 'string' ? d.secretary : '',
      description: typeof d.description === 'string' ? d.description : '',
      coverImage: typeof d.coverImage === 'string' ? d.coverImage : '/assets/logo.png',
      driveUrl: typeof d.driveUrl === 'string' ? d.driveUrl : undefined,
      driveId: typeof d.driveId === 'string' ? d.driveId : undefined,
      embedUrl: typeof d.embedUrl === 'string' ? d.embedUrl : undefined,
      downloadUrl: typeof d.downloadUrl === 'string' ? d.downloadUrl : undefined,
      totalProjects: typeof d.totalProjects === 'number' ? d.totalProjects : 0,
      bloodUnitsCollected: typeof d.bloodUnitsCollected === 'number' ? d.bloodUnitsCollected : 0,
      citationsCount: typeof d.citationsCount === 'number' ? d.citationsCount : 0,
      spreads: [],
    };
  });

  return { boardMembers: sortedMembers, events, scrapbookEditions };
}

/**
 * Admin-only action: fetches latest records from the official Google Sheet and writes them
 * into Firestore so every connected device immediately receives the synced database.
 */
export async function syncSheetDataToCloud(userId: string): Promise<{
  boardCount: number;
  eventCount: number;
  scrapbookCount: number;
}> {
  const sheetData = await syncClubDataFromSheet();
  const batch = writeBatch(db);
  const now = serverTimestamp();

  // 1. Club Events (max 100 docs)
  const eventsToWrite = sheetData.events.slice(0, 100);
  eventsToWrite.forEach((evt) => {
    const id = isValidDocId(evt.id) ? evt.id : sanitizeDocId(evt.id || evt.title, 'evt');
    const docBody: Record<string, unknown> = {
      id,
      title: clampString(evt.title, MAX_LENGTHS.clubEventTitle) || 'Club Event',
      avenue: clampString(evt.avenue, MAX_LENGTHS.avenue) || 'Club Service',
      date: clampString(evt.date, 80),
      time: clampString(evt.time, 80),
      venue: clampString(evt.venue, 240),
      isUpcoming: Boolean(evt.isUpcoming),
      isFlagship: Boolean(evt.isFlagship),
      shortDescription: clampString(evt.shortDescription, 600),
      fullDescription: clampString(evt.fullDescription, 2500),
      posterUrl: sanitizePosterUrl(evt.posterUrl, '/assets/events/event1.jpg'),
      updatedAt: now,
    };
    if (evt.photoUrl) {
      docBody.photoUrl = sanitizePosterUrl(evt.photoUrl, '');
    }
    if (evt.impactStats) {
      docBody.impactStats = clampString(evt.impactStats, 300);
    }
    if (typeof evt.attendeeCount === 'number' && Number.isFinite(evt.attendeeCount)) {
      docBody.attendeeCount = evt.attendeeCount;
    }
    if (Array.isArray(evt.tags) && evt.tags.length > 0) {
      docBody.tags = Array.from(
        new Set(evt.tags.map((t) => clampString(t, MAX_LENGTHS.tag)).filter(Boolean))
      ).slice(0, MAX_LENGTHS.maxTags);
    }
    batch.set(doc(db, CLUB_EVENTS_PATH, id), docBody);
  });

  // 2. Public Club Members (intentionally omit private email/phone PII)
  const membersToWrite = sheetData.boardMembers.slice(0, 100);
  membersToWrite.forEach((member, idx) => {
    const id = isValidDocId(member.id) ? member.id : sanitizeDocId(member.id || member.name, 'member');
    const docBody: Record<string, unknown> = {
      id,
      name: clampString(member.name, 140) || 'Member',
      role: clampString(member.role, 140) || 'Coordinator',
      sortOrder: idx,
      updatedAt: now,
    };
    if (member.category) docBody.category = clampString(member.category, 100);
    if (
      member.highlightLevel &&
      ['president', 'office-bearer', 'director', 'chair'].includes(member.highlightLevel)
    ) {
      docBody.highlightLevel = member.highlightLevel;
    }
    if (member.photoUrl) docBody.photoUrl = sanitizePosterUrl(member.photoUrl, '/assets/logo.png');
    if (member.fallbackPhotoUrl) {
      docBody.fallbackPhotoUrl = sanitizePosterUrl(member.fallbackPhotoUrl, '/assets/logo.png');
    }
    if (member.driveId) docBody.driveId = clampString(member.driveId, 128);
    if (member.linkedin) docBody.linkedin = clampString(member.linkedin, 512);
    if (member.department) docBody.department = clampString(member.department, 140);
    if (member.bio) docBody.bio = clampString(member.bio, 800);
    batch.set(doc(db, CLUB_MEMBERS_PATH, id), docBody);
  });

  // 3. Club Scrapbooks (max 50 docs)
  const scrapbooksToWrite = sheetData.scrapbookEditions.slice(0, 50);
  scrapbooksToWrite.forEach((sb) => {
    const id = isValidDocId(sb.id) ? sb.id : sanitizeDocId(sb.id || sb.year, 'sb');
    const docBody: Record<string, unknown> = {
      id,
      year: clampString(sb.year, 32) || '2025–2026',
      title: clampString(sb.title, 180) || 'Official Club Scrapbook',
      description: clampString(sb.description, 1200),
      coverImage: sanitizePosterUrl(sb.coverImage, '/assets/logo.png'),
      updatedAt: now,
    };
    if (sb.theme) docBody.theme = clampString(sb.theme, 180);
    if (sb.president) docBody.president = clampString(sb.president, 140);
    if (sb.secretary) docBody.secretary = clampString(sb.secretary, 140);
    if (sb.driveUrl) docBody.driveUrl = sanitizePosterUrl(sb.driveUrl, '');
    if (sb.driveId) docBody.driveId = clampString(sb.driveId, 128);
    if (sb.embedUrl) docBody.embedUrl = sanitizePosterUrl(sb.embedUrl, '');
    if (sb.downloadUrl) docBody.downloadUrl = sanitizePosterUrl(sb.downloadUrl, '');
    if (typeof sb.totalProjects === 'number' && Number.isFinite(sb.totalProjects)) {
      docBody.totalProjects = sb.totalProjects;
    }
    if (typeof sb.bloodUnitsCollected === 'number' && Number.isFinite(sb.bloodUnitsCollected)) {
      docBody.bloodUnitsCollected = sb.bloodUnitsCollected;
    }
    if (typeof sb.citationsCount === 'number' && Number.isFinite(sb.citationsCount)) {
      docBody.citationsCount = sb.citationsCount;
    }
    batch.set(doc(db, CLUB_SCRAPBOOKS_PATH, id), docBody);
  });

  // 4. Update single metadata doc so all connected clients refresh immediately
  const metaBody: Record<string, unknown> = {
    lastSyncedAt: now,
    updatedAt: now,
    updatedBy: userId,
    boardCount: membersToWrite.length,
    eventCount: eventsToWrite.length,
    scrapbookCount: scrapbooksToWrite.length,
  };
  if (sheetData.clubLogoUrl) {
    metaBody.clubLogoUrl = sanitizePosterUrl(sheetData.clubLogoUrl, '/assets/logo.png');
  }
  batch.set(doc(db, CLUB_META_PATH, CLUB_META_DOC), metaBody, { merge: true });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, CLUB_META_PATH);
  }

  return {
    boardCount: membersToWrite.length,
    eventCount: eventsToWrite.length,
    scrapbookCount: scrapbooksToWrite.length,
  };
}

/**
 * Primary admin only: lists delegated club coordinators.
 */
export async function listAdminCoordinators(): Promise<AdminCoordinatorRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, ADMINS_PATH), limit(50)));
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      return {
        uid: d.id,
        email: typeof data.email === 'string' ? data.email : undefined,
        role: data.role === 'admin' ? 'admin' : 'coordinator',
        addedBy: typeof data.addedBy === 'string' ? data.addedBy : '',
        addedAt: toDate(data.addedAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, ADMINS_PATH);
  }
}

/**
 * Primary admin only: grants coordinator access to a Google Auth UID.
 */
export async function addAdminCoordinator(
  uid: string,
  email: string | undefined,
  addedBy: string
): Promise<void> {
  const cleanUid = uid.trim();
  if (!isValidDocId(cleanUid)) {
    throw new Error('Please enter a valid Firebase User UID (letters, numbers, underscores, or hyphens).');
  }
  const cleanEmail = (email || '').trim();
  if (cleanEmail && !EMAIL_PATTERN.test(cleanEmail)) {
    throw new Error('Please enter a valid email address.');
  }

  const body: Record<string, unknown> = {
    uid: cleanUid,
    role: 'coordinator',
    addedBy,
    addedAt: serverTimestamp(),
  };
  if (cleanEmail) body.email = clampString(cleanEmail, MAX_LENGTHS.email);

  try {
    await setDoc(doc(db, ADMINS_PATH, cleanUid), body);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `${ADMINS_PATH}/${cleanUid}`);
  }
}

/**
 * Primary admin only: revokes coordinator access.
 */
export async function removeAdminCoordinator(uid: string): Promise<void> {
  if (!isValidDocId(uid)) return;
  try {
    await deleteDoc(doc(db, ADMINS_PATH, uid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${ADMINS_PATH}/${uid}`);
  }
}
