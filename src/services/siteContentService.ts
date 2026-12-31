import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  AvenueDetail,
  BoardMember,
  EventItem,
  GalleryPhoto,
  ScrapbookEdition,
} from '../types';
import {
  clampString,
  EMAIL_PATTERN,
  isValidDocId,
  MAX_LENGTHS,
  sanitizeDocId,
  sanitizePosterUrl,
} from '../utils/cloudValidation';
import { extractGoogleDriveId } from '../utils/imageUrl';
import {
  DEFAULT_SITE_HIDDEN,
  normalizeSiteContentDocUrls,
  safeParseJson,
  sanitizeEditableImageUrl,
  SiteContentBundle,
  SiteContentDocId,
  SiteHiddenIds,
} from '../utils/siteContentHelpers';

const SITE_CONTENT_PATH = 'siteContent';
const SITE_AVENUES_PATH = 'siteAvenues';
const GALLERY_PHOTOS_PATH = 'galleryPhotos';
const CLUB_MEMBERS_PATH = 'clubMembers';
const CLUB_EVENTS_PATH = 'clubEvents';
const CLUB_SCRAPBOOKS_PATH = 'clubScrapbooks';
const CLUB_META_PATH = 'clubMeta';
const CLUB_META_DOC = 'status';

const SITE_CONTENT_DOC_IDS: SiteContentDocId[] = [
  'clubInfo',
  'hero',
  'about',
  'help',
  'footer',
  'hidden',
];

async function bumpContentTimestamp(userId: string): Promise<void> {
  const safeUid = isValidDocId(userId) ? userId : 'admin';
  try {
    await setDoc(
      doc(db, CLUB_META_PATH, CLUB_META_DOC),
      {
        lastContentUpdatedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        updatedBy: safeUid,
      },
      { merge: true }
    );
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${CLUB_META_PATH}/${CLUB_META_DOC}`);
  }
}

export interface SiteContentOverridesSnapshot {
  overrides: { [K in SiteContentDocId]?: Partial<SiteContentBundle[K]> };
  avenues: Partial<AvenueDetail>[];
  galleryPhotos: GalleryPhoto[];
}

export async function fetchSiteContentOverrides(): Promise<SiteContentOverridesSnapshot> {
  const contentPromises = SITE_CONTENT_DOC_IDS.map((docId) =>
    getDoc(doc(db, SITE_CONTENT_PATH, docId)).catch((err) => {
      console.warn(`Site content read notice (${docId}):`, err);
      return null;
    })
  );

  const [avenuesSnap, gallerySnap, ...contentSnaps] = await Promise.all([
    getDocs(
      query(
        collection(db, SITE_AVENUES_PATH),
        where('sortOrder', '>=', 0),
        limit(30)
      )
    ).catch((err) => {
      console.warn('Site avenues read notice:', err);
      return null;
    }),
    getDocs(
      query(
        collection(db, GALLERY_PHOTOS_PATH),
        where('sortOrder', '>=', 0),
        limit(120)
      )
    ).catch((err) => {
      console.warn('Gallery photos read notice:', err);
      return null;
    }),
    ...contentPromises,
  ]);

  const overrides: SiteContentOverridesSnapshot['overrides'] = {};
  SITE_CONTENT_DOC_IDS.forEach((docId, idx) => {
    const snap = contentSnaps[idx];
    if (snap && snap.exists()) {
      const data = snap.data() as Record<string, unknown>;
      const parsed = safeParseJson<Record<string, unknown>>(
        typeof data.payloadJson === 'string' ? data.payloadJson : null
      );
      if (parsed) {
        (overrides as Record<string, unknown>)[docId] = parsed;
      }
    }
  });

  const avenues: Partial<AvenueDetail>[] = avenuesSnap
    ? avenuesSnap.docs
        .map((snap) => {
          const d = snap.data() as Record<string, unknown>;
          return {
            sortOrder: typeof d.sortOrder === 'number' ? d.sortOrder : 99,
            item: {
              id: snap.id as AvenueDetail['id'],
              title: typeof d.title === 'string' ? d.title : undefined,
              tagline: typeof d.tagline === 'string' ? d.tagline : undefined,
              directorName: typeof d.directorName === 'string' ? d.directorName : undefined,
              directorPhoto: typeof d.directorPhoto === 'string' ? d.directorPhoto : undefined,
              directorFallbackPhoto:
                typeof d.directorFallbackPhoto === 'string' ? d.directorFallbackPhoto : undefined,
              directorRole: typeof d.directorRole === 'string' ? d.directorRole : undefined,
              chairName: typeof d.chairName === 'string' ? d.chairName : undefined,
              chairPhoto: typeof d.chairPhoto === 'string' ? d.chairPhoto : undefined,
              chairFallbackPhoto:
                typeof d.chairFallbackPhoto === 'string' ? d.chairFallbackPhoto : undefined,
              chairRole: typeof d.chairRole === 'string' ? d.chairRole : undefined,
              description: typeof d.description === 'string' ? d.description : undefined,
              statNumber: typeof d.statNumber === 'string' ? d.statNumber : undefined,
              statLabel: typeof d.statLabel === 'string' ? d.statLabel : undefined,
            } as Partial<AvenueDetail>,
          };
        })
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((x) => x.item)
    : [];

  const galleryPhotos: GalleryPhoto[] = gallerySnap
    ? gallerySnap.docs
        .map((snap) => {
          const d = snap.data() as Record<string, unknown>;
          return {
            sortOrder: typeof d.sortOrder === 'number' ? d.sortOrder : 99,
            item: {
              id: snap.id,
              title: typeof d.title === 'string' ? d.title : 'Club Moment',
              category: (typeof d.category === 'string'
                ? d.category
                : 'Community') as GalleryPhoto['category'],
              date: typeof d.date === 'string' ? d.date : '',
              year: typeof d.year === 'string' ? d.year : '2026',
              caption: typeof d.caption === 'string' ? d.caption : '',
              photographer: typeof d.photographer === 'string' ? d.photographer : 'RCSNSCT Media',
              imageUrl: typeof d.imageUrl === 'string' ? d.imageUrl : '',
              location: typeof d.location === 'string' ? d.location : 'Coimbatore',
            } satisfies GalleryPhoto,
          };
        })
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((x) => x.item)
    : [];

  return { overrides, avenues, galleryPhotos };
}

export async function saveSiteContentDoc<K extends SiteContentDocId>(
  docId: K,
  payload: SiteContentBundle[K],
  userId: string
): Promise<void> {
  const normalizedPayload = normalizeSiteContentDocUrls(docId, payload);
  const payloadJson = JSON.stringify(normalizedPayload);
  if (payloadJson.length > 29500) {
    throw new Error('This content section is too large to save. Please shorten long text fields.');
  }
  try {
    await setDoc(doc(db, SITE_CONTENT_PATH, docId), {
      docId,
      payloadJson,
      updatedAt: serverTimestamp(),
      updatedBy: userId,
    });
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${SITE_CONTENT_PATH}/${docId}`);
  }
}

export async function resetSiteContentDoc(docId: SiteContentDocId, userId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, SITE_CONTENT_PATH, docId));
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${SITE_CONTENT_PATH}/${docId}`);
  }
}

export async function saveHiddenIds(hidden: SiteHiddenIds, userId: string): Promise<void> {
  const clean: SiteHiddenIds = {
    members: Array.from(new Set(hidden.members)).slice(-200),
    events: Array.from(new Set(hidden.events)).slice(-200),
    scrapbooks: Array.from(new Set(hidden.scrapbooks)).slice(-100),
    gallery: Array.from(new Set(hidden.gallery)).slice(-200),
    avenues: Array.from(new Set(hidden.avenues)).slice(-20),
  };
  await saveSiteContentDoc('hidden', clean || DEFAULT_SITE_HIDDEN, userId);
}

export async function saveMemberRecord(
  member: BoardMember,
  sortOrder: number,
  userId: string
): Promise<void> {
  const id = isValidDocId(member.id) ? member.id : sanitizeDocId(member.id || member.name, 'member');
  const safePhoto = member.photoUrl ? sanitizeEditableImageUrl(member.photoUrl) : '';
  const body: Record<string, unknown> = {
    id,
    name: clampString(member.name, 140) || 'Member',
    role: clampString(member.role, 140) || 'Coordinator',
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 99,
    updatedAt: serverTimestamp(),
    photoUrl: safePhoto,
  };
  if (member.category) body.category = clampString(member.category, 100);
  if (
    member.highlightLevel &&
    ['president', 'office-bearer', 'director', 'chair'].includes(member.highlightLevel)
  ) {
    body.highlightLevel = member.highlightLevel;
  }
  if (member.fallbackPhotoUrl) {
    body.fallbackPhotoUrl = sanitizeEditableImageUrl(member.fallbackPhotoUrl);
  }
  const driveId = safePhoto ? extractGoogleDriveId(safePhoto) : null;
  if (driveId) body.driveId = clampString(driveId, 128);
  const email = (member.email || '').trim();
  if (!email || EMAIL_PATTERN.test(email)) {
    body.email = clampString(email, 180);
  }
  if (member.linkedin) body.linkedin = clampString(member.linkedin, 512);
  if (member.department) body.department = clampString(member.department, 140);
  if (member.bio) body.bio = clampString(member.bio, 800);

  try {
    await setDoc(doc(db, CLUB_MEMBERS_PATH, id), body);
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${CLUB_MEMBERS_PATH}/${id}`);
  }
}

export async function deleteCloudMember(memberId: string, userId: string): Promise<void> {
  if (!isValidDocId(memberId)) return;
  try {
    await deleteDoc(doc(db, CLUB_MEMBERS_PATH, memberId));
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${CLUB_MEMBERS_PATH}/${memberId}`);
  }
}

export async function saveClubEventRecord(event: EventItem, userId: string): Promise<void> {
  const id = isValidDocId(event.id) ? event.id : sanitizeDocId(event.id || event.title, 'evt');
  const safePoster = event.posterUrl ? sanitizeEditableImageUrl(event.posterUrl) : '';
  const body: Record<string, unknown> = {
    id,
    title: clampString(event.title, MAX_LENGTHS.clubEventTitle) || 'Club Event',
    avenue: clampString(event.avenue, MAX_LENGTHS.avenue) || 'Club Service',
    date: clampString(event.date, 80),
    time: clampString(event.time, 80),
    venue: clampString(event.venue, 240),
    isUpcoming: Boolean(event.isUpcoming),
    isFlagship: Boolean(event.isFlagship),
    shortDescription: clampString(event.shortDescription, 600),
    fullDescription: clampString(event.fullDescription, 2500),
    posterUrl: safePoster,
    updatedAt: serverTimestamp(),
  };
  if (event.photoUrl !== undefined) {
    body.photoUrl = event.photoUrl ? sanitizeEditableImageUrl(event.photoUrl) : '';
  }
  if (event.impactStats) body.impactStats = clampString(event.impactStats, 300);
  if (typeof event.attendeeCount === 'number' && Number.isFinite(event.attendeeCount)) {
    body.attendeeCount = event.attendeeCount;
  }
  if (Array.isArray(event.tags) && event.tags.length > 0) {
    body.tags = Array.from(
      new Set(event.tags.map((t) => clampString(t, MAX_LENGTHS.tag)).filter(Boolean))
    ).slice(0, MAX_LENGTHS.maxTags);
  }

  try {
    await setDoc(doc(db, CLUB_EVENTS_PATH, id), body);
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${CLUB_EVENTS_PATH}/${id}`);
  }
}

export async function deleteCloudClubEvent(eventId: string, userId: string): Promise<void> {
  if (!isValidDocId(eventId)) return;
  try {
    await deleteDoc(doc(db, CLUB_EVENTS_PATH, eventId));
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${CLUB_EVENTS_PATH}/${eventId}`);
  }
}

export async function saveScrapbookRecord(sb: ScrapbookEdition, userId: string): Promise<void> {
  const id = isValidDocId(sb.id) ? sb.id : sanitizeDocId(sb.id || sb.year, 'sb');
  const rawDriveUrl = (sb.driveUrl || '').trim();
  const driveId = sb.driveId || (rawDriveUrl ? extractGoogleDriveId(rawDriveUrl) || '' : '');
  const embedUrl =
    sb.embedUrl?.trim() || (driveId ? `https://drive.google.com/file/d/${driveId}/preview` : '');
  const downloadUrl =
    sb.downloadUrl?.trim() ||
    (driveId ? `https://drive.google.com/uc?export=download&id=${driveId}` : '');

  const body: Record<string, unknown> = {
    id,
    year: clampString(sb.year, 32) || '2026–2027',
    title: clampString(sb.title, 180) || 'Official Club Scrapbook',
    description: clampString(sb.description, 1200),
    coverImage: sb.coverImage ? sanitizeEditableImageUrl(sb.coverImage) : '',
    updatedAt: serverTimestamp(),
  };
  if (sb.theme) body.theme = clampString(sb.theme, 180);
  if (sb.president) body.president = clampString(sb.president, 140);
  if (sb.secretary) body.secretary = clampString(sb.secretary, 140);
  if (rawDriveUrl) body.driveUrl = sanitizePosterUrl(rawDriveUrl, '');
  if (driveId) body.driveId = clampString(driveId, 128);
  if (embedUrl) body.embedUrl = sanitizePosterUrl(embedUrl, '');
  if (downloadUrl) body.downloadUrl = sanitizePosterUrl(downloadUrl, '');
  if (typeof sb.totalProjects === 'number' && Number.isFinite(sb.totalProjects)) {
    body.totalProjects = sb.totalProjects;
  }
  if (typeof sb.bloodUnitsCollected === 'number' && Number.isFinite(sb.bloodUnitsCollected)) {
    body.bloodUnitsCollected = sb.bloodUnitsCollected;
  }
  if (typeof sb.citationsCount === 'number' && Number.isFinite(sb.citationsCount)) {
    body.citationsCount = sb.citationsCount;
  }

  try {
    await setDoc(doc(db, CLUB_SCRAPBOOKS_PATH, id), body);
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${CLUB_SCRAPBOOKS_PATH}/${id}`);
  }
}

export async function deleteCloudScrapbook(scrapbookId: string, userId: string): Promise<void> {
  if (!isValidDocId(scrapbookId)) return;
  try {
    await deleteDoc(doc(db, CLUB_SCRAPBOOKS_PATH, scrapbookId));
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${CLUB_SCRAPBOOKS_PATH}/${scrapbookId}`);
  }
}

export async function saveAvenueRecord(
  avenue: AvenueDetail,
  sortOrder: number,
  userId: string
): Promise<void> {
  const id = sanitizeDocId(avenue.id, 'ave');
  const body: Record<string, unknown> = {
    id,
    title: clampString(avenue.title, 140) || avenue.id,
    tagline: clampString(avenue.tagline, 240),
    directorName: clampString(avenue.directorName, 140) || 'Director',
    directorPhoto: avenue.directorPhoto ? sanitizeEditableImageUrl(avenue.directorPhoto) : '',
    directorRole: clampString(avenue.directorRole, 140) || 'Director',
    description: clampString(avenue.description, 1200),
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
    updatedAt: serverTimestamp(),
  };
  if (avenue.directorFallbackPhoto) {
    body.directorFallbackPhoto = sanitizeEditableImageUrl(avenue.directorFallbackPhoto);
  }
  if (avenue.chairName !== undefined) body.chairName = clampString(avenue.chairName, 140);
  if (avenue.chairPhoto !== undefined) {
    body.chairPhoto = avenue.chairPhoto ? sanitizeEditableImageUrl(avenue.chairPhoto) : '';
  }
  if (avenue.chairFallbackPhoto) {
    body.chairFallbackPhoto = sanitizeEditableImageUrl(avenue.chairFallbackPhoto);
  }
  if (avenue.chairRole !== undefined) body.chairRole = clampString(avenue.chairRole, 140);
  if (avenue.statNumber !== undefined) body.statNumber = clampString(avenue.statNumber, 32);
  if (avenue.statLabel !== undefined) body.statLabel = clampString(avenue.statLabel, 120);

  try {
    await setDoc(doc(db, SITE_AVENUES_PATH, id), body);
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${SITE_AVENUES_PATH}/${id}`);
  }
}

export async function saveGalleryPhotoRecord(
  photo: GalleryPhoto,
  sortOrder: number,
  userId: string
): Promise<void> {
  const id = isValidDocId(photo.id) ? photo.id : sanitizeDocId(photo.id || photo.title, 'photo');
  const safeImageUrl = sanitizeEditableImageUrl(photo.imageUrl);
  if (!safeImageUrl) {
    throw new Error('Please enter a valid web image URL, Google Drive share link, or /assets/... path.');
  }
  const body: Record<string, unknown> = {
    id,
    title: clampString(photo.title, 160) || 'Club Photo',
    category: ['Community', 'Installation', 'Fellowship & Sports', 'Workshops'].includes(
      photo.category
    )
      ? photo.category
      : 'Community',
    date: clampString(photo.date, 64),
    year: clampString(photo.year, 32) || '2026',
    caption: clampString(photo.caption, 400),
    photographer: clampString(photo.photographer, 140),
    imageUrl: safeImageUrl,
    location: clampString(photo.location, 180),
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 99,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, GALLERY_PHOTOS_PATH, id), body);
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `${GALLERY_PHOTOS_PATH}/${id}`);
  }
}

export async function deleteCloudGalleryPhoto(photoId: string, userId: string): Promise<void> {
  if (!isValidDocId(photoId)) return;
  try {
    await deleteDoc(doc(db, GALLERY_PHOTOS_PATH, photoId));
    await bumpContentTimestamp(userId);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${GALLERY_PHOTOS_PATH}/${photoId}`);
  }
}
