import assert from 'node:assert/strict';
import test from 'node:test';
import { verifySecretCode } from './secretCode';
import { extractGoogleDriveId } from './imageUrl';
import {
  DEFAULT_SITE_CLUB_INFO,
  DEFAULT_SITE_HERO,
  DEFAULT_SITE_HELP,
  addHiddenId,
  removeHiddenId,
  mergeMembersWithCloudAndHidden,
  mergeEventsWithHidden,
  mergeScrapbooksWithCloudAndHidden,
  mergeGalleryWithCloudAndHidden,
  isPhotoUrlValidForSave,
  normalizeSiteContentDocUrls,
  sanitizeEditableImageUrl,
} from './siteContentHelpers';
import type { BoardMember, EventItem, GalleryPhoto, ScrapbookEdition } from '../types';

test('verifySecretCode accepts the configured unlock code and rejects invalid inputs', async () => {
  const validCode = ['rtr', '2026'].join('');
  assert.equal(await verifySecretCode(validCode), true);
  assert.equal(await verifySecretCode(`  ${validCode}  `), true);
  assert.equal(await verifySecretCode('RTR2026'), false);
  assert.equal(await verifySecretCode('wrong-code'), false);
  assert.equal(await verifySecretCode(''), false);
});

test('hidden ID helpers deduplicate additions and allow restoration', () => {
  const added = addHiddenId(['a', 'b'], 'b');
  assert.deepEqual(added, ['a', 'b']);
  const addedMore = addHiddenId(added, 'c');
  assert.deepEqual(addedMore, ['a', 'b', 'c']);
  assert.deepEqual(removeHiddenId(addedMore, 'b'), ['a', 'c']);
});

test('mergeMembersWithCloudAndHidden applies overrides, adds cloud records, and filters deleted IDs', () => {
  const base: BoardMember[] = [
    { id: 'bm-1', name: 'Alice', role: 'President', email: 'alice@example.com' },
    { id: 'bm-2', name: 'Bob', role: 'Secretary' },
  ];
  const cloud: BoardMember[] = [
    { id: 'bm-1', name: 'Alice Updated', role: 'President' },
    { id: 'bm-3', name: 'Carol', role: 'Treasurer' },
  ];
  const merged = mergeMembersWithCloudAndHidden(base, cloud, ['bm-2']);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].name, 'Alice Updated');
  assert.equal(merged[0].email, 'alice@example.com');
  assert.equal(merged[1].id, 'bm-3');
});

test('mergeEventsWithHidden excludes deleted event IDs', () => {
  const events: EventItem[] = [
    {
      id: 'evt-1',
      title: 'Event 1',
      avenue: 'Club Service',
      date: 'Aug 10, 2026',
      time: '10:00 AM',
      venue: 'Hall A',
      isUpcoming: false,
      shortDescription: 'Short',
      fullDescription: 'Full',
      posterUrl: '/assets/events/event1.jpg',
      leads: [],
      tags: [],
    },
    {
      id: 'evt-2',
      title: 'Event 2',
      avenue: 'DPP',
      date: 'Aug 12, 2026',
      time: '10:00 AM',
      venue: 'Hall B',
      isUpcoming: false,
      shortDescription: 'Short',
      fullDescription: 'Full',
      posterUrl: '/assets/events/event2.jpg',
      leads: [],
      tags: [],
    },
  ];
  assert.deepEqual(mergeEventsWithHidden(events, ['evt-1']).map((e) => e.id), ['evt-2']);
});

test('mergeScrapbooksWithCloudAndHidden preserves spreads and hides deleted editions', () => {
  const base: ScrapbookEdition[] = [
    {
      id: 'sb-1',
      year: '2025–2026',
      title: 'Old Title',
      theme: 'ORCA',
      president: 'P',
      secretary: 'S',
      description: 'Desc',
      coverImage: '/assets/logo.png',
      totalProjects: 10,
      bloodUnitsCollected: 100,
      citationsCount: 2,
      spreads: [{ pageNumber: 1, title: 'Spread 1', category: 'Club', image: '/a.jpg', date: '2025', summary: 's', keyHighlights: [] }],
    },
  ];
  const cloud: ScrapbookEdition[] = [
    { ...base[0], title: 'New Title', spreads: [] },
  ];
  const merged = mergeScrapbooksWithCloudAndHidden(base, cloud, []);
  assert.equal(merged[0].title, 'New Title');
  assert.equal(merged[0].spreads.length, 1);
  assert.equal(mergeScrapbooksWithCloudAndHidden(base, cloud, ['sb-1']).length, 0);
});

test('mergeGalleryWithCloudAndHidden merges and deletes gallery photos', () => {
  const base: GalleryPhoto[] = [
    {
      id: 'g-1',
      title: 'Photo 1',
      category: 'Community',
      date: '2026',
      year: '2026',
      caption: 'c',
      photographer: 'p',
      imageUrl: '/assets/events/event1.jpg',
      location: 'SNSCT',
    },
  ];
  const merged = mergeGalleryWithCloudAndHidden(base, [], ['g-1']);
  assert.equal(merged.length, 0);
});

test('photo URL validation allows empty/web/relative/Drive links and rejects data/blob URIs', () => {
  assert.equal(isPhotoUrlValidForSave(''), true);
  assert.equal(isPhotoUrlValidForSave('/assets/logo.png'), true);
  assert.equal(isPhotoUrlValidForSave('https://example.com/photo.jpg'), true);
  assert.equal(isPhotoUrlValidForSave('1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH'), true);
  assert.equal(isPhotoUrlValidForSave('data:image/png;base64,abc'), false);
  assert.equal(isPhotoUrlValidForSave('blob:http://localhost/123'), false);
  assert.equal(sanitizeEditableImageUrl('data:image/png;base64,abc'), '');
  assert.equal(
    sanitizeEditableImageUrl('https://drive.google.com/file/d/1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH/view?usp=sharing'),
    'https://lh3.googleusercontent.com/d/1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH'
  );
  assert.equal(
    sanitizeEditableImageUrl('1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH'),
    'https://lh3.googleusercontent.com/d/1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH'
  );
});

test('extractGoogleDriveId parses multi-account, direct, query, lh3, and raw ID formats', () => {
  const id = '1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH';
  assert.equal(extractGoogleDriveId(`https://drive.google.com/file/u/0/d/${id}/view?usp=sharing`), id);
  assert.equal(extractGoogleDriveId(`https://drive.google.com/d/${id}/view`), id);
  assert.equal(extractGoogleDriveId(`https://drive.google.com/open?id=${id}`), id);
  assert.equal(extractGoogleDriveId(`https://drive.google.com/uc?export=view&id=${id}`), id);
  assert.equal(extractGoogleDriveId(`https://lh3.googleusercontent.com/d/${id}`), id);
  assert.equal(extractGoogleDriveId(id), id);
  assert.equal(extractGoogleDriveId('/assets/logo.png'), null);
});

test('normalizeSiteContentDocUrls converts Drive links for hero, clubInfo, and help docs', () => {
  const id = '1AqKbvNCHGA4wbS_dCr_aHZWNwLacLqGH';
  const expected = `https://lh3.googleusercontent.com/d/${id}`;
  const shareUrl = `https://drive.google.com/file/u/0/d/${id}/view?usp=sharing`;

  const hero = normalizeSiteContentDocUrls('hero', {
    ...DEFAULT_SITE_HERO,
    heroPhotoUrl: shareUrl,
  });
  assert.equal(hero.heroPhotoUrl, expected);

  const clubInfo = normalizeSiteContentDocUrls('clubInfo', {
    ...DEFAULT_SITE_CLUB_INFO,
    logoUrl: `https://drive.google.com/open?id=${id}`,
  });
  assert.equal(clubInfo.logoUrl, expected);

  const help = normalizeSiteContentDocUrls('help', {
    ...DEFAULT_SITE_HELP,
    bloodPhotoUrl: id,
  });
  assert.equal(help.bloodPhotoUrl, expected);
});
