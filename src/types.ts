export type AvenueType = 
  | 'Community Service' 
  | 'Club Service' 
  | 'Professional Service' 
  | 'Professional Development' 
  | 'International Service' 
  | 'DPP' 
  | 'Public Relations' 
  | 'Editorial';

export interface EventItem {
  id: string;
  title: string;
  tamilTitle?: string;
  theme?: string;
  resourcePerson?: string;
  collaboratingClubs?: string[];
  avenue: AvenueType;
  date: string;
  time: string;
  venue: string;
  isUpcoming: boolean;
  isFlagship?: boolean;
  shortDescription: string;
  fullDescription: string;
  posterUrl: string;
  fallbackPosterUrl?: string;
  posterDriveId?: string;
  photoUrl?: string;
  photoDriveId?: string;
  photos?: string[];
  seatsTotal?: number;
  seatsBooked?: number;
  attendeeCount?: number;
  registrationFee?: string;
  leads: { name: string; role: string; contact?: string }[];
  impactStats?: string;
  tags: string[];
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  category?: string;
  highlightLevel?: 'president' | 'office-bearer' | 'director' | 'chair';
  photoUrl?: string;
  fallbackPhotoUrl?: string;
  driveId?: string;
  email?: string;
  phone?: string;
  contact?: string;
  linkedin?: string;
  instagram?: string;
  department?: string;
  bio?: string;
  badges?: string[];
}

export interface GeneralBoardMember {
  id: string;
  name: string;
  role: string;
  category?: string;
  photoUrl?: string;
  fallbackPhotoUrl?: string;
  driveId?: string;
  email?: string;
  phone?: string;
  contact?: string;
  linkedin?: string;
  instagram?: string;
  department?: string;
  bio?: string;
  badges?: string[];
}

export interface AvenueDetail {
  id: AvenueType;
  title: string;
  tagline: string;
  directorName: string;
  directorPhoto: string;
  directorFallbackPhoto?: string;
  directorRole: string;
  chairName?: string;
  chairPhoto?: string;
  chairFallbackPhoto?: string;
  chairRole?: string;
  description: string;
  keyProjects: {
    name: string;
    description: string;
    impact: string;
  }[];
  statNumber: string;
  statLabel: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Community' | 'Installation' | 'Fellowship & Sports' | 'Workshops';
  date: string;
  year: string;
  caption: string;
  photographer: string;
  imageUrl: string;
  location: string;
}

export interface ClubYearRecord {
  year: string;
  theme: string;
  motto: string;
  president: string;
  secretary: string;
  totalEvents: number;
  bloodUnitsCollected?: number;
  activeMembers: number;
  districtAwards: string[];
  notableInitiative: string;
}

export interface BulletinIssue {
  id: string;
  title: string;
  issueNo: string;
  month: string;
  year: string;
  coverImage: string;
  pages: number;
  fileSize: string;
  editorNote: string;
  featuredArticle: string;
}

export interface ClubInfo {
  name: string;
  shortName: string;
  collegeName: string;
  district: string;
  zone: string;
  charterNo: string;
  charteredDate: string;
  sponsoredBy: string;
  currentTenure: string;
  tenureTheme: string;
  meetingSchedule?: string;
  meetingVenue?: string;
  contactEmail: string;
  facultyAdvisor?: string;
  parentRotaryPresident?: string;
  presidentName?: string;
  secretaryAdminName?: string;
  secretaryCommName?: string;
  activeMembersCount?: number;
  alumniCount?: number;
  bloodUnitsCount?: number;
  volunteerHoursCount?: number;
  parentClub?: string;
  tenureMotto?: string;
  contactPhone?: string;
  address?: string;
  logoUrl?: string;
}

export interface ScrapbookSpread {
  pageNumber: number;
  title: string;
  category: string;
  image: string;
  date: string;
  summary: string;
  keyHighlights: string[];
}

export interface ScrapbookEdition {
  id: string;
  year: string;
  title: string;
  theme: string;
  president: string;
  secretary: string;
  description: string;
  coverImage: string;
  driveUrl?: string;
  driveId?: string;
  embedUrl?: string;
  downloadUrl?: string;
  totalProjects: number;
  bloodUnitsCollected: number;
  citationsCount: number;
  spreads: ScrapbookSpread[];
}
