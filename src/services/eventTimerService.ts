import {
  collection,
  doc,
  query,
  where,
  limit,
  onSnapshot,
  setDoc,
  deleteDoc,
  serverTimestamp,
  getDoc,
  Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { EventItem, AvenueType } from '../types';
import { parseEventDate, isEventTimerActive } from '../utils/dateTimer';
import {
  UpcomingEventDraft,
  validateUpcomingEventInput,
  isValidDocId,
} from '../utils/cloudValidation';

const UPCOMING_EVENTS_COLLECTION = 'upcomingEvents';
const CLUB_META_COLLECTION = 'clubMeta';
const CLUB_META_DOC_ID = 'status';

function docToEventItem(id: string, data: Record<string, unknown>): EventItem {
  const date = typeof data.date === 'string' ? data.date : '';
  const time = typeof data.time === 'string' ? data.time : '10:30 AM – 01:30 PM';
  const avenue = (typeof data.avenue === 'string' ? data.avenue : 'Club Service') as AvenueType;
  const posterUrl = typeof data.posterUrl === 'string' ? data.posterUrl : '/assets/events/event1.jpg';
  const title = typeof data.title === 'string' ? data.title : 'Upcoming Event';
  const targetEpochMs = typeof data.targetEpochMs === 'number' ? data.targetEpochMs : undefined;

  // Store normalized ISO string in date only if date is empty; otherwise keep display string
  return {
    id,
    title,
    tamilTitle: typeof data.tamilTitle === 'string' ? data.tamilTitle : undefined,
    avenue,
    date: date || (targetEpochMs ? new Date(targetEpochMs).toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }) : ''),
    time,
    venue: typeof data.venue === 'string' ? data.venue : 'SNS College of Technology, Coimbatore',
    theme: typeof data.theme === 'string' ? data.theme : undefined,
    resourcePerson: typeof data.resourcePerson === 'string' ? data.resourcePerson : undefined,
    isUpcoming: Boolean(data.isUpcoming),
    isFlagship: Boolean(data.isFlagship),
    shortDescription: typeof data.shortDescription === 'string' ? data.shortDescription : '',
    fullDescription: typeof data.fullDescription === 'string' ? data.fullDescription : '',
    posterUrl,
    fallbackPosterUrl: '/assets/events/event1.jpg',
    registrationFee: typeof data.registrationFee === 'string' ? data.registrationFee : 'Free Registration',
    leads: [
      { name: 'Rtr. Smiyla Christy S E', role: 'President' },
      { name: 'Rtr. Vishal P C', role: 'Secretary - Admin' },
    ],
    tags: Array.isArray(data.tags) ? data.tags.filter((t): t is string => typeof t === 'string') : [avenue, 'Upcoming'],
  };
}

/**
 * Real-time subscription to upcoming events and live countdown timers synced across all devices.
 */
export function subscribeUpcomingEvents(
  onUpdate: (events: EventItem[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const path = UPCOMING_EVENTS_COLLECTION;
  const liveQuery = query(
    collection(db, path),
    where('isUpcoming', '==', true),
    limit(25)
  );

  return onSnapshot(
    liveQuery,
    (snapshot) => {
      const items = snapshot.docs.map((snap) =>
        docToEventItem(snap.id, snap.data() as Record<string, unknown>)
      );
      items.sort((a, b) => {
        const da = parseEventDate(a.date, a.time).getTime();
        const dbTime = parseEventDate(b.date, b.time).getTime();
        return da - dbTime;
      });
      onUpdate(items);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

async function bumpTimerMeta(userId: string): Promise<void> {
  const metaRef = doc(db, CLUB_META_COLLECTION, CLUB_META_DOC_ID);
  try {
    await setDoc(
      metaRef,
      {
        lastTimerUpdatedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        updatedBy: userId,
      },
      { merge: true }
    );
  } catch (err) {
    console.warn('Could not update clubMeta timer timestamp:', err);
  }
}

/**
 * Creates or updates an upcoming event and countdown timer in Firestore so every visitor receives it live.
 */
export async function saveUpcomingEventToCloud(
  draft: UpcomingEventDraft,
  userId: string
): Promise<{ ok: boolean; event?: EventItem; errors?: Record<string, string> }> {
  const validation = validateUpcomingEventInput(draft);
  if (!validation.valid || !validation.sanitized) {
    return { ok: false, errors: validation.errors };
  }

  const payload = validation.sanitized;
  const docPath = `${UPCOMING_EVENTS_COLLECTION}/${payload.id}`;
  const eventRef = doc(db, UPCOMING_EVENTS_COLLECTION, payload.id);

  try {
    const existingSnap = await getDoc(eventRef);

    if (existingSnap.exists()) {
      const updateBody: Record<string, unknown> = {
        id: payload.id,
        title: payload.title,
        avenue: payload.avenue,
        date: payload.date,
        time: payload.time,
        targetEpochMs: payload.targetEpochMs,
        venue: payload.venue,
        isUpcoming: payload.isUpcoming,
        isFlagship: payload.isFlagship,
        shortDescription: payload.shortDescription,
        fullDescription: payload.fullDescription,
        posterUrl: payload.posterUrl,
        tags: payload.tags,
        createdBy: existingSnap.data().createdBy,
        createdAt: existingSnap.data().createdAt,
        updatedAt: serverTimestamp(),
      };
      if (payload.tamilTitle) updateBody.tamilTitle = payload.tamilTitle;
      if (payload.theme) updateBody.theme = payload.theme;
      if (payload.resourcePerson) updateBody.resourcePerson = payload.resourcePerson;
      if (payload.registrationFee) updateBody.registrationFee = payload.registrationFee;

      await setDoc(eventRef, updateBody);
    } else {
      const createBody: Record<string, unknown> = {
        id: payload.id,
        title: payload.title,
        avenue: payload.avenue,
        date: payload.date,
        time: payload.time,
        targetEpochMs: payload.targetEpochMs,
        venue: payload.venue,
        isUpcoming: payload.isUpcoming,
        isFlagship: payload.isFlagship,
        shortDescription: payload.shortDescription,
        fullDescription: payload.fullDescription,
        posterUrl: payload.posterUrl,
        tags: payload.tags,
        createdBy: userId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (payload.tamilTitle) createBody.tamilTitle = payload.tamilTitle;
      if (payload.theme) createBody.theme = payload.theme;
      if (payload.resourcePerson) createBody.resourcePerson = payload.resourcePerson;
      if (payload.registrationFee) createBody.registrationFee = payload.registrationFee;

      await setDoc(eventRef, createBody);
    }

    await bumpTimerMeta(userId);
    return {
      ok: true,
      event: docToEventItem(payload.id, {
        ...payload,
      }),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

/**
 * Deletes an upcoming event and countdown timer from Firestore for all clients.
 */
export async function deleteUpcomingEventFromCloud(
  eventId: string,
  userId: string
): Promise<void> {
  if (!isValidDocId(eventId)) return;
  const docPath = `${UPCOMING_EVENTS_COLLECTION}/${eventId}`;
  try {
    await deleteDoc(doc(db, UPCOMING_EVENTS_COLLECTION, eventId));
    await bumpTimerMeta(userId);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

/**
 * Checks if a given event has passed 24 hours since its scheduled conclusion.
 */
export function isEventTimerExpiredPast24Hours(event: EventItem): boolean {
  return !isEventTimerActive(event.date, event.time, 24);
}

/**
 * Filters and chronologically sorts upcoming events whose timer is active (within 24h post-event).
 */
export function getActiveTimerUpcomingEvents(allEvents: EventItem[]): EventItem[] {
  const activeUpcoming = allEvents.filter(
    (evt) => evt.isUpcoming && isEventTimerActive(evt.date, evt.time, 24)
  );

  activeUpcoming.sort((a, b) => {
    const dateA = parseEventDate(a.date, a.time).getTime();
    const dateB = parseEventDate(b.date, b.time).getTime();
    return dateA - dateB;
  });

  return activeUpcoming;
}
