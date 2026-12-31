import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import {
  BoardMember,
  GeneralBoardMember,
  AvenueDetail,
  ScrapbookEdition,
  EventItem,
  GalleryPhoto,
} from '../types';
import {
  BOARD_MEMBERS,
  GENERAL_BOARD_MEMBERS,
  AVENUES,
  CLUB_INFO,
  EVENTS,
  ANNOUNCEMENTS,
  GALLERY_PHOTOS,
  CLUB_HISTORY,
  BULLETINS,
  SCRAPBOOK_EDITIONS,
} from '../data/clubData';
import { subscribeUpcomingEvents } from '../services/eventTimerService';
import {
  subscribeClubMeta,
  fetchClubDatabaseSnapshot,
  syncSheetDataToCloud,
  ClubMetaStatus,
} from '../services/clubDatabaseService';
import {
  fetchSiteContentOverrides,
  saveSiteContentDoc,
  resetSiteContentDoc,
  saveHiddenIds,
  saveMemberRecord,
  deleteCloudMember,
  saveClubEventRecord,
  deleteCloudClubEvent,
  saveScrapbookRecord,
  deleteCloudScrapbook,
  saveAvenueRecord,
  saveGalleryPhotoRecord,
  deleteCloudGalleryPhoto,
} from '../services/siteContentService';
import { mergeSyncedEvents } from '../utils/cloudValidation';
import {
  addHiddenId,
  DEFAULT_SITE_CONTENT,
  mergeAvenuesWithCloudAndHidden,
  mergeEventsWithHidden,
  mergeGalleryWithCloudAndHidden,
  mergeMembersWithCloudAndHidden,
  mergeScrapbooksWithCloudAndHidden,
  mergeSiteContentDoc,
  removeHiddenId,
  SiteContentBundle,
  SiteContentDocId,
  SiteHiddenIds,
} from '../utils/siteContentHelpers';

export type ContentManagerTab =
  | 'hero'
  | 'about'
  | 'team'
  | 'events'
  | 'scrapbooks'
  | 'help'
  | 'gallery'
  | 'hidden';

interface ClubDataContextType {
  boardMembers: BoardMember[];
  rawBoardMembers: BoardMember[];
  generalBoardMembers: GeneralBoardMember[];
  allMembers: (BoardMember | GeneralBoardMember)[];
  avenues: AvenueDetail[];
  events: EventItem[];
  rawEvents: EventItem[];
  upcomingEvents: EventItem[];
  scrapbookEditions: ScrapbookEdition[];
  rawScrapbookEditions: ScrapbookEdition[];
  clubInfo: typeof CLUB_INFO;
  siteContent: SiteContentBundle;
  announcements: typeof ANNOUNCEMENTS;
  galleryPhotos: GalleryPhoto[];
  rawGalleryPhotos: GalleryPhoto[];
  clubHistory: typeof CLUB_HISTORY;
  bulletins: typeof BULLETINS;
  isLoading: boolean;
  isCloudSynced: boolean;
  cloudMeta: ClubMetaStatus | null;
  refreshData: () => Promise<void>;
  pushSheetToCloud: (userId: string) => Promise<{
    boardCount: number;
    eventCount: number;
    scrapbookCount: number;
  }>;
  // Secret-code Content & Photo Manager state
  isEditorUnlocked: boolean;
  unlockEditor: () => void;
  lockEditor: () => void;
  isManagerOpen: boolean;
  managerInitialTab: ContentManagerTab;
  managerFocusId: string | null;
  openManager: (tab?: ContentManagerTab, focusId?: string | null) => void;
  closeManager: () => void;
  // Cloud write operations (require verified admin UID)
  updateSiteSection: <K extends SiteContentDocId>(
    docId: K,
    payload: SiteContentBundle[K],
    userId: string
  ) => Promise<void>;
  resetSiteSection: (docId: SiteContentDocId, userId: string) => Promise<void>;
  saveMember: (member: BoardMember, sortOrder: number, userId: string) => Promise<void>;
  deleteMember: (memberId: string, userId: string) => Promise<void>;
  saveEvent: (event: EventItem, userId: string) => Promise<void>;
  deleteEvent: (eventId: string, userId: string) => Promise<void>;
  saveScrapbook: (sb: ScrapbookEdition, userId: string) => Promise<void>;
  deleteScrapbook: (scrapbookId: string, userId: string) => Promise<void>;
  saveAvenue: (avenue: AvenueDetail, sortOrder: number, userId: string) => Promise<void>;
  deleteAvenue: (avenueId: string, userId: string) => Promise<void>;
  saveGalleryPhoto: (photo: GalleryPhoto, sortOrder: number, userId: string) => Promise<void>;
  deleteGalleryPhoto: (photoId: string, userId: string) => Promise<void>;
  restoreHiddenItem: (
    kind: keyof SiteHiddenIds,
    id: string,
    userId: string
  ) => Promise<void>;
}

const ClubDataContext = createContext<ClubDataContextType | undefined>(undefined);

function applyEventsToAvenues(baseAvenues: AvenueDetail[], allEvents: EventItem[]): AvenueDetail[] {
  return baseAvenues.map((avenue) => {
    const avenueEvents = allEvents.filter((e) => {
      if (avenue.id === 'Professional Service' || avenue.id === 'Professional Development') {
        return e.avenue === 'Professional Service' || e.avenue === 'Professional Development';
      }
      return e.avenue === avenue.id;
    });

    if (avenueEvents.length === 0) return avenue;

    return {
      ...avenue,
      keyProjects: avenueEvents.map((evt) => ({
        name: evt.title,
        description:
          evt.shortDescription || `${evt.title} conducted under ${avenue.title} (${evt.date}).`,
        impact: evt.impactStats || `${evt.attendeeCount || 100}+ participants reached`,
      })),
      statNumber: String(avenueEvents.length),
      statLabel:
        avenue.id === 'DPP' ? 'District 3206 Priority Missions' : `${avenue.title} Programs`,
    };
  });
}

export function ClubDataProvider({ children }: { children: ReactNode }) {
  const [cloudBoardMembers, setCloudBoardMembers] = useState<BoardMember[]>([]);
  const [generalBoardMembers] = useState<GeneralBoardMember[]>(GENERAL_BOARD_MEMBERS);
  const [cloudClubEvents, setCloudClubEvents] = useState<EventItem[]>([]);
  const [cloudUpcomingEvents, setCloudUpcomingEvents] = useState<EventItem[]>([]);
  const [cloudScrapbooks, setCloudScrapbooks] = useState<ScrapbookEdition[]>([]);
  const [cloudAvenues, setCloudAvenues] = useState<Partial<AvenueDetail>[]>([]);
  const [cloudGalleryPhotos, setCloudGalleryPhotos] = useState<GalleryPhoto[]>([]);
  const [siteOverrides, setSiteOverrides] = useState<{
    [K in SiteContentDocId]?: Partial<SiteContentBundle[K]>;
  }>({});
  const [clubMeta, setClubMeta] = useState<ClubMetaStatus | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isCloudSynced, setIsCloudSynced] = useState<boolean>(false);

  // Secret-code editor UI state (in-memory only — locks automatically on reload)
  const [isEditorUnlocked, setIsEditorUnlocked] = useState<boolean>(false);
  const [isManagerOpen, setIsManagerOpen] = useState<boolean>(false);
  const [managerInitialTab, setManagerInitialTab] = useState<ContentManagerTab>('hero');
  const [managerFocusId, setManagerFocusId] = useState<string | null>(null);

  const lastLoadedSyncEpochRef = useRef<number>(0);
  const lastLoadedContentEpochRef = useRef<number>(0);

  const loadCloudSnapshot = useCallback(async () => {
    try {
      setIsLoading(true);
      const [snapshot, contentSnapshot] = await Promise.all([
        fetchClubDatabaseSnapshot(),
        fetchSiteContentOverrides(),
      ]);

      setCloudBoardMembers(snapshot.boardMembers);
      setCloudClubEvents(snapshot.events);
      setCloudScrapbooks(snapshot.scrapbookEditions);
      setSiteOverrides(contentSnapshot.overrides);
      setCloudAvenues(contentSnapshot.avenues);
      setCloudGalleryPhotos(contentSnapshot.galleryPhotos);
      setIsCloudSynced(true);
    } catch (err) {
      console.warn('Firestore club snapshot read fallback:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 1. Real-time subscription to upcoming events & countdown timers for ALL visitors
  useEffect(() => {
    const unsubscribeEvents = subscribeUpcomingEvents(
      (liveUpcoming) => {
        setCloudUpcomingEvents(liveUpcoming);
        setIsCloudSynced(true);
      },
      (err) => {
        console.warn('Live upcoming events listener notice:', err);
      }
    );

    return () => unsubscribeEvents();
  }, []);

  // 2. Real-time subscription to single clubMeta/status doc; refreshes snapshot whenever an admin syncs or edits content
  useEffect(() => {
    void loadCloudSnapshot();

    const unsubscribeMeta = subscribeClubMeta(
      (meta) => {
        setClubMeta(meta);
        let shouldRefetch = false;

        if (meta?.lastSyncedAt) {
          const syncEpoch = meta.lastSyncedAt.getTime();
          if (syncEpoch > lastLoadedSyncEpochRef.current) {
            if (lastLoadedSyncEpochRef.current !== 0) {
              shouldRefetch = true;
            }
            lastLoadedSyncEpochRef.current = syncEpoch;
          }
        }

        if (meta?.lastContentUpdatedAt) {
          const contentEpoch = meta.lastContentUpdatedAt.getTime();
          if (contentEpoch > lastLoadedContentEpochRef.current) {
            if (lastLoadedContentEpochRef.current !== 0) {
              shouldRefetch = true;
            }
            lastLoadedContentEpochRef.current = contentEpoch;
          }
        }

        if (shouldRefetch) {
          void loadCloudSnapshot();
        }
      },
      (err) => {
        console.warn('Club metadata listener notice:', err);
      }
    );

    return () => unsubscribeMeta();
  }, [loadCloudSnapshot]);

  const pushSheetToCloud = useCallback(
    async (userId: string) => {
      setIsLoading(true);
      try {
        const result = await syncSheetDataToCloud(userId);
        await loadCloudSnapshot();
        return result;
      } finally {
        setIsLoading(false);
      }
    },
    [loadCloudSnapshot]
  );

  // Merge editable site content sections with defaults
  const siteContent: SiteContentBundle = React.useMemo(
    () => ({
      clubInfo: mergeSiteContentDoc(DEFAULT_SITE_CONTENT.clubInfo, siteOverrides.clubInfo || null),
      hero: mergeSiteContentDoc(DEFAULT_SITE_CONTENT.hero, siteOverrides.hero || null),
      about: mergeSiteContentDoc(DEFAULT_SITE_CONTENT.about, siteOverrides.about || null),
      help: mergeSiteContentDoc(DEFAULT_SITE_CONTENT.help, siteOverrides.help || null),
      footer: mergeSiteContentDoc(DEFAULT_SITE_CONTENT.footer, siteOverrides.footer || null),
      hidden: {
        members: siteOverrides.hidden?.members || [],
        events: siteOverrides.hidden?.events || [],
        scrapbooks: siteOverrides.hidden?.scrapbooks || [],
        gallery: siteOverrides.hidden?.gallery || [],
        avenues: siteOverrides.hidden?.avenues || [],
      },
    }),
    [siteOverrides]
  );

  const rawBoardMembers = React.useMemo(
    () => mergeMembersWithCloudAndHidden(BOARD_MEMBERS, cloudBoardMembers, []),
    [cloudBoardMembers]
  );

  const boardMembers = React.useMemo(
    () =>
      mergeMembersWithCloudAndHidden(
        BOARD_MEMBERS,
        cloudBoardMembers,
        siteContent.hidden.members
      ),
    [cloudBoardMembers, siteContent.hidden.members]
  );

  const rawEvents = React.useMemo(
    () => mergeSyncedEvents(EVENTS, cloudClubEvents, cloudUpcomingEvents),
    [cloudClubEvents, cloudUpcomingEvents]
  );

  const events = React.useMemo(
    () => mergeEventsWithHidden(rawEvents, siteContent.hidden.events),
    [rawEvents, siteContent.hidden.events]
  );

  const avenues = React.useMemo(() => {
    const mergedAvenues = mergeAvenuesWithCloudAndHidden(
      AVENUES,
      cloudAvenues,
      siteContent.hidden.avenues
    );
    return applyEventsToAvenues(mergedAvenues, events);
  }, [cloudAvenues, siteContent.hidden.avenues, events]);

  const rawScrapbookEditions = React.useMemo(
    () => mergeScrapbooksWithCloudAndHidden(SCRAPBOOK_EDITIONS, cloudScrapbooks, []),
    [cloudScrapbooks]
  );

  const scrapbookEditions = React.useMemo(
    () =>
      mergeScrapbooksWithCloudAndHidden(
        SCRAPBOOK_EDITIONS,
        cloudScrapbooks,
        siteContent.hidden.scrapbooks
      ),
    [cloudScrapbooks, siteContent.hidden.scrapbooks]
  );

  const rawGalleryPhotos = React.useMemo(
    () => mergeGalleryWithCloudAndHidden(GALLERY_PHOTOS, cloudGalleryPhotos, []),
    [cloudGalleryPhotos]
  );

  const galleryPhotos = React.useMemo(
    () =>
      mergeGalleryWithCloudAndHidden(
        GALLERY_PHOTOS,
        cloudGalleryPhotos,
        siteContent.hidden.gallery
      ),
    [cloudGalleryPhotos, siteContent.hidden.gallery]
  );

  const clubInfo = React.useMemo(() => {
    const ci = siteContent.clubInfo;
    return {
      ...CLUB_INFO,
      name: ci.name,
      shortName: ci.shortName,
      collegeName: ci.collegeName,
      district: ci.district,
      charterNo: ci.charterNo,
      sponsoredBy: ci.sponsoredBy,
      currentTenure: ci.currentTenure,
      tenureTheme: ci.tenureTheme,
      contactEmail: ci.contactEmail,
      logoUrl: ci.logoUrl || clubMeta?.clubLogoUrl || CLUB_INFO.logoUrl,
      socials: {
        ...CLUB_INFO.socials,
        instagram: ci.instagramUrl || CLUB_INFO.socials.instagram,
        linkedin: ci.linkedinUrl || CLUB_INFO.socials.linkedin,
        youtube: ci.youtubeUrl || CLUB_INFO.socials.youtube,
        email: `mailto:${ci.contactEmail || CLUB_INFO.contactEmail}`,
      },
    };
  }, [siteContent.clubInfo, clubMeta]);

  const allMembers = React.useMemo(
    () => [...boardMembers, ...generalBoardMembers],
    [boardMembers, generalBoardMembers]
  );

  // Content & Photo Manager actions
  const unlockEditor = useCallback(() => setIsEditorUnlocked(true), []);
  const lockEditor = useCallback(() => {
    setIsEditorUnlocked(false);
    setIsManagerOpen(false);
  }, []);

  const openManager = useCallback((tab: ContentManagerTab = 'hero', focusId: string | null = null) => {
    setManagerInitialTab(tab);
    setManagerFocusId(focusId);
    setIsManagerOpen(true);
  }, []);

  const closeManager = useCallback(() => {
    setIsManagerOpen(false);
    setManagerFocusId(null);
  }, []);

  const updateSiteSection = useCallback(
    async <K extends SiteContentDocId>(
      docId: K,
      payload: SiteContentBundle[K],
      userId: string
    ) => {
      await saveSiteContentDoc(docId, payload, userId);
      setSiteOverrides((prev) => ({ ...prev, [docId]: payload }));
    },
    []
  );

  const resetSiteSection = useCallback(
    async (docId: SiteContentDocId, userId: string) => {
      await resetSiteContentDoc(docId, userId);
      setSiteOverrides((prev) => {
        const next = { ...prev };
        delete next[docId];
        return next;
      });
    },
    []
  );

  const saveMember = useCallback(
    async (member: BoardMember, sortOrder: number, userId: string) => {
      await saveMemberRecord(member, sortOrder, userId);
      if (siteContent.hidden.members.includes(member.id)) {
        const nextHidden = {
          ...siteContent.hidden,
          members: removeHiddenId(siteContent.hidden.members, member.id),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [siteContent.hidden, loadCloudSnapshot]
  );

  const deleteMember = useCallback(
    async (memberId: string, userId: string) => {
      const isBundled = BOARD_MEMBERS.some((m) => m.id === memberId);
      if (cloudBoardMembers.some((m) => m.id === memberId)) {
        await deleteCloudMember(memberId, userId);
      }
      if (isBundled) {
        const nextHidden = {
          ...siteContent.hidden,
          members: addHiddenId(siteContent.hidden.members, memberId),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [cloudBoardMembers, siteContent.hidden, loadCloudSnapshot]
  );

  const saveEvent = useCallback(
    async (event: EventItem, userId: string) => {
      await saveClubEventRecord(event, userId);
      if (siteContent.hidden.events.includes(event.id)) {
        const nextHidden = {
          ...siteContent.hidden,
          events: removeHiddenId(siteContent.hidden.events, event.id),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [siteContent.hidden, loadCloudSnapshot]
  );

  const deleteEvent = useCallback(
    async (eventId: string, userId: string) => {
      const isBundled = EVENTS.some((e) => e.id === eventId);
      if (cloudClubEvents.some((e) => e.id === eventId)) {
        await deleteCloudClubEvent(eventId, userId);
      }
      if (isBundled || cloudUpcomingEvents.some((e) => e.id === eventId)) {
        const nextHidden = {
          ...siteContent.hidden,
          events: addHiddenId(siteContent.hidden.events, eventId),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [cloudClubEvents, cloudUpcomingEvents, siteContent.hidden, loadCloudSnapshot]
  );

  const saveScrapbook = useCallback(
    async (sb: ScrapbookEdition, userId: string) => {
      await saveScrapbookRecord(sb, userId);
      if (siteContent.hidden.scrapbooks.includes(sb.id)) {
        const nextHidden = {
          ...siteContent.hidden,
          scrapbooks: removeHiddenId(siteContent.hidden.scrapbooks, sb.id),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [siteContent.hidden, loadCloudSnapshot]
  );

  const deleteScrapbook = useCallback(
    async (scrapbookId: string, userId: string) => {
      const isBundled = SCRAPBOOK_EDITIONS.some((s) => s.id === scrapbookId);
      if (cloudScrapbooks.some((s) => s.id === scrapbookId)) {
        await deleteCloudScrapbook(scrapbookId, userId);
      }
      if (isBundled) {
        const nextHidden = {
          ...siteContent.hidden,
          scrapbooks: addHiddenId(siteContent.hidden.scrapbooks, scrapbookId),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [cloudScrapbooks, siteContent.hidden, loadCloudSnapshot]
  );

  const saveAvenue = useCallback(
    async (avenue: AvenueDetail, sortOrder: number, userId: string) => {
      await saveAvenueRecord(avenue, sortOrder, userId);
      await loadCloudSnapshot();
    },
    [loadCloudSnapshot]
  );

  const deleteAvenue = useCallback(
    async (avenueId: string, userId: string) => {
      const nextHidden = {
        ...siteContent.hidden,
        avenues: addHiddenId(siteContent.hidden.avenues, avenueId),
      };
      await saveHiddenIds(nextHidden, userId);
      setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
    },
    [siteContent.hidden]
  );

  const saveGalleryPhoto = useCallback(
    async (photo: GalleryPhoto, sortOrder: number, userId: string) => {
      await saveGalleryPhotoRecord(photo, sortOrder, userId);
      if (siteContent.hidden.gallery.includes(photo.id)) {
        const nextHidden = {
          ...siteContent.hidden,
          gallery: removeHiddenId(siteContent.hidden.gallery, photo.id),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [siteContent.hidden, loadCloudSnapshot]
  );

  const deleteGalleryPhoto = useCallback(
    async (photoId: string, userId: string) => {
      const isBundled = GALLERY_PHOTOS.some((p) => p.id === photoId);
      if (cloudGalleryPhotos.some((p) => p.id === photoId)) {
        await deleteCloudGalleryPhoto(photoId, userId);
      }
      if (isBundled) {
        const nextHidden = {
          ...siteContent.hidden,
          gallery: addHiddenId(siteContent.hidden.gallery, photoId),
        };
        await saveHiddenIds(nextHidden, userId);
        setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
      }
      await loadCloudSnapshot();
    },
    [cloudGalleryPhotos, siteContent.hidden, loadCloudSnapshot]
  );

  const restoreHiddenItem = useCallback(
    async (kind: keyof SiteHiddenIds, id: string, userId: string) => {
      const nextHidden: SiteHiddenIds = {
        ...siteContent.hidden,
        [kind]: removeHiddenId(siteContent.hidden[kind], id),
      };
      await saveHiddenIds(nextHidden, userId);
      setSiteOverrides((prev) => ({ ...prev, hidden: nextHidden }));
    },
    [siteContent.hidden]
  );

  const value: ClubDataContextType = {
    boardMembers,
    rawBoardMembers,
    generalBoardMembers,
    allMembers,
    avenues,
    events,
    rawEvents,
    upcomingEvents: cloudUpcomingEvents,
    scrapbookEditions,
    rawScrapbookEditions,
    clubInfo,
    siteContent,
    announcements: ANNOUNCEMENTS,
    galleryPhotos,
    rawGalleryPhotos,
    clubHistory: CLUB_HISTORY,
    bulletins: BULLETINS,
    isLoading,
    isCloudSynced,
    cloudMeta: clubMeta,
    refreshData: loadCloudSnapshot,
    pushSheetToCloud,
    isEditorUnlocked,
    unlockEditor,
    lockEditor,
    isManagerOpen,
    managerInitialTab,
    managerFocusId,
    openManager,
    closeManager,
    updateSiteSection,
    resetSiteSection,
    saveMember,
    deleteMember,
    saveEvent,
    deleteEvent,
    saveScrapbook,
    deleteScrapbook,
    saveAvenue,
    deleteAvenue,
    saveGalleryPhoto,
    deleteGalleryPhoto,
    restoreHiddenItem,
  };

  return (
    <ClubDataContext.Provider value={value}>
      {children}
    </ClubDataContext.Provider>
  );
}

export function useClubData() {
  const context = useContext(ClubDataContext);
  if (!context) {
    return {
      boardMembers: BOARD_MEMBERS,
      rawBoardMembers: BOARD_MEMBERS,
      generalBoardMembers: GENERAL_BOARD_MEMBERS,
      allMembers: [...BOARD_MEMBERS, ...GENERAL_BOARD_MEMBERS],
      avenues: AVENUES,
      events: EVENTS,
      rawEvents: EVENTS,
      upcomingEvents: [],
      scrapbookEditions: SCRAPBOOK_EDITIONS,
      rawScrapbookEditions: SCRAPBOOK_EDITIONS,
      clubInfo: CLUB_INFO,
      siteContent: DEFAULT_SITE_CONTENT,
      announcements: ANNOUNCEMENTS,
      galleryPhotos: GALLERY_PHOTOS,
      rawGalleryPhotos: GALLERY_PHOTOS,
      clubHistory: CLUB_HISTORY,
      bulletins: BULLETINS,
      isLoading: false,
      isCloudSynced: false,
      cloudMeta: null,
      refreshData: async () => {},
      pushSheetToCloud: async () => ({ boardCount: 0, eventCount: 0, scrapbookCount: 0 }),
      isEditorUnlocked: false,
      unlockEditor: () => {},
      lockEditor: () => {},
      isManagerOpen: false,
      managerInitialTab: 'hero' as ContentManagerTab,
      managerFocusId: null,
      openManager: () => {},
      closeManager: () => {},
      updateSiteSection: async () => {},
      resetSiteSection: async () => {},
      saveMember: async () => {},
      deleteMember: async () => {},
      saveEvent: async () => {},
      deleteEvent: async () => {},
      saveScrapbook: async () => {},
      deleteScrapbook: async () => {},
      saveAvenue: async () => {},
      deleteAvenue: async () => {},
      saveGalleryPhoto: async () => {},
      deleteGalleryPhoto: async () => {},
      restoreHiddenItem: async () => {},
    };
  }
  return context;
}
