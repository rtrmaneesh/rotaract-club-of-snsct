import { AvenueDetail, BoardMember, EventItem, GalleryPhoto, ScrapbookEdition } from '../types';
import { sanitizePosterUrl } from './cloudValidation';
import { extractGoogleDriveId } from './imageUrl';

export interface SiteContentClubInfo {
  name: string;
  shortName: string;
  collegeName: string;
  district: string;
  charterNo: string;
  sponsoredBy: string;
  currentTenure: string;
  tenureTheme: string;
  contactEmail: string;
  officialGmail: string;
  logoUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
}

export interface HeroFactItem {
  value: string;
  label: string;
}

export interface SiteContentHero {
  eyebrow: string;
  title: string;
  subtitlePrefix: string;
  subtitleHighlight: string;
  primaryCta: string;
  secondaryCta: string;
  heroPhotoUrl: string;
  heroPhotoCaption: string;
  heroPhotoAlt: string;
  facts: HeroFactItem[];
}

export interface FocusAreaItem {
  index: string;
  title: string;
  description: string;
}

export interface SiteContentAbout {
  headerEyebrow: string;
  headerTitle: string;
  headerSubtitle: string;
  sectionEyebrow: string;
  sectionTitle: string;
  paragraph1: string;
  paragraph2Prefix: string;
  paragraph2Highlight: string;
  paragraph2Suffix: string;
  paragraph3Prefix: string;
  paragraph3Highlight: string;
  paragraph3Suffix: string;
  pillarsEyebrow: string;
  pillarsTitle: string;
  focusAreas: FocusAreaItem[];
  journeyEyebrow: string;
  journeyTitle: string;
  journeyText: string;
  journeyMeta1: string;
  journeyMeta2: string;
  themeEyebrow: string;
  themeTitle: string;
  themeHeadline: string;
  themePara1: string;
  themePara2: string;
  themePara3: string;
  ctaText: string;
  ctaButton: string;
}

export interface SiteFaqItem {
  id: string;
  category: 'Membership' | 'Projects' | 'Certificates' | 'Rotary' | 'Leadership';
  question: string;
  answer: string;
}

export interface SiteContentHelp {
  headerEyebrow: string;
  headerTitle: string;
  headerSubtitle: string;
  bloodHeading: string;
  bloodName: string;
  bloodRole: string;
  bloodDescription: string;
  bloodPhone: string;
  bloodEmail: string;
  bloodPhotoUrl: string;
  faqs: SiteFaqItem[];
}

export interface SiteContentFooter {
  description: string;
  exploreHeading: string;
  projectsHeading: string;
  membershipHeading: string;
  membershipText: string;
  membershipCta: string;
  copyrightText: string;
}

export interface SiteHiddenIds {
  members: string[];
  events: string[];
  scrapbooks: string[];
  gallery: string[];
  avenues: string[];
}

export interface SiteContentBundle {
  clubInfo: SiteContentClubInfo;
  hero: SiteContentHero;
  about: SiteContentAbout;
  help: SiteContentHelp;
  footer: SiteContentFooter;
  hidden: SiteHiddenIds;
}

export type SiteContentDocId = keyof SiteContentBundle;

export const DEFAULT_SITE_CLUB_INFO: SiteContentClubInfo = {
  name: 'Rotaract Club of SNS College of Technology',
  shortName: 'RCSNSCT',
  collegeName: 'SNS College of Technology',
  district: 'Rotaract District 3206',
  charterNo: '8825947',
  sponsoredBy: 'Rotary Club of Coimbatore Green City',
  currentTenure: '2026–2027',
  tenureTheme: 'ORCA - ONE RIPPLE COUNTLESS ACTION',
  contactEmail: 'rotaract@snsct.edu.in',
  officialGmail: 'rotaractclubofsnsct@gmail.com',
  logoUrl: 'https://lh3.googleusercontent.com/d/1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH',
  instagramUrl: 'https://www.instagram.com/rotaractclubof.snsct?igsi=MXNrZXlhZGs3cTJleA%3D%3D',
  linkedinUrl: 'https://www.linkedin.com/company/rotaract-club-of-snsct/',
  youtubeUrl: 'https://youtube.com/@rotaractclubofsnsct?si=AmDNgairW6EQC6Bw',
};

export const DEFAULT_SITE_HERO: SiteContentHero = {
  eyebrow: 'Rotaract District 3206 · Club ID: 8825947',
  title: 'Rotaract Club of SNS College of Technology',
  subtitlePrefix: 'Parented by Rotary Club of Coimbatore Green City. Guided by our theme',
  subtitleHighlight: 'ORCA — One Ripple And Countless Action',
  primaryCta: 'Join Us',
  secondaryCta: 'Explore Projects',
  heroPhotoUrl: '/assets/aistudio/group_photo_77eabaac.jpeg',
  heroPhotoCaption: 'RCSNSCT members following the Annual Installation Ceremony, Coimbatore.',
  heroPhotoAlt: 'Rotaract Club of SNS College of Technology members',
  facts: [
    { value: '2023', label: 'Year Founded' },
    { value: '100+', label: 'Active Members' },
    { value: '5', label: 'Focus Areas' },
    { value: '3206', label: 'Rotaract District' },
  ],
};

export const DEFAULT_SITE_ABOUT: SiteContentAbout = {
  headerEyebrow: 'About Us · Rotaract District 3206',
  headerTitle: 'Building Leaders, Serving Communities.',
  headerSubtitle:
    'The Rotaract Club of SNS College of Technology brings together students committed to awareness, community service, and personal growth.',
  sectionEyebrow: 'Who We Are',
  sectionTitle: 'Rotaract Club of SNS College of Technology',
  paragraph1:
    'The Rotaract Club of SNS College of Technology was started in 2023 by Rtr. Pattavaraya Ganapathy with the aim of bringing students together and creating awareness about things that matter in everyday life and society.',
  paragraph2Prefix: 'From the beginning, our club has focused on a simple idea —',
  paragraph2Highlight: 'awareness can be the beginning of change',
  paragraph2Suffix:
    '. We believe that students can make a difference not only through large initiatives, but also through small actions, shared knowledge, and the willingness to help others.',
  paragraph3Prefix: 'Over the years, the club has grown into a community of',
  paragraph3Highlight: '100+ Rotaractors',
  paragraph3Suffix:
    'from our college. Each member brings different interests, skills, and ideas, but we come together with a common purpose: to learn, contribute, and create a positive impact around us.',
  pillarsEyebrow: 'Core Pillars',
  pillarsTitle: 'Our activities mainly focus on five areas:',
  focusAreas: [
    {
      index: '01',
      title: 'Education',
      description:
        'We create awareness about the importance of education and encourage students to make use of learning opportunities and resources available to them.',
    },
    {
      index: '02',
      title: 'Individual Skill Development',
      description:
        'We encourage students to improve themselves beyond academics by developing communication, leadership, teamwork, technical, and other professional skills.',
    },
    {
      index: '03',
      title: 'Road Safety',
      description:
        'We conduct awareness activities that encourage responsible behaviour on the road and help students understand the importance of following basic road safety practices.',
    },
    {
      index: '04',
      title: 'Medical Awareness',
      description:
        'We support initiatives that create awareness about health and encourage students and the community to take better care of their well-being.',
    },
    {
      index: '05',
      title: 'Sports',
      description:
        'We promote sports and physical activities as a way to build discipline, teamwork, confidence, and a healthy lifestyle.',
    },
  ],
  journeyEyebrow: '2023 – Present',
  journeyTitle: 'Our Journey',
  journeyText:
    'What started in 2023 has gradually grown into a strong student community of more than 100 Rotaractors. Our journey is not just about the number of events we conduct, but about the people we reach, the awareness we create, and the experiences our members gain along the way.',
  journeyMeta1: 'Founded 2023',
  journeyMeta2: '100+ Active Rotaractors',
  themeEyebrow: 'Tenure 2026–27 Theme',
  themeTitle: 'Our Theme — ORCA',
  themeHeadline: 'ORCA — One Ripple And Countless Action',
  themePara1:
    'The idea behind ORCA is simple. A single drop creates a ripple, and that ripple can continue to travel far beyond where it began. In the same way, we believe that even a small action by one person can inspire others and eventually create a much larger impact.',
  themePara2:
    'That is what we want our club to represent — one small action that creates countless actions.',
  themePara3:
    'From our beginning in 2023 to where we are today, we continue to learn, serve, and grow together, creating our own ripples of positive change within the college and the community.',
  ctaText: 'Interested in joining our community?',
  ctaButton: 'Join Us',
};

export const DEFAULT_SITE_HELP: SiteContentHelp = {
  headerEyebrow: 'Support & Contacts',
  headerTitle: 'How can we help?',
  headerSubtitle:
    'Find answers about membership, projects, and certificates, or contact our executive council and 24/7 Blood Donor Cell directly.',
  bloodHeading: '24/7 Emergency Blood Donor Cell',
  bloodName: 'Rtr. Praveen J',
  bloodRole: 'Blood Donor Cell Chair',
  bloodDescription: 'Emergency donor coordination across Coimbatore.',
  bloodPhone: '+91 63837 67465',
  bloodEmail: 'rtrpraveenj@gmail.com',
  bloodPhotoUrl: 'https://lh3.googleusercontent.com/d/1lh0f70VC5dMHnJzpHJ4GW68ri4PTiwAz',
  faqs: [
    {
      id: 'faq-1',
      category: 'Membership',
      question: 'Who is eligible to join the Rotaract Club of SNS College of Technology?',
      answer:
        'Any enrolled undergraduate or postgraduate student at SNS College of Technology (across all engineering, technology, and management branches) is eligible to join the General Body during our annual or mid-term admission drives.',
    },
    {
      id: 'faq-2',
      category: 'Membership',
      question: 'What are the time commitments for active members?',
      answer:
        'General Body Meetings (GBMs) happen regularly on Saturday afternoons (04:00 PM – 05:30 PM). Project volunteering occurs primarily on selected weekends. Members typically spend 2–4 hours per week.',
    },
    {
      id: 'faq-3',
      category: 'Leadership',
      question: 'How are Board Members and Avenue Directors selected?',
      answer:
        'Board applications open towards the end of each Rotaract tenure. Active members who have demonstrated commitment, integrity, and initiative across past projects can apply, followed by interviews with the incoming President and Faculty Coordinator.',
    },
    {
      id: 'faq-4',
      category: 'Certificates',
      question: 'Do volunteers receive official certificates for participating in projects?',
      answer:
        'Yes. All active participants and project committee leads receive official, verified certificates jointly endorsed by the President of Rotaract SNSCT, Faculty Coordinator, and Rotaract District 3206 Youth Service Chair.',
    },
    {
      id: 'faq-5',
      category: 'Projects',
      question: 'Can first-year and second-year students propose and chair their own service projects?',
      answer:
        'Absolutely! Any member can draft a project proposal and submit it to the relevant Avenue Director (Community, Club, Professional, or International Service) or the Secretary - Admin. The Board reviews and allocates volunteer squads and budget support.',
    },
    {
      id: 'faq-6',
      category: 'Rotary',
      question: 'What is the connection between Rotaract SNSCT and Rotary International?',
      answer:
        'Rotaract SNSCT (Club ID: 8825947) is part of Rotaract District 3206 and is proudly sponsored by the Rotary Club of Coimbatore Green City. Members gain access to global fellowships, youth leadership awards (RYLA), and district conferences.',
    },
    {
      id: 'faq-7',
      category: 'Leadership',
      question: 'How do I contact the President or Secretaries directly for urgent inquiries?',
      answer:
        'You can email President Rtr. Smiyla Christy at rtr.smiyla@gmail.com, Secretary - Admin Rtr. Vishal P C at rtr.vishal19@gmail.com, or Secretary - Comm Rtr. Vishmitha B at rtr.vishmitha@gmail.com. For emergency blood requirements, contact Blood Donor Cell Chair Rtr. Praveen J at +91 63837 67465 (rtrpraveenj@gmail.com).',
    },
  ],
};

export const DEFAULT_SITE_FOOTER: SiteContentFooter = {
  description:
    'Club ID: 8825947 · Rotaract District 3206. Student-led community service, leadership development, and fellowship since 2023.',
  exploreHeading: 'Explore',
  projectsHeading: 'Projects',
  membershipHeading: 'Membership',
  membershipText: 'Open to all SNSCT students.',
  membershipCta: 'Join Us',
  copyrightText: 'Rotaract Club of SNS College of Technology. All rights reserved.',
};

export const DEFAULT_SITE_HIDDEN: SiteHiddenIds = {
  members: [],
  events: [],
  scrapbooks: [],
  gallery: [],
  avenues: [],
};

export const DEFAULT_SITE_CONTENT: SiteContentBundle = {
  clubInfo: DEFAULT_SITE_CLUB_INFO,
  hero: DEFAULT_SITE_HERO,
  about: DEFAULT_SITE_ABOUT,
  help: DEFAULT_SITE_HELP,
  footer: DEFAULT_SITE_FOOTER,
  hidden: DEFAULT_SITE_HIDDEN,
};

export function safeParseJson<T>(raw: string | undefined | null): Partial<T> | null {
  if (!raw || typeof raw !== 'string') return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Partial<T>) : null;
  } catch {
    return null;
  }
}

export function sanitizeEditableImageUrl(raw: string | undefined | null): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return '';
  return sanitizePosterUrl(trimmed, '');
}

export function addHiddenId(list: string[], id: string, maxLen = 200): string[] {
  if (!id) return list;
  const unique = Array.from(new Set([...list, id]));
  return unique.slice(-maxLen);
}

export function removeHiddenId(list: string[], id: string): string[] {
  return list.filter((item) => item !== id);
}

export function mergeMembersWithCloudAndHidden(
  baseMembers: BoardMember[],
  cloudMembers: BoardMember[],
  hiddenIds: string[]
): BoardMember[] {
  const hiddenSet = new Set(hiddenIds);
  const map = new Map<string, BoardMember>();
  baseMembers.forEach((m) => map.set(m.id, m));
  cloudMembers.forEach((m) => {
    const existing = map.get(m.id);
    map.set(m.id, existing ? { ...existing, ...m } : m);
  });
  return Array.from(map.values()).filter((m) => !hiddenSet.has(m.id));
}

export function mergeEventsWithHidden(
  events: EventItem[],
  hiddenIds: string[]
): EventItem[] {
  const hiddenSet = new Set(hiddenIds);
  return events.filter((e) => !hiddenSet.has(e.id));
}

export function mergeScrapbooksWithCloudAndHidden(
  base: ScrapbookEdition[],
  cloud: ScrapbookEdition[],
  hiddenIds: string[]
): ScrapbookEdition[] {
  const hiddenSet = new Set(hiddenIds);
  const map = new Map<string, ScrapbookEdition>();
  base.forEach((sb) => map.set(sb.id, sb));
  cloud.forEach((sb) => {
    const existing = map.get(sb.id);
    if (existing) {
      map.set(sb.id, {
        ...existing,
        ...sb,
        spreads: sb.spreads.length > 0 ? sb.spreads : existing.spreads,
      });
    } else {
      map.set(sb.id, sb);
    }
  });
  return Array.from(map.values()).filter((sb) => !hiddenSet.has(sb.id));
}

export function mergeAvenuesWithCloudAndHidden(
  base: AvenueDetail[],
  cloud: Partial<AvenueDetail>[],
  hiddenIds: string[]
): AvenueDetail[] {
  const hiddenSet = new Set(hiddenIds);
  const map = new Map<string, AvenueDetail>();
  base.forEach((a) => map.set(a.id, a));
  cloud.forEach((c) => {
    if (!c.id) return;
    const existing = map.get(c.id);
    if (existing) {
      map.set(c.id, { ...existing, ...c });
    }
  });
  return Array.from(map.values()).filter((a) => !hiddenSet.has(a.id));
}

export function mergeGalleryWithCloudAndHidden(
  base: GalleryPhoto[],
  cloud: GalleryPhoto[],
  hiddenIds: string[]
): GalleryPhoto[] {
  const hiddenSet = new Set(hiddenIds);
  const map = new Map<string, GalleryPhoto>();
  base.forEach((p) => map.set(p.id, p));
  cloud.forEach((p) => {
    const existing = map.get(p.id);
    map.set(p.id, existing ? { ...existing, ...p } : p);
  });
  return Array.from(map.values()).filter((p) => !hiddenSet.has(p.id));
}

export function mergeSiteContentDoc<K extends SiteContentDocId>(
  defaults: SiteContentBundle[K],
  override: Partial<SiteContentBundle[K]> | null
): SiteContentBundle[K] {
  if (!override) return defaults;
  return { ...defaults, ...override };
}

export function isPhotoUrlValidForSave(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true; // empty allowed when intentionally deleting a photo
  if (trimmed.startsWith('data:') || trimmed.startsWith('blob:')) return false;
  if (trimmed.length > 2048) return false;
  if (extractGoogleDriveId(trimmed)) return true;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/')
  );
}

/**
 * Ensures any Google Drive share link or raw Drive file ID stored inside
 * siteContent docs is normalized into a direct lh3.googleusercontent.com URL.
 */
export function normalizeSiteContentDocUrls<K extends SiteContentDocId>(
  docId: K,
  payload: SiteContentBundle[K]
): SiteContentBundle[K] {
  if (docId === 'hero') {
    const hero = payload as SiteContentHero;
    return {
      ...hero,
      heroPhotoUrl: hero.heroPhotoUrl ? sanitizeEditableImageUrl(hero.heroPhotoUrl) : '',
    } as SiteContentBundle[K];
  }
  if (docId === 'clubInfo') {
    const ci = payload as SiteContentClubInfo;
    return {
      ...ci,
      logoUrl: ci.logoUrl ? sanitizeEditableImageUrl(ci.logoUrl) : '',
    } as SiteContentBundle[K];
  }
  if (docId === 'help') {
    const help = payload as SiteContentHelp;
    return {
      ...help,
      bloodPhotoUrl: help.bloodPhotoUrl ? sanitizeEditableImageUrl(help.bloodPhotoUrl) : '',
    } as SiteContentBundle[K];
  }
  return payload;
}

export const PRESET_IMAGE_OPTIONS: { label: string; url: string }[] = [
  { label: 'Hero Group Photo', url: '/assets/aistudio/group_photo_77eabaac.jpeg' },
  { label: 'Club Official Logo', url: '/assets/logo.png' },
  { label: 'Peralai Poster', url: '/assets/events/peralai-poster.svg' },
  { label: 'Event Poster 1', url: '/assets/events/event1.jpg' },
  { label: 'Event Poster 2', url: '/assets/events/event2.jpg' },
  { label: 'Event Poster 3', url: '/assets/events/event3.jpg' },
  { label: 'Event Poster 4', url: '/assets/events/event4.jpg' },
  { label: 'Event Poster 5', url: '/assets/events/event5.jpg' },
  { label: 'Event Poster 6', url: '/assets/events/event6.jpg' },
  { label: 'Project Photo 1', url: '/assets/projects/project1.jpg' },
  { label: 'Project Photo 2', url: '/assets/projects/project2.jpg' },
  { label: 'Project Photo 3', url: '/assets/projects/project3.jpg' },
];
